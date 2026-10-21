"use client";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_NAME,
  type ConsentPrefs,
  type ConsentValue,
} from "./CookieConsent";

type StoredConsent = { consent: ConsentValue; prefs: ConsentPrefs };

const DEFAULT_PREFS: ConsentPrefs = { analytics: false, marketing: false, functional: false };

const GADS_CONVERSION = "AW-18192680995/lhYiCM_hqLQcEKOQ-eJD";

function readStoredConsent(): StoredConsent {
  if (typeof document === "undefined") return { consent: "pending", prefs: DEFAULT_PREFS };
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_NAME);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.consent === "granted" || parsed.consent === "denied") {
        return { consent: parsed.consent, prefs: parsed.prefs ?? DEFAULT_PREFS };
      }
    }
    // Fallback: check the plain cookie value (legacy or SSR-set)
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_CONSENT_NAME}=([^;]+)`));
    if (match) {
      const v = decodeURIComponent(match[1]);
      if (v === "granted") return { consent: "granted", prefs: { analytics: true, marketing: true, functional: true } };
      if (v === "denied") return { consent: "denied", prefs: DEFAULT_PREFS };
    }
  } catch {}
  return { consent: "pending", prefs: DEFAULT_PREFS };
}

/**
 * True once the page has loaded and the browser is next idle. The tags (GTM,
 * and the GA4 / Clarity / Bing tags it pulls in) then load without competing
 * with hydration and the first paint — on a mid-range phone they were ~1.8s
 * of main-thread blocking during load. Anything pushed to dataLayer before
 * then (the Ads config, a conversion) is queued and sent once they arrive.
 */
function usePageReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const markReady = () => setReady(true);
    const onLoad = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(markReady, { timeout: 2000 });
      } else {
        timer = setTimeout(markReady, 1);
      }
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      clearTimeout(timer);
    };
  }, []);
  return ready;
}

export default function Analytics({
  gtmId,
  gaId,
}: {
  gtmId: string;
  gaId: string;
}) {
  const [prefs, setPrefs] = useState<ConsentPrefs>(DEFAULT_PREFS);
  const [resolved, setResolved] = useState(false);
  const pageReady = usePageReady();

  useEffect(() => {
    const { prefs: stored } = readStoredConsent();
    setPrefs(stored);
    setResolved(true); // gate GA4 until client-side consent is read

    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ consent?: ConsentValue; prefs?: ConsentPrefs }>).detail;
      if (detail?.prefs) {
        setPrefs(detail.prefs);
      } else if (detail?.consent === "granted") {
        setPrefs({ analytics: true, marketing: true, functional: true });
      } else if (detail?.consent === "denied") {
        setPrefs(DEFAULT_PREFS);
      }
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handler);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, handler);
  }, []);

  return (
    <>
      {/* GTM loads unconditionally — required for Google verification —
          once the page is ready (see usePageReady). */}
      {pageReady && <GoogleTagManager gtmId={gtmId} />}
      {/* GA4 only loads after analytics consent */}
      {pageReady && resolved && prefs.analytics && (
        <GoogleAnalytics gaId={gaId} />
      )}
    </>
  );
}

/** Call this after a successful lead form submission to fire the Google Ads conversion event. */
export function fireLeadConversion() {
  if (typeof window === "undefined") return;
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", "conversion", {
      send_to: GADS_CONVERSION,
      value: 1.0,
      currency: "INR",
    });
  }
}
