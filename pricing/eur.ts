import type { Pricing } from "./types";

/* Europe except the UK, and anyone whose country is unknown. The site copy is
   written in euros, so EUR must fill every field (index.ts checks this). */
export const EUR: Pricing = {
  currency: "EUR",
  symbol: "€",
  monthly: { price: 69, was: 99 },
  yearly: { price: 690, was: 990 },
  onboarding: 290,
  launchOffer: { yearly: 490, customers: 100, years: 2 },
};
