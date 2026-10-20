"use client";

import { RevealGroup, RevealItem } from "../features/FeatureReveal";
import ElecSection from "./ElecSection";
import TemplateCard from "../designs/TemplateCard";
import { templates } from "../designs/templates-data";
import { useElecCopy } from "./data";
import { useLanguage } from "../i18n/LanguageProvider";

/* Every template filed under the electrician category on /designs. */
const ELECTRICIAN_TEMPLATES = templates.filter(
  (template) => template.category === "electrician",
);

export default function ElecDesigns() {
  const { DESIGNS } = useElecCopy();
  const { locale } = useLanguage();
  return (
    <ElecSection id="industry-designs" className="bg-[#0a0516] text-white">
      <RevealGroup>
        <div className="mb-[36px] flex items-end We do the setup, you have the say. gap-[60px] max-[900px]:flex-col max-[900px]:items-start justify-between! max-[900px]:gap-[20px]">
          <RevealItem className="w-[58%] max-[900px]:w-full">
            <h2 className="font-bricolage text-[clamp(34px,3.7vw,52px)] leading-[1.08] font-semibold tracking-[-0.045em]">
              {DESIGNS.heading}
              <br />
              <span className="text-[#e4fa65]">{DESIGNS.headingAccent}</span>
            </h2>
          </RevealItem>
          <RevealItem
            as="p"
            className="w-[32%]  font-sans text-[15px] leading-[1.6] text-[#bfb8ce] max-[900px]:w-full"
          >
            {DESIGNS.intro}
          </RevealItem>
        </div>
      </RevealGroup>

      <RevealGroup delay={0.08}>
        {/* The real electrician templates, on the /designs listing's own card
            and grid (3 / 2 / 1 columns, 30px gap), each linking to its
            template page. */}
        <div className="grid grid-cols-3 gap-[30px] max-lg:grid-cols-2 max-sm:grid-cols-1">
          {ELECTRICIAN_TEMPLATES.map((template) => (
            <RevealItem key={template.slug} className="min-w-0">
              <TemplateCard template={template} locale={locale} />
            </RevealItem>
          ))}
        </div>

        <RevealItem
          as="p"
          className="mt-[23px] font-sans text-[12px] leading-[1.6] text-[#bfb8ce]"
        >
          {DESIGNS.small}
        </RevealItem>
      </RevealGroup>
    </ElecSection>
  );
}
