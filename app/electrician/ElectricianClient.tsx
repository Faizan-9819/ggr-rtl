"use client";

import Evolution from "../components/sections/Evolution";
import FeatureGrid from "../components/sections/FeatureGrid";
import Pricing from "../components/sections/Pricing";
// import TradesShowcase from "../components/sections/TradesShowcase";
import CTA from "../components/sections/CTA";
import FAQ from "../components/sections/FAQ";
import FloatingBlobs from "../components/FloatingBlobs";
import JsonLd from "../components/JsonLd";
import { buildFaqJsonLd } from "../lib/faqs";
import CTA2 from "../components/sections/CTA2";
import ElectricalUse from "../components/sections/ELectricalUse";
import EGridCards from "../components/sections/EGridCards";
import EBlogSec from "../components/sections/EBlogSec";
import type { BlogPost } from "../lib/blog-posts";
import ElectricHero from "../components/sections/ElectricHero";
import PillarSec from "./PillarSec";
import BrandProofSec from "./BrandProofSec";

type Props = {
  posts: BlogPost[];
};

const electricianEvolutionCards = {
  eyebrow: "Why businesses switch",
  mainTitle: ["Stop running your business", "from your phone."] as const,
  description:
    "Most electricians lose jobs not because of skill - but because of missed communication.",
  beforeCard: {
    label: "Before",
    title: "Most electricians live with chaos:",
    items: [
      "Missed calls while on-site",
      "WhatsApp messages getting buried",
      "No clear system to track enquiries",
      "Endless back-and-forth to schedule jobs",
      "Outdated or no website",
    ],
  },
  afterCard: {
    label: "With Growth Rocket",
    title: "One organised system for everything",
    items: [
      "Every enquiry captured with the right details",
      "Clear dashboard - no confusion",
      "One dashboard - see exactly what needs action",
      "Professional website, always maintained",
      "You focus on work - we handle the system",
    ],
  },
};

export default function ElectricianClient({ posts }: Props) {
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
    <main className="relative min-h-screen overflow-x-hidden bg-white pb-[80px] lg:pb-0">
      <JsonLd data={buildFaqJsonLd()} />
      <FloatingBlobs />
      {/* <Hero onStartClick={openLeadForm} onBookClick={openBookingForm} /> */}
      <ElectricHero onStartClick={openLeadForm} onBookClick={openBookingForm} />
      <PillarSec />

      <Evolution {...electricianEvolutionCards} />
      <EGridCards />
      <ElectricalUse />
      <CTA2 onStartClick={openLeadForm} />
      <FeatureGrid />
      <Pricing onStartClick={openLeadForm} />
      <BrandProofSec />

      <CTA onStartClick={openLeadForm} />
      <FAQ onBookClick={openBookingForm} />
      <EBlogSec posts={posts} />
    </main>
  );
}
