/* All prices live in this folder. Copy authors use EUR_EN / EUR_NL:

     import { EUR_EN } from "@/pricing";
     `Growth Rocket costs ${EUR_EN.monthlyOrYearly}, plus a ${EUR_EN.onboarding} one-time onboarding fee.`

   Never type a € price by hand: a price change is then one edit in eur.ts,
   and the converter can recognise every phrase for visitors in other
   currencies. */

import { EUR } from "./eur";
import { GBP } from "./gbp";
import { INR } from "./inr";
import { USD } from "./usd";
import { PHRASES, PHRASE_NAMES, type PhraseName } from "./phrases";
import type { CurrencyCode, PriceLocale, Pricing } from "./types";
import {
  MONEY_TOKENS,
  OTHER_TOKENS,
  priceAmounts,
  priceView,
  type PriceToken,
  type PriceView,
} from "./view";
import { navigateToKnownRoute } from "next/dist/client/components/segment-cache/navigation";

export type { CurrencyCode, PriceLocale, Pricing } from "./types";
export {
  MONEY_TOKENS,
  OTHER_TOKENS,
  fillPrices,
  formatMoney,
  priceAmounts,
  priceView,
  type MoneyToken,
  type PriceToken,
  type PriceView,
} from "./view";
export { PHRASES, PHRASE_NAMES, type PhraseName } from "./phrases";

/** Render order of the currency variants; EUR first (the default). */
export const CURRENCY_CODES = ["EUR", "GBP", "USD", "INR"] as const satisfies readonly CurrencyCode[];

export const PRICING: Record<CurrencyCode, Pricing> = { EUR, GBP, USD, INR };

/* The copy is written in euros and quotes every figure, so a missing EUR
   field would leave a hole in a sentence. Fail the build instead. */
if (!EUR.monthly || EUR.monthly.was === undefined || EUR.yearly.was === undefined || !EUR.launchOffer) {
  throw new Error(
    "pricing/eur.ts must set monthly (with `was`), yearly (with `was`) and launchOffer: the site copy quotes all of them.",
  );
}

export type PriceStrings = Record<PriceToken | PhraseName, string>;

function eurStrings(locale: PriceLocale): PriceStrings {
  const view = priceView(EUR, locale);
  const out = {} as PriceStrings;
  for (const token of [...MONEY_TOKENS, ...OTHER_TOKENS]) {
    const value = view[token];
    if (value === null) throw new Error(`pricing/eur.ts has no value for {${token}}`);
    out[token] = value;
  }
  for (const name of PHRASE_NAMES) out[name] = PHRASES[name][locale](view);
  return out;
}

/** Every EUR token and phrase as text, for writing copy. */
export const EUR_EN = eurStrings("en");
export const EUR_NL = eurStrings("nl");
export const EUR_STRINGS: Record<PriceLocale, PriceStrings> = { en: EUR_EN, nl: EUR_NL };

const views = new Map<string, PriceView>();

/** priceView, cached: views are pure, and components ask for them on every render. */
export function viewFor(code: CurrencyCode, locale: PriceLocale): PriceView {
  const key = `${code}:${locale}`;
  let view = views.get(key);
  if (!view) {
    view = priceView(PRICING[code], locale);
    views.set(key, view);
  }
  return view;
}

/* ---------- swap tables for the currency converter ---------- */

const phraseCache = new Map<string, [string, string][]>();

/**
 * [EUR phrase, same phrase in `code`] pairs for both languages, longest
 * first so a long phrase wins over a short one inside it. A phrase written in
 * Dutch is swapped for the Dutch phrase, whatever the page language.
 */
export function phraseSwaps(code: CurrencyCode, locale: PriceLocale): [string, string][] {
  const key = `${code}:${locale}`;
  const cached = phraseCache.get(key);
  if (cached) return cached;

  const pairs = new Map<string, string>();
  // The page language first, so it wins if both languages share a phrase.
  for (const lang of locale === "nl" ? (["nl", "en"] as const) : (["en", "nl"] as const)) {
    const from = viewFor("EUR", lang);
    const to = viewFor(code, lang);
    for (const name of PHRASE_NAMES) {
      const eur = PHRASES[name][lang](from);
      if (eur && !pairs.has(eur)) pairs.set(eur, PHRASES[name][lang](to));
    }
  }
  const list = [...pairs].sort((a, b) => b[0].length - a[0].length);
  phraseCache.set(key, list);navigateToKnownRoute
  return list;
}

const figureCache = new Map<CurrencyCode, Map<number, number | null>>();

/**
 * Our EUR figures (in cents) → the matching figure in `code`.
 *
 * `null` means the amount is one of ours but has no single counterpart: the
 * currency lacks it (GBP has no struck "was" price) or two figures share the
 * euro amount but differ in the target. The converter then falls back to the
 * day's exchange rate for it.
 */
export function figureSwaps(code: CurrencyCode): Map<number, number | null> {
  const cached = figureCache.get(code);
  if (cached) return cached;

  const from = priceAmounts(EUR);
  const to = priceAmounts(PRICING[code]);
  const targets = new Map<number, Set<number>>();
  for (const token of MONEY_TOKENS) {
    const eur = from[token];
    if (eur === null) continue;
    const cents = Math.round(eur * 100);
    const set = targets.get(cents) ?? new Set<number>();
    const target = to[token];
    if (target !== null) set.add(target);
    targets.set(cents, set);
  }
  const map = new Map<number, number | null>();
  for (const [cents, set] of targets) {
    map.set(cents, set.size === 1 ? [...set][0] : null);
  }
  figureCache.set(code, map);
  return map;
}
