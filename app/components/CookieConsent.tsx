"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export const COOKIE_CONSENT_NAME = "gr_cookie_consent";
export const COOKIE_CONSENT_EVENT = "gr-cookie-consent-changed";

export type ConsentValue = "granted" | "denied" | "pending";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readConsentCookie(): ConsentValue {
  if (typeof document === "undefined") return "pending";
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_CONSENT_NAME}=([^;]+)`),
  );
  if (!match) return "pending";
  const value = decodeURIComponent(match[1]);
  return value === "granted" || value === "denied" ? value : "pending";
}

function writeConsentCookie(value: "granted" | "denied") {
  document.cookie = `${COOKIE_CONSENT_NAME}=${value}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
}

function clearTrackingCookies() {
  if (typeof document === "undefined") return;
  const all = document.cookie.split(";").map((c) => c.trim().split("=")[0]);
  const host = window.location.hostname;
  const domains: string[] = [host];
  const parts = host.split(".");
  for (let i = 1; i < parts.length; i++) {
    domains.push(parts.slice(i).join("."));
  }

  for (const name of all) {
    if (
      name.startsWith("_ga") ||
      name.startsWith("_gat") ||
      name.startsWith("_gid") ||
      name.startsWith("_gcl") ||
      name.startsWith("_dc_gtm")
    ) {
      for (const domain of domains) {
        document.cookie = `${name}=; path=/; domain=${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
        document.cookie = `${name}=; path=/; domain=.${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
      }
      document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    }
  }
}

function broadcast(value: ConsentValue) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(COOKIE_CONSENT_EVENT, { detail: { consent: value } }),
  );
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readConsentCookie();
    if (stored === "pending") {
      setOpen(true);
    }
  }, []);

  const accept = () => {
    writeConsentCookie("granted");
    broadcast("granted");
    setOpen(false);
  };

  const reject = () => {
    writeConsentCookie("denied");
    clearTrackingCookies();
    broadcast("denied");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", duration: 0.55, bounce: 0.25 }}
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          className="fixed bottom-[80px] left-4 right-4 z-[1500] sm:bottom-6 sm:left-auto sm:right-6 lg:bottom-6"
        >
          <div className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <p className="font-poppins text-[15px] font-semibold text-[var(--color-haiti)]">
              We value your privacy
            </p>
            <p className="mt-2 font-poppins text-[13px] leading-[1.55] text-[var(--color-dolphin)]">
              We use cookies to enhance your browsing experience, analyze
              traffic, and personalize content. By clicking{" "}
              <span className="font-semibold text-[var(--color-haiti)]">
                Accept All
              </span>
              , you consent to our use of cookies. You can{" "}
              <span className="font-semibold text-[var(--color-haiti)]">
                Reject All
              </span>{" "}
              to keep only what&apos;s strictly necessary.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={reject}
                className="h-[44px] flex-1 rounded-[10px] border border-slate-200 bg-white font-poppins text-[14px] font-medium text-[var(--color-haiti)] transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={accept}
                className="h-[44px] flex-1 rounded-[10px] font-poppins text-[14px] font-semibold text-white shadow-md shadow-[var(--color-violet-42)]/20 transition hover:-translate-y-[1px] cursor-pointer"
                style={{ background: "var(--grad-brand)" }}
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
