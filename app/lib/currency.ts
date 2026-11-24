/* Country → currency, and the cookie names. Shared by proxy.ts and the
   browser, so nothing server-only may be imported here. */

import type { CurrencyCode } from "@/pricing";

/** The visitor's currency, set by proxy.ts on every page request (1 day). */
export const CURRENCY_COOKIE = "ggr_currency";
/** `?country=GB` testing override (browser session); `?country=auto` clears it. */
export const COUNTRY_OVERRIDE_COOKIE = "ggr_country";

/** EUR → currency rates used when the live rates can't be fetched. */
export const FALLBACK_RATES: Record<Exclude<CurrencyCode, "EUR">, number> = {
  GBP: 0.84,
  INR: 104,
  USD: 1.1,
};

export type EurRates = typeof FALLBACK_RATES;

const GBP_COUNTRIES = new Set(["GB", "UK", "GG", "JE", "IM", "GI"]);
const EUR_COUNTRIES = new Set([
  "AD", "AL", "AT", "AX", "BA", "BE", "BG", "BY", "CH", "CY", "CZ", "DE", "DK",
  "EE", "ES", "FI", "FO", "FR", "GR", "HR", "HU", "IE", "IS", "IT", "LI", "LT",
  "LU", "LV", "MC", "MD", "ME", "MK", "MT", "NL", "NO", "PL", "PT", "RO", "RS",
  "RU", "SE", "SI", "SK", "SM", "UA", "VA", "XK",
]);

export function currencyForCountry(country: string): CurrencyCode {
  const c = country.trim().toUpperCase();
  if (GBP_COUNTRIES.has(c)) return "GBP";
  if (c === "IN") return "INR";
  if (EUR_COUNTRIES.has(c)) return "EUR";
  return "USD";
}

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return value === "EUR" || value === "GBP" || value === "INR" || value === "USD";
}

/** Reads one cookie in the browser; null when absent (or on the server). */
export function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}
