import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import DesignDetail, {
  buildDesignMetadata,
} from "../../../designs/DesignDetail";
import {
  categoryFromIndustrySlug,
  industrySlug,
  patternTemplateHref,
  templateHref,
} from "../../../designs/design-routes";
import { getTemplateBySlug, templates } from "../../../designs/templates-data";

/* ------------------------------------------------------------------ */
/*  PREVIOUS DESIGN DETAIL PAGE — kept for reference, replaced by the  */
/*  port of dentalcare.html below.                                     */
/*                                                                     */
/*  It was a gradient hero, a live-preview frame, an "About this Kit"  */
/*  fold of placeholder lorem ipsum, a related-designs grid, the       */
/*  lorem-ipsum TEMPLATE_FAQS accordion and prev/next navigation. The  */
/*  components it used still exist in this folder — AboutReadMore,     */
/*  TemplateHeroCTAs, TemplateLivePreview, TemplateFaqAccordion,       */
/*  RelatedTemplateCard — as do TEMPLATE_ABOUT_EXTRA / TEMPLATE_FAQS / */
/*  TEMPLATE_FAQS_SUBHEADING in ../templates-data.                     */
/* ------------------------------------------------------------------ */
/*
import Link from "next/link";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import {
  TEMPLATE_ABOUT_EXTRA,
  TEMPLATE_FAQS,
  TEMPLATE_FAQS_SUBHEADING,
} from "../templates-data";
import TemplateFaqAccordion from "./TemplateFaqAccordion";
import TemplateLivePreview from "./TemplateLivePreview";
import AboutReadMore from "./AboutReadMore";
import TemplateHeroCTAs from "./TemplateHeroCTAs";
import TemplateCard, { ComingSoonCard } from "./RelatedTemplateCard";

export default async function TemplateDetailPage({ params }) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  const index = templates.findIndex((t) => t.slug === template.slug);
  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  const MORE_DESIGNS_COUNT = 3;
  const sameCategoryTemplates = templates.filter(
    (t) =>
      t.slug !== template.slug &&
      t.category.toLowerCase() === template.category.toLowerCase(),
  );
  const hasMoreInCategory = sameCategoryTemplates.length > 0;
  const otherTemplates = sameCategoryTemplates.slice(0, MORE_DESIGNS_COUNT);
  const comingSoonCount = MORE_DESIGNS_COUNT - otherTemplates.length;
  const categoryLabel = capitalize(template.category);

  const OTHER_DESIGNS_COUNT = 3;
  const otherCategoryTemplates: typeof templates = [];
  const seenCategories = new Set([template.category.toLowerCase()]);
  if (!hasMoreInCategory) {
    for (const t of templates) {
      if (otherCategoryTemplates.length >= OTHER_DESIGNS_COUNT) break;
      const cat = t.category.toLowerCase();
      if (seenCategories.has(cat)) continue;
      seenCategories.add(cat);
      otherCategoryTemplates.push(t);
    }
  }

  const prevTemplate =
    templates[(index - 1 + templates.length) % templates.length];
  const nextTemplate = templates[(index + 1) % templates.length];

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8f9fa] text-[var(--color-haiti)]">
      // 1. Hero
      <section
        className="relative overflow-hidden pb-[80px] pt-[160px]"
        style={{
          background:
            "linear-gradient(174deg, var(--color-violet-42) 0%, var(--color-violet-23) 100%)",
        }}
      >
        <div className="md:max-w-[1400px] md:mx-auto fix">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="mb-3 font-poppins text-sm font-semibold uppercase tracking-[2px] text-white/70">
                Introducing
              </p>
              <h1 className="font-poppins text-[32px] font-bold leading-[1.15] text-white sm:text-[44px]">
                {template.title}
              </h1>
            </div>
            <div className="text-right">
              <p className="font-poppins text-[16px] text-right leading-[1.6] text-white/85 sm:text-[18px]">
                {template.tagline}
              </p>
              <TemplateHeroCTAs href={template.href} price={template.price} />
            </div>
          </div>
        </div>
      </section>

      // 2 & 3. Try it out + live demo preview
      <section className="relative z-10 xl:w-[1250px] 2xl:w-[1280px] md:mx-auto lg:-mt-8 -mt-4 lg:pb-16 pb-10">
        <TemplateLivePreview href={template.href} title={template.title} />
      </section>

      // 4. About this Kit -- lorem ipsum
      // 6. More Designs / Other Designs
      // 7. FAQ -- lorem ipsum
      // 8. Post navigation
    </main>
  );
}
*/

type TemplateDetailPageProps = {
  params: Promise<{ industry: string; slug: string }>;
};

/* Designs with their own EN URL (CUSTOM_DETAIL_PATHS) are left out: their
   pattern URL only redirects, and is served on demand with a 308. */
export function generateStaticParams() {
  return templates
    .filter((t) => templateHref(t, "en") === patternTemplateHref(t, "en"))
    .map((t) => ({
      industry: industrySlug(t.category, "en"),
      slug: t.slug,
    }));
}

export async function generateMetadata({
  params,
}: TemplateDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  return template ? buildDesignMetadata(template, "en") : {};
}

export default async function TemplateDetailPage({
  params,
}: TemplateDetailPageProps) {
  const { industry, slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  // A design reached under the wrong industry, or one with its own EN URL,
  // goes to its real URL.
  if (
    categoryFromIndustrySlug(industry, "en") !== template.category ||
    templateHref(template, "en") !== patternTemplateHref(template, "en")
  ) {
    permanentRedirect(templateHref(template, "en"));
  }

  return <DesignDetail template={template} locale="en" />;
}
