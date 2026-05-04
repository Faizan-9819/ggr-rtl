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
    <main className="relative min-h-screen overflow-x-hidden bg-white lg:pb-0">
      <JsonLd data={buildFaqJsonLd()} />
      <FloatingBlobs />
      {/* <Hero onStartClick={openLeadForm} onBookClick={openBookingForm} /> */}
      <ElectricHero onStartClick={openLeadForm} onBookClick={openBookingForm} />
      <PillarSec />

      <Evolution {...electricianEvolutionCards} />
      <EGridCards />
      <ElectricalUse />
      <CTA2 onStartClick={openLeadForm} />
      <FeatureGrid
        eyebrow={{ en: "What you get", nl: "Wat je krijgt" }}
        heading={{
          line1: {
            en: "Everything your electrical business needs.",
            nl: "Alles wat je elektrisch bedrijf nodig heeft.",
          },
          line2: { en: "In one place.", nl: "Op één plek." },
        }}
        subheading={{
          en: "Nine core capabilities that come standard with every Growth Rocket plan.",
          nl: "Negen kernfuncties die standaard bij elk Growth Rocket-pakket horen.",
        }}
        features={[
          {
            icon: "/figma/feat-1.svg",
            title: { en: "Professional website", nl: "Professionele website" },
            desc: {
              en: "Designed, built, and deployed — a site that feels made for your business.",
              nl: "Ontworpen, gebouwd en live gezet — een website die bij jouw bedrijf past.",
            },
          },
          {
            icon: "/figma/feat-2.svg",
            title: { en: "Enquiry capture", nl: "Aanvragen vastleggen" },
            desc: {
              en: "Capture the right details for every electrical job.",
              nl: "Leg de juiste details vast voor elke elektrische klus.",
            },
          },
          {
            icon: "/figma/feat-3.svg",
            title: { en: "Booking system", nl: "Boekingssysteem" },
            desc: {
              en: "Let customers pick a time — confirmed automatically, zero back-and-forth.",
              nl: "Laat klanten zelf een tijd kiezen — automatisch bevestigd.",
            },
          },
          {
            icon: "/figma/feat-4.svg",
            title: { en: "WhatsApp connect", nl: "WhatsApp-koppeling" },
            desc: {
              en: "A one-tap chat button for urgent enquiries and quick communication.",
              nl: "Een chatknop voor dringende aanvragen en snelle communicatie.",
            },
          },
          {
            icon: "/figma/feat-5.svg",
            title: { en: "Growth Rocket Hub", nl: "Growth Rocket Hub" },
            desc: {
              en: "One dashboard to see every enquiry and booking at a glance.",
              nl: "Eén dashboard om alle aanvragen en boekingen in één oogopslag te zien.",
            },
          },
          {
            icon: "/figma/feat-6.svg",
            title: { en: "EU hosting + SSL", nl: "EU-hosting + SSL" },
            desc: {
              en: "Secure European hosting, GDPR-ready, fully managed.",
              nl: "Veilige Europese hosting, AVG-proof, volledig beheerd.",
            },
          },
          {
            icon: "/figma/feat-7.svg",
            title: { en: "Content updates", nl: "Contentupdates" },
            desc: {
              en: "Send us changes, we make them. No dashboard to learn, no wait.",
              nl: "Stuur je wijzigingen, wij regelen het. Geen dashboard nodig.",
            },
          },
          {
            icon: "/figma/feat-8.svg",
            title: { en: "Monthly maintenance", nl: "Maandelijks onderhoud" },
            desc: {
              en: "Updates, backups, security — handled for you every single month.",
              nl: "Updates, back-ups en beveiliging — elke maand geregeld.",
            },
          },
          {
            icon: "/figma/feat-9.svg",
            title: { en: "Ticket support", nl: "Ticketondersteuning" },
            desc: {
              en: "Email and ticket support from people who understand your system.",
              nl: "E-mail- en ticketondersteuning van mensen die jouw systeem kennen.",
            },
          },
        ]}
      />
      <Pricing onStartClick={openLeadForm} />
      <BrandProofSec />

      <CTA onStartClick={openLeadForm} />
      <FAQ onBookClick={openBookingForm} />
      <EBlogSec posts={posts} />
    </main>
  );
}
