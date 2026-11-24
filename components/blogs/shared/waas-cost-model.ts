import { PRICING, formatMoney, type CurrencyCode, type PriceLocale } from "@/pricing";
import type { EurRates } from "@/app/lib/currency";
import { niceRound } from "@/app/lib/currency-dom";

/* The money behind the WordPress-vs-WaaS cost explorer (EN and NL), for one
   currency. WordPress costs are Dutch market prices in euros, converted at
   the day's rate; WaaS is Growth Rocket's own price list (pricing/*.ts). The
   explorer renders once per currency (<ByCurrency>), so every visitor sees
   their own figures from the first paint. */
export type CostModel = {
  symbol: string;
  /** Whole amount in this currency: "£1,260". */
  fmt: (amount: number) => string;
  /** A rounded "≈" total: nearest 50 (nearest 1,000 for INR). */
  approx: (amount: number) => string;
  /** A euro market price in this currency, rounded to a clean figure
      (niceRound); euros stay as written. */
  fx: (eur: number) => number;
  /** Cumulative Growth Rocket cost after `m` months. */
  aboAt: (m: number) => number;
  /** Chart scale and its grid lines. */
  maxY: number;
  ticks: number[];
  tick: (value: number) => string;
};

/* 1, 2, 2.5 or 5 × a power of ten. */
function niceStep(raw: number): number {
  const power = 10 ** Math.floor(Math.log10(raw));
  const f = raw / power;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * power;
}

export function costModel(code: CurrencyCode, rates: EurRates, locale: PriceLocale): CostModel {
  const pricing = PRICING[code];
  const rate = code === "EUR" ? 1 : rates[code];
  const fx = (eur: number) => (code === "EUR" ? eur : niceRound(eur * rate));
  const fmt = (amount: number) => formatMoney(Math.round(amount), pricing, locale);
  const approx = (amount: number) =>
    fmt(code === "INR" ? Math.round(amount / 1000) * 1000 : Math.round(amount / 50) * 50);
  // Yearly-only currencies pay the year up front.
  const aboAt = (m: number) =>
    pricing.monthly
      ? pricing.onboarding + m * pricing.monthly.price
      : pricing.onboarding + pricing.yearly.price * Math.max(1, Math.ceil(m / 12));

  const maxY = 5500 * rate;
  const step = code === "EUR" ? 1000 : niceStep(maxY / 5.5);
  const ticks: number[] = [];
  for (let v = 0; v <= maxY; v += step) ticks.push(v);
  const tick = (value: number) => {
    const k = value / 1000;
    const digits = Number.isInteger(k) ? String(k) : k.toFixed(1);
    return `${pricing.symbol}${locale === "nl" ? digits.replace(".", ",") : digits}k`;
  };

  return { symbol: pricing.symbol, fmt, approx, fx, aboAt, maxY, ticks, tick };
}
