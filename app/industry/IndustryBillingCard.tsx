"use client";

import { useState } from "react";
import { fillPrices } from "@/pricing";
import ButtonF from "../components/ui/ButtonF";
import { ByCurrency } from "../components/Regional";
import {
  resolvePlan,
  type Billing,
} from "../components/sections/pricing/billing-plans";
import { useIndustryCopy } from "./copy";

function openLeadForm() {
  window.dispatchEvent(new CustomEvent("open-lead-form"));
}

/* Design is the pricing page's BillingCard; every string comes from
   electricians.html's `[data-price-*]` / `[data-billing-*]` nodes, with the
   figures as `{token}` templates resolved per currency (see BillingCard). */
export default function IndustryBillingCard() {
  const { BILLING, BILLING_UI, PRICING, SETUP_FEE } = useIndustryCopy();
  const [billing, setBilling] = useState<Billing>("annual");
  const isAnnual = billing === "annual";

  const tab =
    "inline-flex min-h-[38px] w-1/2 cursor-pointer items-center justify-center gap-[9px] rounded-full px-[12px] py-[10px] font-sans text-[12px] leading-none font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white";

  return (
    <div className="box-border w-full max-w-[450px] rounded-[13px] bg-[#0a0516] p-[32px] text-white max-[600px]:p-[24px]">
      {/* Hidden for yearly-only currencies (INR). */}
      <div
        role="group"
        aria-label={BILLING_UI.groupLabel}
        data-monthly-only
        className="mb-[25px] flex w-full items-center gap-[4px] rounded-full bg-[#262626] p-[5px]"
      >
        <button
          type="button"
          onClick={() => setBilling("annual")}
          aria-pressed={isAnnual}
          className={`${tab} ${
            isAnnual ? "bg-white text-[#0a0516]" : "bg-[#262626] text-white"
          }`}
        >
          {BILLING_UI.annually}{" "}
          <span
            className={`inline-block rounded-full px-[6px] py-[5px] text-[10px] leading-none font-extrabold whitespace-nowrap ${
              isAnnual
                ? "bg-[#0a0516] text-[#e4fa65]"
                : "bg-[#e4fa65] text-[#0a0516]"
            }`}
          >
            <ByCurrency render={(view) => fillPrices(BILLING_UI.saveBadge, view)} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setBilling("monthly")}
          aria-pressed={!isAnnual}
          className={`${tab} ${
            !isAnnual ? "bg-white text-[#0a0516]" : "bg-[#262626] text-white"
          }`}
        >
          {BILLING_UI.monthly}
        </button>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="min-h-[245px] max-[600px]:min-h-0"
      >
        <ByCurrency
          as="div"
          render={(view) => {
            const plan = resolvePlan(BILLING, billing, view);
            return (
              <>
                {/* Strike rule matches the source's magenta `::after`. */}
                {plan.old && (
                  <div className="relative mb-[12px] inline-block font-sans text-[26px] leading-[1.15] font-medium tracking-[0.01em] text-white/75 tabular-nums after:absolute after:inset-x-0 after:top-[48%] after:h-px after:rounded-full after:bg-[#ed6acb] after:content-['']">
                    {plan.old}
                  </div>
                )}

                <div className="flex flex-wrap items-baseline gap-[10px]">
                  <strong className="font-bricolage text-[76px] leading-[1.15] font-semibold tracking-[-0.04em] text-[#e4fa65] max-[900px]:text-[62px]">
                    {plan.current}
                  </strong>
                  <span className="font-sans text-[14px] font-medium text-[#c9c2d4]">
                    {plan.period}
                  </span>
                </div>

                {plan.offer && (
                  <p className="mt-[8px] mb-0 font-sans text-[14px] leading-[1.3] font-semibold text-[#e4fa65]">
                    {plan.offer}
                  </p>
                )}

                <div className="my-[15px] flex flex-wrap items-center gap-[8px] font-sans text-[13px] text-white">
                  <strong className="font-semibold whitespace-nowrap">
                    {fillPrices(SETUP_FEE.amount, view)}
                  </strong>
                  <span>{SETUP_FEE.label}</span>
                </div>

                {plan.detail && (
                  <p className="mt-[10px] font-sans text-[12px] leading-[1.5] text-[#c9c2d4]">
                    {plan.detail}
                  </p>
                )}

                {plan.saving && (
                  <p className="mt-[10px] font-sans text-[12px] leading-[1.5] font-semibold text-[#e4fa65]">
                    {plan.saving}
                  </p>
                )}
              </>
            );
          }}
        />
      </div>

      {/* Opens the site-wide lead enquiry form StickyActions listens for. */}
      <ButtonF
        onClick={openLeadForm}
        variant="lime"
        arrowSize={18}
        className="mt-[24px] flex w-fit cursor-pointer"
      >
        {PRICING.cta.label}
      </ButtonF>

      <ByCurrency
        as="div"
        render={(view) => {
          const { terms } = resolvePlan(BILLING, billing, view);
          return terms ? (
            <p className="mt-[16px] mb-0 font-sans text-[12px] leading-[1.55] text-[#c9c2d4]">
              {terms}
            </p>
          ) : null;
        }}
      />
    </div>
  );
}
