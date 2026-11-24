/* The plan shown on a billing card (pricing page, industry pages, design
   pages), resolved per currency from `{token}` templates — so each card's
   copy stays its own while the figures come from pricing/*.ts. */

import { fillPrices, type PriceView } from "@/pricing";

export type Billing = "annual" | "monthly";

/** One plan's lines as `{token}` templates. A line whose figure the currency
    doesn't have (fillPrices → null) is left out. */
export type PlanTemplate = {
  /** Struck-through list price. */
  old?: string;
  current: string;
  period: string;
  detail?: string;
  saving?: string;
  /** Who the price is for, under it. */
  offer?: string;
  /** Small print under the call to action. */
  terms?: string;
};

export type PlanTemplates = {
  /** The annual plan while the currency has a launch offer (EUR). */
  annualOffer: PlanTemplate;
  annual: PlanTemplate;
  monthly: PlanTemplate;
};

export type Plan = {
  old: string | null;
  current: string;
  period: string;
  detail: string | null;
  saving: string | null;
  offer: string | null;
  terms: string | null;
};

export function resolvePlan(
  templates: PlanTemplates,
  billing: Billing,
  view: PriceView,
): Plan {
  // Yearly-only currencies (INR) hide the switch; they always get annual.
  const template =
    billing === "monthly" && view.hasMonthly
      ? templates.monthly
      : view.hasOffer
        ? templates.annualOffer
        : templates.annual;
  const fill = (line?: string) => (line ? fillPrices(line, view) : null);
  return {
    old: fill(template.old),
    current: fill(template.current) ?? "",
    period: template.period,
    detail: fill(template.detail),
    saving: fill(template.saving),
    offer: fill(template.offer),
    terms: fill(template.terms),
  };
}
