import { FALLBACK_RATES, type EurRates } from "./currency";

/* Daily ECB rates from Frankfurter (free, no key). Only used for euro amounts
   on the page that are not our prices — a blog post quoting what freelancers
   charge, say. Our own prices always come from pricing/*.ts, never a rate. */
const RATES_URL =
  "https://api.frankfurter.dev/v1/latest?base=EUR&symbols=GBP,INR,USD";

/** Server-only: called once in the root layout and passed to CurrencyProvider. */
export async function getEurRates(): Promise<EurRates> {
  try {
    const res = await fetch(RATES_URL, {
      // Refresh twice a day. Pages stay static and regenerate on this interval.
      next: { revalidate: 60 * 60 * 12 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return FALLBACK_RATES;
    const data = (await res.json()) as { rates?: Record<string, unknown> };
    const rates: EurRates = { ...FALLBACK_RATES };
    for (const code of Object.keys(rates) as (keyof EurRates)[]) {
      const value = data.rates?.[code];
      if (typeof value === "number" && Number.isFinite(value) && value > 0) {
        rates[code] = value;
      }
    }
    return rates;
  } catch {
    return FALLBACK_RATES;
  }
}
