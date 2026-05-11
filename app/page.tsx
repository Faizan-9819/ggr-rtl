"use client";

import Hero from "./components/sections/Hero";
import ThreePillars from "./components/sections/ThreePillars";
import Evolution from "./components/sections/Evolution";
import FeatureGrid from "./components/sections/FeatureGrid";
import Pricing from "./components/sections/Pricing";
import TradesShowcase from "./components/sections/TradesShowcase";
import CTA from "./components/sections/CTA";
import FAQ from "./components/sections/FAQ";
import FloatingBlobs from "./components/FloatingBlobs";
import JsonLd from "./components/JsonLd";
import { buildFaqJsonLd, HOME_FAQS } from "./lib/faqs";
import { buildPageSchema } from "./lib/seo";
//
export default function Home() {
  const openLeadForm = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-lead-form"));
    }
  };
  //
  const openBookingForm = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-booking-form"));
    }
  };

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden pb-[80px] lg:pb-0">
      <JsonLd
        data={buildPageSchema(
          "/",
          "Growth Rocket - Not just a website. A complete business system.",
          "Your website, your enquiries, and your bookings - all in one managed system."
        )}
      />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <FloatingBlobs />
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
