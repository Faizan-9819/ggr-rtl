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

export default function TemplatesPage() {
  return <DesignsListing locale="en" title={TITLE} description={DESCRIPTION} />;
}
