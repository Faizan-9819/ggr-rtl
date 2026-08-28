"use client";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_NAME,
  type ConsentPrefs,
  type ConsentValue,
} from "./CookieConsent";

type StoredConsent = { consent: ConsentValue; prefs: ConsentPrefs };

const DEFAULT_PREFS: ConsentPrefs = { analytics: false, marketing: false, functional: false };

const GADS_CONVERSION = "AW-18192680995/lhYiCM_hqLQcEKOQ-eJD";
const FB_PIXEL_ID = "1031200919678117";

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

export default function Analytics({
  gtmId,
  gaId,
}: {
  gtmId: string;
  gaId: string;
}) {
  const [prefs, setPrefs] = useState<ConsentPrefs>(DEFAULT_PREFS);
  const [resolved, setResolved] = useState(false);
  const pathname = usePathname();
  const pixelReady = useRef(false);

  useEffect(() => {
    const { prefs: stored } = readStoredConsent();
    setPrefs(stored);
    setResolved(true); // gate GA4/Pixel until client-side consent is read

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

  // Fire a PageView on client-side route changes (App Router doesn't reload
  // the Meta Pixel script, so it won't auto-track navigations on its own).
  useEffect(() => {
    if (!pixelReady.current) return;
    const w = window as typeof window & { fbq?: (...args: unknown[]) => void };
    if (typeof w.fbq === "function") {
      w.fbq("track", "PageView");
    }
  }, [pathname]);

  return (
    <>
      {/* GTM loads unconditionally — required for Google verification */}
      <GoogleTagManager gtmId={gtmId} />
      {/* GA4 only loads after analytics consent */}
      {resolved && prefs.analytics && <GoogleAnalytics gaId={gaId} />}
      {/* Meta Pixel only loads after marketing consent */}
      {resolved && prefs.marketing && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          onReady={() => {
            pixelReady.current = true;
          }}
        >{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${FB_PIXEL_ID}');
          fbq('track', 'PageView');
        `}</Script>
      )}
      {resolved && prefs.marketing && (
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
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
