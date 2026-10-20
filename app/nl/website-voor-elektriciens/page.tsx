import type { Metadata } from "next";
import ElectricianClient from "@/app/website-for-electricians/ElectricianClient";
import type { AnimationStyle } from "@/app/features/FeatureReveal";

/* Keep in step with app/website-for-electricians/page.tsx. */
const animationStyle: AnimationStyle = "stagger";

export const metadata: Metadata = {
  title: "Een Website voor Elektriciens | Growth Rocket",
  description:
    "Een professionele website voor elektriciens, met Growth Rocket Hub voor aanvragen, afspraken, offertes en facturen. Hosting, onderhoud en support inbegrepen.",
  alternates: {
    canonical: "https://www.getgrowthrocket.com/nl/website-voor-elektriciens",
    languages: {
      en: "https://www.getgrowthrocket.com/website-for-electricians",
      nl: "https://www.getgrowthrocket.com/nl/website-voor-elektriciens",
    },
  },
};

/* The same page as /website-for-electricians, with the Dutch copy from
   app/website-for-electricians/data.ts. */
export default function NlElectriciansPage() {
  return <ElectricianClient animationStyle={animationStyle} />;
}
