"use client";
import Reveal from "@/app/components/Reveal";
import ButtonF from "@/app/components/ui/ButtonF";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import { FOLD } from "./theme";

/* Solid violet fold with lime emphasis and the lime pill CTA. */
export default function PartnersCTA() {
  const { t } = useLanguage();
  const openPartnerForm = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-partner-form"));
    }
  };

  return (
    <section className={`relative overflow-hidden bg-[#5b2dce] ${FOLD}`}>
      <div className="fix flex flex-col items-center gap-[18px] max-w-[1000px]">
        <Reveal>
          <h2 className="m-0 text-center font-bricolage text-[clamp(38px,4.6vw,65px)] font-semibold leading-[1.07] tracking-[-0.045em] text-white">
            {t({ en: "Help businesses", nl: "Help bedrijven" })}{" "}
            <br className="lg:hidden" />
            {t({ en: "grow online.", nl: "online groeien." })}
            <br />
            <span className="text-[#e4fa65]">
              {t({
                en: "Build recurring income.",
                nl: "Bouw terugkerend inkomen op.",
              })}
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-[12px] pt-[6px]">
            <ButtonF
              variant="lime"
              size="lg"
              onClick={openPartnerForm}
              className="justify-center"
            >
              {t({ en: "Become a Partner", nl: "Word partner" })}
            </ButtonF>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-[20px] gap-y-[10px] p-0 pt-[4px]">
            {[
              t({
                en: "Become part of the Growth Rocket Partner Network.",
                nl: "Word onderdeel van het Growth Rocket Partnernetwerk.",
              }),
            ].map(
              (item) => (
                <li key={item} className="flex items-center gap-[6px]">
                  <span className="w-full text-center font-sans text-[14px] leading-[1.5] text-white/[0.88]">
                    {item}
                  </span>
                </li>
              ),
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
