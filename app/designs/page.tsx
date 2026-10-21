import type { Metadata } from "next";
import { socialMeta } from "../lib/seo";
import DesignsListing from "./DesignsListing";
import { LISTING_COPY } from "./industry-copy";

const { title: TITLE, description: DESCRIPTION } = LISTING_COPY.en;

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
