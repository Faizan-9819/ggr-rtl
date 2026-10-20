import type { Metadata } from "next";
import ElectricianClient from "./ElectricianClient";
import type { AnimationStyle } from "../features/FeatureReveal";

/* Scroll-reveal style for this page. See app/features/animationStyle.md.
   "stagger" — children rise, scale and un-blur in sequence; headlines by word.
   "simple"  — the original fade + 24px rise, whole blocks at once. */
const animationStyle: AnimationStyle = "stagger";

export const metadata: Metadata = {
  title: "A Website for Electricians | Growth Rocket",
  description:
    "A professional website for electricians, with Growth Rocket Hub for enquiries, appointments, quotes and invoices. Hosting, maintenance and support included.",
  alternates: {
    canonical: "https://www.getgrowthrocket.com/website-for-electricians",
    languages: {
      en: "https://www.getgrowthrocket.com/website-for-electricians",
      nl: "https://www.getgrowthrocket.com/nl/website-voor-elektriciens",
    },
  },
};

export default function ElectriciansPage() {
  return <ElectricianClient animationStyle={animationStyle} />;
}
