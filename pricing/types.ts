/* The shape every currency's price list follows. One file per currency
   (eur.ts, gbp.ts, …); everything quoted on the site is built from these. */

export type CurrencyCode = "EUR" | "GBP" | "INR" | "USD";
export type PriceLocale = "en" | "nl";

export type Pricing = {
  currency: CurrencyCode;
  /** Shown before the amount: "€690". */
  symbol: string;
  /** `null` = this currency is billed yearly only (no monthly plan). */
  monthly: { price: number; was?: number } | null;
  yearly: { price: number; was?: number };
  /** One-time onboarding fee. */
  onboarding: number;
  /** Yearly launch price for the first `customers` customers, for `years` years. */
  launchOffer: { yearly: number; customers: number; years: number } | null;
};
