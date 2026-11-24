/* Derived figures, money formatting and `{token}` templates.

   Copy quotes more than the four base numbers (a per-month equivalent, the
   saving, the first-year total…). They are computed here from the currency's
   Pricing, never typed, so a price change is one edit in eur.ts / gbp.ts / … */

import type { CurrencyCode, PriceLocale, Pricing } from "./types";

/** Figures that are an amount of money. */
export const MONEY_TOKENS = [
  "monthly",
  "monthlyWas",
  "yearly",
  "yearlyWas",
  "onboarding",
  "yearlyPerMonth",
  "twelveMonthly",
  "annualSaving",
  "firstYear",
  "threeYears",
  "offerYearly",
  "offerPerMonth",
  "offerSaving",
  "offerFirstYear",
  /** What the first year costs at today's price: launch price if there is one. */
  "firstYearNow",
] as const;

/** Figures that are not money: a percentage, a count, words. */
export const OTHER_TOKENS = [
  "savingPercent",
  "offerCustomers",
  "offerYears",
  "offerFromYear",
] as const;

export type MoneyToken = (typeof MONEY_TOKENS)[number];
export type PriceToken = MoneyToken | (typeof OTHER_TOKENS)[number];

const ALL_TOKENS: ReadonlySet<string> = new Set([
  ...MONEY_TOKENS,
  ...OTHER_TOKENS,
]);

export type PriceView = Record<PriceToken, string | null> & {
  currency: CurrencyCode;
  symbol: string;
  locale: PriceLocale;
  /** False for yearly-only currencies (INR): no monthly plan, no switch. */
  hasMonthly: boolean;
  hasOffer: boolean;
};

/** Every money figure as a number; `null` when the currency doesn't have it. */
export function priceAmounts(p: Pricing): Record<MoneyToken, number | null> {
  const monthly = p.monthly?.price ?? null;
  const yearly = p.yearly.price;
  const twelveMonthly = monthly === null ? null : monthly * 12;
  const offer = p.launchOffer?.yearly ?? null;
  return {
    monthly,
    monthlyWas: p.monthly?.was ?? null,
    yearly,
    yearlyWas: p.yearly.was ?? null,
    onboarding: p.onboarding,
    yearlyPerMonth: monthly === null ? null : yearly / 12,
    twelveMonthly,
    annualSaving: twelveMonthly === null ? null : twelveMonthly - yearly,
    firstYear: yearly + p.onboarding,
    threeYears: monthly === null ? yearly * 3 : monthly * 36,
    offerYearly: offer,
    offerPerMonth: offer === null ? null : offer / 12,
    offerSaving:
      offer === null || twelveMonthly === null ? null : twelveMonthly - offer,
    offerFirstYear: offer === null ? null : offer + p.onboarding,
    firstYearNow: (offer ?? yearly) + p.onboarding,
  };
}

/* Thousands grouping written out by hand rather than with Intl, so the server
   and every browser produce the exact same string (a difference would be a
   hydration mismatch). */
function group(digits: string, sep: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

/* Indian grouping: last three digits, then pairs — 1,00,000. */
function groupIndian(digits: string): string {
  if (digits.length <= 3) return digits;
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${head},${digits.slice(-3)}`;
}

/**
 * `€690`, `€57.50` / `€57,50`, `£2,484` / `£2.484`, `₹1,00,000`.
 * Whole amounts show no decimals. INR always rounds to whole rupees.
 */
export function formatMoney(
  amount: number,
  pricing: Pick<Pricing, "currency" | "symbol">,
  locale: PriceLocale,
): string {
  const negative = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);
  if (pricing.currency === "INR") {
    return `${negative}${pricing.symbol}${groupIndian(String(Math.round(abs)))}`;
  }
  const whole = Math.abs(abs - Math.round(abs)) < 0.005;
  const fixed = whole ? String(Math.round(abs)) : abs.toFixed(2);
  const [int, dec] = fixed.split(".");
  const thousands = locale === "nl" ? "." : ",";
  const decimal = locale === "nl" ? "," : ".";
  return `${negative}${pricing.symbol}${group(int, thousands)}${dec ? decimal + dec : ""}`;
}

const CARDINAL: Record<PriceLocale, string[]> = {
  en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
  nl: ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien"],
};
/* "from year three" / "vanaf het derde jaar". */
const FROM_YEAR: Record<PriceLocale, string[]> = {
  en: CARDINAL.en,
  nl: ["", "eerste", "tweede", "derde", "vierde", "vijfde", "zesde", "zevende", "achtste", "negende", "tiende"],
};

function word(list: string[], n: number): string {
  return list[n] ?? String(n);
}

/** Every token as display text for one currency and language. */
export function priceView(pricing: Pricing, locale: PriceLocale): PriceView {
  const amounts = priceAmounts(pricing);
  const money = {} as Record<MoneyToken, string | null>;
  for (const token of MONEY_TOKENS) {
    const value = amounts[token];
    money[token] = value === null ? null : formatMoney(value, pricing, locale);
  }
  const offer = pricing.launchOffer;
  const percent =
    amounts.annualSaving === null || !amounts.twelveMonthly
      ? null
      : `${Math.round((amounts.annualSaving / amounts.twelveMonthly) * 100)}%`;

  return {
    ...money,
    savingPercent: percent,
    offerCustomers: offer ? String(offer.customers) : null,
    offerYears: offer ? word(CARDINAL[locale], offer.years) : null,
    offerFromYear: offer ? word(FROM_YEAR[locale], offer.years + 1) : null,
    currency: pricing.currency,
    symbol: pricing.symbol,
    locale,
    hasMonthly: pricing.monthly !== null,
    hasOffer: offer !== null,
  };
}

/**
 * Fills `{token}` placeholders: `"Save {annualSaving} a year"`.
 *
 * Returns `null` when the line uses a figure this currency doesn't have
 * (INR has no monthly figures, only EUR has the launch offer): the caller
 * hides that line. An unknown token throws, which catches typos.
 */
export function fillPrices(template: string, view: PriceView): string | null {
  let missing = false;
  const out = template.replace(/\{(\w+)\}/g, (_, token: string) => {
    if (!ALL_TOKENS.has(token)) {
      throw new Error(`fillPrices: unknown price token {${token}} in "${template}"`);
    }
    const value = view[token as PriceToken];
    if (value === null) missing = true;
    return value ?? "";
  });
  return missing ? null : out;
}
