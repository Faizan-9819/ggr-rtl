import type { Pricing } from "./types";

/* India. Yearly billing only: the monthly/annual switch and every
   monthly-only line are hidden for these visitors. */
export const INR: Pricing = {
  currency: "INR",
  symbol: "₹",
  monthly: null,
  yearly: { price: 65000 },
  onboarding: 19000,
  launchOffer: null,
};
