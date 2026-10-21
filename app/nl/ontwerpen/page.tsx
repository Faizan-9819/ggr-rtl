import type { Metadata } from "next";
import { socialMeta } from "../../lib/seo";
import DesignsListing from "../../designs/DesignsListing";

const TITLE = "Websitevoorbeelden per branche | Growth Rocket";
const DESCRIPTION =
  "Bekijk websiteontwerpen voor het mkb en zzp’ers. Kies een stijl en wij stemmen je website af op jouw huisstijl, diensten en klanten en bouwen hem voor je.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMeta(TITLE, DESCRIPTION, "/nl/ontwerpen"),
  alternates: {
    canonical: "https://www.getgrowthrocket.com/nl/ontwerpen",
    languages: {
      en: "https://www.getgrowthrocket.com/designs",
      nl: "https://www.getgrowthrocket.com/nl/ontwerpen",
    },
  },
};

export default function NlDesignsPage() {
  return <DesignsListing locale="nl" title={TITLE} description={DESCRIPTION} />;
}
