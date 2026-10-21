import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import DesignsListing from "../../../designs/DesignsListing";
import {
  INDUSTRY_SLUGS,
  categoryFromIndustrySlug,
  designsHref,
  templateHref,
} from "../../../designs/design-routes";
import { getIndustryCopy } from "../../../designs/industry-copy";
import { getTemplateBySlug } from "../../../designs/templates-data";
import { socialMeta } from "../../../lib/seo";

type IndustryPageProps = {
  params: Promise<{ industry: string }>;
};

export function generateStaticParams() {
  return Object.values(INDUSTRY_SLUGS).map((s) => ({ industry: s.nl }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { industry } = await params;
  const category = categoryFromIndustrySlug(industry, "nl");
  if (!category) return {};
  const origin = "https://www.getgrowthrocket.com";
  const copy = getIndustryCopy(category, "nl");

  return {
    ...(copy && {
      title: copy.title,
      description: copy.description,
      ...socialMeta(copy.title, copy.description, designsHref("nl", category)),
    }),
    alternates: {
      canonical: `${origin}${designsHref("nl", category)}`,
      languages: {
        en: `${origin}${designsHref("en", category)}`,
        nl: `${origin}${designsHref("nl", category)}`,
      },
    },
  };
}

/** /nl/ontwerpen/<branche> — the designs listing, pre-filtered. */
export default async function NlIndustryDesignsPage({
  params,
}: IndustryPageProps) {
  const { industry } = await params;
  const category = categoryFromIndustrySlug(industry, "nl");

  if (!category) {
    const template = getTemplateBySlug(industry);
    if (template) permanentRedirect(templateHref(template, "nl"));
    notFound();
  }

  const copy = getIndustryCopy(category, "nl");
  return (
    <DesignsListing
      locale="nl"
      category={category}
      title={copy?.title ?? ""}
      description={copy?.description ?? ""}
    />
  );
}
