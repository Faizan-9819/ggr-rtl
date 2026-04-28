"use client";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_NAME,
  type ConsentValue,
} from "./CookieConsent";

function readConsentCookie(): ConsentValue {
  if (typeof document === "undefined") return "pending";
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_CONSENT_NAME}=([^;]+)`),
  );
  if (!match) return "pending";
  const value = decodeURIComponent(match[1]);
  return value === "granted" || value === "denied" ? value : "pending";
}

export default function Analytics({
  gtmId,
  gaId,
}: {
  gtmId: string;
  gaId: string;
}) {
  const [consent, setConsent] = useState<ConsentValue>("pending");

  useEffect(() => {
    setConsent(readConsentCookie());

    const handler = (event: Event) => {
      const next = (event as CustomEvent<{ consent?: ConsentValue }>).detail
        ?.consent;
      if (next) setConsent(next);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handler);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, handler);
  }, []);

  if (consent !== "granted") return null;

  return (
    <>
      <GoogleTagManager gtmId={gtmId} />
      <GoogleAnalytics gaId={gaId} />
    </>
  );
}
