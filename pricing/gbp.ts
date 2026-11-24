import type { Pricing } from "./types";

/* UK, Guernsey, Jersey, Isle of Man, Gibraltar. No struck prices, no launch offer. */
export const GBP: Pricing = {
  currency: "GBP",
  symbol: "£",
  monthly: { price: 69 },
  yearly: { price: 690 },
  onboarding: 290,
  launchOffer: null,
};
