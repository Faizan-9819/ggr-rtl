import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import DesignsListing from "../DesignsListing";
import DesignDetail, { buildDesignMetadata } from "../DesignDetail";
import {
  CUSTOM_DETAIL_PATHS,
  DESIGNS_BASE,
  INDUSTRY_SLUGS,
  categoryFromIndustrySlug,
  designFromCustomPath,
  designsHref,
  templateHref,
} from "../design-routes";
import { getIndustryCopy } from "../industry-copy";
import { getTemplateBySlug } from "../templates-data";
import { socialMeta } from "../../lib/seo";

type IndustryPageProps = {
  params: Promise<{ industry: string }>;
};

/** The design whose custom EN detail path is /designs/<segment>, if any. */
function customDesign(segment: string) {
  const custom = designFromCustomPath(
    `${DESIGNS_BASE.en}/${decodeURIComponent(segment)}`,
  );
  return custom ? getTemplateBySlug(custom.slug) : undefined;
}

export function generateStaticParams() {
  const customSegments = Object.values(CUSTOM_DETAIL_PATHS).flatMap(
    ({ en }) =>
      en?.startsWith(`${DESIGNS_BASE.en}/`)
        ? [{ industry: en.slice(DESIGNS_BASE.en.length + 1) }]
        : [],
  );
  return [
    ...Object.values(INDUSTRY_SLUGS).map((s) => ({ industry: s.en })),
    ...customSegments,
  ];
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { industry } = await params;
  const design = customDesign(industry);
  if (design) return buildDesignMetadata(design, "en");

  const category = categoryFromIndustrySlug(industry, "en");
  if (!category) return {};
  const origin = "https://www.getgrowthrocket.com";
  const copy = getIndustryCopy(category, "en");

  return {
    ...(copy && {
      title: copy.title,
      description: copy.description,
      ...socialMeta(copy.title, copy.description, designsHref("en", category)),
    }),
    alternates: {
      canonical: `${origin}${designsHref("en", category)}`,
      languages: {
        en: `${origin}${designsHref("en", category)}`,
        nl: `${origin}${designsHref("nl", category)}`,
      },
    },
  };
}

/**
 * /designs/<industry> — the designs listing, pre-filtered to one industry.
 * Also serves the designs whose own EN URL is one segment under /designs
 * (CUSTOM_DETAIL_PATHS), e.g. /designs/shinesquad-home-cleaning-website.
 */
export default async function IndustryDesignsPage({
  params,
}: IndustryPageProps) {
  const { industry } = await params;
  const design = customDesign(industry);
  if (design) return <DesignDetail template={design} locale="en" />;

  const category = categoryFromIndustrySlug(industry, "en");

  if (!category) {
    // Old /designs/<design> links: send them to the design's page.
    const template = getTemplateBySlug(industry);
    if (template) permanentRedirect(templateHref(template, "en"));
    notFound();
  }

  const copy = getIndustryCopy(category, "en");
  return (
    <DesignsListing
      locale="en"
      category={category}
      title={copy?.title ?? ""}
      description={copy?.description ?? ""}
    />
  );
}
