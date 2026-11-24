/* Price phrases: sentences that change shape, not just numbers, with the
   currency. INR has no monthly billing, only EUR has the launch offer.

   Copy is written with the EUR versions (EUR_EN.perPeriod, EUR_NL.priceSummary
   … from ./index). The currency converter recognises each EUR phrase and
   swaps in the same phrase built from the visitor's pricing — which is why a
   phrase must be used whole in copy, never retyped.

   A phrase that only makes sense in some currencies returns "" for the rest.
   Those start with their own leading space so the text around them stays
   tidy when they disappear. */

import type { PriceLocale } from "./types";
import type { PriceView } from "./view";

type Phrase = Record<PriceLocale, (v: PriceView) => string>;

/** "€490 per year (normally €690) at our launch price for the first 100 customers". */
const yearlySummary: Phrase = {
  en: (v) =>
    v.offerYearly
      ? `${v.offerYearly} per year (normally ${v.yearly}) at our launch price for the first ${v.offerCustomers} customers`
      : `${v.yearly} per year`,
  nl: (v) =>
    v.offerYearly
      ? `${v.offerYearly} per jaar (normaal ${v.yearly}) met onze introductieprijs voor de eerste ${v.offerCustomers} klanten`
      : `${v.yearly} per jaar`,
};

export const PHRASES = {
  /** "€69 per month" — "₹65,000 per year" without monthly billing. */
  perPeriod: {
    en: (v) => (v.monthly ? `${v.monthly} per month` : `${v.yearly} per year`),
    nl: (v) => (v.monthly ? `${v.monthly} per maand` : `${v.yearly} per jaar`),
  },
  /** "€69/month". */
  perPeriodSlash: {
    en: (v) => (v.monthly ? `${v.monthly}/month` : `${v.yearly}/year`),
    nl: (v) => (v.monthly ? `${v.monthly}/maand` : `${v.yearly}/jaar`),
  },
  /** Page titles: "From €69/Month" / "vanaf €69 p/m". */
  perPeriodTitle: {
    en: (v) => (v.monthly ? `From ${v.monthly}/Month` : `From ${v.yearly}/Year`),
    nl: (v) => (v.monthly ? `vanaf ${v.monthly} p/m` : `vanaf ${v.yearly} per jaar`),
  },
  /** "€69 per month or €690 per year". */
  monthlyOrYearly: {
    en: (v) =>
      v.monthly ? `${v.monthly} per month or ${v.yearly} per year` : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly ? `${v.monthly} per maand of ${v.yearly} per jaar` : `${v.yearly} per jaar`,
  },
  /** "€69/month or €690/year". */
  monthlyOrYearlySlash: {
    en: (v) => (v.monthly ? `${v.monthly}/month or ${v.yearly}/year` : `${v.yearly}/year`),
    nl: (v) => (v.monthly ? `${v.monthly}/maand of ${v.yearly}/jaar` : `${v.yearly}/jaar`),
  },
  /** "€690 per year or €69 per month". */
  yearlyOrMonthly: {
    en: (v) =>
      v.monthly ? `${v.yearly} per year or ${v.monthly} per month` : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly ? `${v.yearly} per jaar of ${v.monthly} per maand` : `${v.yearly} per jaar`,
  },
  /** "€690 per year (€69 per month)". */
  yearlyMonthlyParen: {
    en: (v) =>
      v.monthly ? `${v.yearly} per year (${v.monthly} per month)` : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly ? `${v.yearly} per jaar (${v.monthly} per maand)` : `${v.yearly} per jaar`,
  },
  /** "€69 per month (€690 per year)". */
  monthlyYearlyParen: {
    en: (v) =>
      v.monthly ? `${v.monthly} per month (${v.yearly} per year)` : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly ? `${v.monthly} per maand (${v.yearly} per jaar)` : `${v.yearly} per jaar`,
  },
  /** "€69 per month, or €690 per year with annual billing". */
  monthlyOrYearlyBilling: {
    en: (v) =>
      v.monthly
        ? `${v.monthly} per month, or ${v.yearly} per year with annual billing`
        : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly
        ? `${v.monthly} per maand of ${v.yearly} per jaar bij jaarlijkse betaling`
        : `${v.yearly} per jaar`,
  },
  /** Both prices, the yearly one at the launch price where there is one. */
  priceSummary: {
    en: (v) => {
      const yearly = yearlySummary.en(v);
      return v.monthly ? `${v.monthly} per month, or ${yearly}` : yearly;
    },
    nl: (v) => {
      const yearly = yearlySummary.nl(v);
      return v.monthly ? `${v.monthly} per maand, of ${yearly}` : yearly;
    },
  },
  yearlySummary,
  /** Removable: what annual billing saves (at the launch price where there is one). */
  annualBillingSaving: {
    en: (v) => {
      const saving = v.offerSaving ?? v.annualSaving;
      return saving ? ` Annual billing saves ${saving} compared with 12 monthly payments.` : "";
    },
    nl: (v) => {
      const saving = v.offerSaving ?? v.annualSaving;
      return saving
        ? ` Met jaarlijkse betaling bespaar je ${saving} ten opzichte van 12 maandbetalingen.`
        : "";
    },
  },
  /** Removable: the per-month equivalent and saving of annual billing. */
  annualWorksOut: {
    en: (v) =>
      v.yearlyPerMonth && v.annualSaving
        ? ` Annual billing works out at ${v.yearlyPerMonth} per month and saves ${v.annualSaving} compared with 12 monthly payments.`
        : "",
    nl: (v) =>
      v.yearlyPerMonth && v.annualSaving
        ? ` Bij jaarlijkse betaling komt dat neer op ${v.yearlyPerMonth} per maand en bespaar je ${v.annualSaving} ten opzichte van twaalf maandbetalingen.`
        : "",
  },
  /** Removable: how long the launch price lasts. */
  offerTerms: {
    en: (v) =>
      v.offerYearly
        ? ` The launch price applies for your first ${v.offerYears} years; from year ${v.offerFromYear} it is ${v.yearly} per year.`
        : "",
    nl: (v) =>
      v.offerYearly
        ? ` De introductieprijs geldt voor je eerste ${v.offerYears} jaar; vanaf het ${v.offerFromYear} jaar betaal je ${v.yearly} per jaar.`
        : "",
  },
  /** "€690 per year, or choose €69 per month". */
  annualOrMonthlyChoice: {
    en: (v) =>
      v.monthly ? `${v.yearly} per year, or choose ${v.monthly} per month` : `${v.yearly} per year`,
    nl: (v) =>
      v.monthly ? `${v.yearly} per jaar, of kies ${v.monthly} per maand` : `${v.yearly} per jaar`,
  },
  /** The onboarding fee, for one plan or for both. */
  onboardingBothOptions: {
    en: (v) =>
      v.monthly
        ? `Both options have a ${v.onboarding} one-time onboarding fee.`
        : `There is a ${v.onboarding} one-time onboarding fee.`,
    nl: (v) =>
      v.monthly
        ? `Bij beide opties betaal je ${v.onboarding} eenmalige opstartkosten.`
        : `Je betaalt ${v.onboarding} eenmalige opstartkosten.`,
  },
  /** Removable: the per-month equivalent of annual billing. */
  annualWorksOutBilled: {
    en: (v) =>
      v.yearlyPerMonth
        ? ` The annual price works out to ${v.yearlyPerMonth} per month, billed annually.`
        : "",
    nl: (v) =>
      v.yearlyPerMonth
        ? ` De jaarprijs komt neer op ${v.yearlyPerMonth} per maand, jaarlijks gefactureerd.`
        : "",
  },
  /** "Both options include" — one plan where there is no monthly billing. */
  bothOptionsInclude: {
    en: (v) => (v.monthly ? "Both options include" : "The package includes"),
    nl: (v) => (v.monthly ? "Beide opties omvatten" : "Het pakket omvat"),
  },
  /** Removable: the monthly plan, for currencies that have one. */
  monthlyBilling: {
    en: (v) =>
      v.monthly ? ` Monthly billing is ${v.monthly} per month plus the same onboarding fee.` : "",
    nl: (v) =>
      v.monthly
        ? ` Bij maandelijkse betaling betaal je ${v.monthly} per maand plus dezelfde opstartkosten.`
        : "",
  },
} satisfies Record<string, Phrase>;

export type PhraseName = keyof typeof PHRASES;
export const PHRASE_NAMES = Object.keys(PHRASES) as PhraseName[];
