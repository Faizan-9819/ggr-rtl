"use client";

import { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import Hero from "../components/sections/Hero";
import ThreePillars from "../components/sections/ThreePillars";
import Evolution from "../components/sections/Evolution";
import FeatureGrid from "../components/sections/FeatureGrid";
import Pricing from "../components/sections/Pricing";
import TradesShowcase from "../components/sections/TradesShowcase";
import CTA from "../components/sections/CTA";
import FAQ from "../components/sections/FAQ";
// import FloatingBlobs from "../components/FloatingBlobs"; // disabled: causes scroll lag
import JsonLd from "../components/JsonLd";
import { buildFaqJsonLd, HOME_FAQS } from "../lib/faqs";
import { buildPageSchema } from "../lib/seo";
import LocaleMeta from "../components/LocaleMeta";

export default function NlHomeClient() {
  const { setLocale } = useLanguage();

  useEffect(() => {
    setLocale("nl");
  }, [setLocale]);

  const openLeadForm = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-lead-form"));
    }
  };

  const openBookingForm = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-booking-form"));
    }
  };

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden pb-[80px] lg:pb-0">
      <JsonLd
        data={buildPageSchema(
          "/nl/",
          "Beheerde Websites voor Kleine Bedrijven | Growth Rocket",
          "Een professionele website voor uw bedrijf — gebouwd, gehost en beheerd voor u. Vaste jaarprijs, live in 7 dagen. Bekijk hoe het werkt."
        )}
      />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS, "nl")} />
      <LocaleMeta
        title={{
          en: "Professional Websites for Small Businesses | Growth Rocket",
          nl: "Beheerde Websites voor Kleine Bedrijven | Growth Rocket",
        }}
        description={{
          en: "A professional website for your small business — built, hosted and managed for you. Fixed yearly price, live in 7 days. See how it works.",
          nl: "Een professionele website voor uw bedrijf — gebouwd, gehost en beheerd voor u. Vaste jaarprijs, live in 7 dagen. Bekijk hoe het werkt.",
        }}
      />
      {/* <FloatingBlobs /> */}
      <Hero onStartClick={openLeadForm} onBookClick={openBookingForm} />
      <ThreePillars />
      <Evolution />
      <FeatureGrid />
      <Pricing onStartClick={openLeadForm} />
      <TradesShowcase />
      <CTA onStartClick={openLeadForm} />
      <FAQ onBookClick={openBookingForm} items={HOME_FAQS} />
    </main>
  );
}
