import type { Metadata } from "next";
import { socialMeta } from "../lib/seo";
import DesignsListing from "./DesignsListing";

const TITLE = "Website Designs for Small Businesses | Growth Rocket";
const DESCRIPTION =
  "Explore website designs for small businesses. Choose a style and we’ll adapt it to your brand, services and customers, then build your website for you.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMeta(TITLE, DESCRIPTION, "/designs"),
  alternates: {
    canonical: "https://www.getgrowthrocket.com/designs",
    languages: {
      en: "https://www.getgrowthrocket.com/designs",
      nl: "https://www.getgrowthrocket.com/nl/ontwerpen",
    },
  },
};

/* ------------------------------------------------------------------ */
/*  PREVIOUS PAGE — kept for reference, replaced by the                */
/*  `body.designs-page` folds from Growth Rocket Designs.html.         */
/* ------------------------------------------------------------------ */
/*
export default function TemplatesPage() {
  return (
    <main className="bg-[var(--bg)] text-[var(--fg)]">
      <div className="w-full bg-[#F2EEFC]">
        <section className="fix pt-[64px] pb-[44px]  md:pt-[160px] md:pb-[56px]">
          <h1 className="mx-auto mb-4 font-inter text-[30px] sm:text-[40px] lg:text-[56px] font-bold tracking-[-1px] lg:tracking-[-2px] leading-tight text-[var(--color-haiti)]">
            Choose Your Design:
            <span className="text-grad-brand"> Go Live.</span>
          </h1>
          <p className="mt-[18px] max-w-[760px]  font-poppins text-[17px] font-normal leading-[26px] text-[rgb(107,101,128)]">
            Pick a professional design, customize it, and go live instantly—{" "}
            simple and hassle-free.
          </p>
        </section>
      </div>

      <TemplatesPageClient />
    </main>
  );
}
*/

export default function TemplatesPage() {
  return <DesignsListing locale="en" />;
}
