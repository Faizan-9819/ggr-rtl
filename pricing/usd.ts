import type { Pricing } from "./types";

/* Every country not priced in EUR, GBP or INR. No struck prices, no launch offer. */
export const USD: Pricing = {
  currency: "USD",
  symbol: "$",
  monthly: { price: 75 },
  yearly: { price: 750 },
  onboarding: 290,
  launchOffer: null,
};
