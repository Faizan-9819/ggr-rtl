import type { PriceView } from "@/pricing";

/** The single "From …" price a teaser shows, per currency. */
export type HeadlinePrice = {
  /** Struck-through list price (EUR during the launch offer). */
  was: string | null;
  amount: string;
  period: "month" | "year";
  /** Set while a launch offer runs: "First 100 customers only". */
  offerCustomers: string | null;
};

/**
 * EUR during the launch offer: €690 struck, €490 / year, first 100 customers.
 * Other currencies: the monthly price (as before the offer), or the yearly
 * price where there is no monthly plan (INR).
 */
export function headlinePrice(view: PriceView): HeadlinePrice {
  if (view.offerYearly) {
    return {
      was: view.yearly,
      amount: view.offerYearly,
      period: "year",
      offerCustomers: view.offerCustomers,
    };
  }
  if (view.monthly) {
    return { was: null, amount: view.monthly, period: "month", offerCustomers: null };
  }
  return { was: null, amount: view.yearly ?? "", period: "year", offerCustomers: null };
}
