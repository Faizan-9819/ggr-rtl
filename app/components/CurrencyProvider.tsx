"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  PRICING,
  viewFor,
  type CurrencyCode,
  type PriceLocale,
  type PriceView,
  type Pricing,
} from "@/pricing";
import {
  CURRENCY_COOKIE,
  FALLBACK_RATES,
  isCurrencyCode,
  readCookie,
  type EurRates,
} from "../lib/currency";
import { createConverter } from "../lib/currency-dom";

declare global {
  interface Window {
    /** Set by the <head> boot script: ends its "hide euro amounts" pass. */
    __ggrCurrencyReady?: (() => void) | null;
  }
}

export type CurrencyInfo = {
  code: CurrencyCode;
  symbol: string;
  /** EUR → this currency, for amounts that are not our prices. */
  rate: number;
  pricing: Pricing;
  /** Today's EUR rates for every currency (identical on server and client). */
  rates: EurRates;
};

function infoFor(code: CurrencyCode, rates: EurRates): CurrencyInfo {
  const pricing = PRICING[code];
  return {
    code,
    symbol: pricing.symbol,
    rate: code === "EUR" ? 1 : rates[code],
    pricing,
    rates,
  };
}

const CurrencyContext = createContext<CurrencyInfo>(infoFor("EUR", FALLBACK_RATES));

/**
 * The visitor's currency. EUR on the server and during hydration, the
 * visitor's after mount — so use it for behaviour, not for visible prices:
 * render those with <ByCurrency> / <PriceText>, which are right from the
 * first paint.
 */
export function useCurrency(): CurrencyInfo {
  return useContext(CurrencyContext);
}

/** Every price token for the visitor (EUR until mounted; see useCurrency). */
export function usePriceView(locale: PriceLocale): PriceView {
  return viewFor(useCurrency().code, locale);
}

/* The cookie only changes with a page request, so there is nothing to
   subscribe to. */
const subscribe = () => () => {};
const readCurrency = (): CurrencyCode => {
  const code = readCookie(CURRENCY_COOKIE);
  return isCurrencyCode(code) ? code : "EUR";
};
const serverCurrency = (): CurrencyCode => "EUR";

export default function CurrencyProvider({
  rates,
  children,
}: {
  rates: EurRates;
  children: ReactNode;
}) {
  const code = useSyncExternalStore(subscribe, readCurrency, serverCurrency);
  const info = useMemo(() => infoFor(code, rates), [code, rates]);

  /* Rewrites euro amounts in everything not rendered per currency (blog
     copy, FAQ text typed with €, the page title), now and in whatever React
     adds later: client navigation, an accordion opening, a tab switch. */
  useEffect(() => {
    const finishPending = () => window.__ggrCurrencyReady?.();
    if (code === "EUR") {
      finishPending();
      return;
    }

    const html = document.documentElement;
    html.dataset.currency = code;
    if (PRICING[code].monthly) delete html.dataset.noMonthly;
    else html.dataset.noMonthly = "";

    const converter = createConverter(code, rates[code], () =>
      html.lang === "nl" ? "nl" : "en",
    );
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "childList") {
          record.addedNodes.forEach((node) => converter.convertTree(node));
        } else if (record.type === "attributes") {
          converter.convertAttributes(record.target as Element);
        } else {
          converter.convertTree(record.target);
        }
      }
      observer.takeRecords(); // drop the records our own edits just queued
    });

    // After hydration has finished, so React's first render matched the server HTML.
    const start = window.setTimeout(() => {
      converter.convertTree(document.body);
      const title = document.querySelector("title");
      if (title) converter.convertTree(title);
      observer.observe(html, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["aria-label", "title", "alt", "placeholder"],
      });
      finishPending();
    }, 0);

    return () => {
      window.clearTimeout(start);
      observer.disconnect();
    };
  }, [code, rates]);

  return <CurrencyContext.Provider value={info}>{children}</CurrencyContext.Provider>;
}
