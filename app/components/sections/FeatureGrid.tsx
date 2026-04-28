"use client";

import Image from "next/image";
import Reveal from "../Reveal";
import { useLanguage } from "../../i18n/LanguageProvider";
import type { Translation } from "../../i18n/config";

type Feature = {
  icon: string;
  title: Translation;
  desc: string;
  accent?: boolean;
};

const FEATURES: Feature[] = [
  {
    icon: "/figma/feat-1.svg",
    title: {
      en: "Professional website",
      nl: "Professionele website voor je bedrijf",
    },
    desc: "Designed, built, and deployed — a site that feels made for your business.",
  },
  {
    icon: "/figma/feat-2.svg",
    title: { en: "Enquiry capture", nl: "Aanvragen automatisch verzamelen" },
    desc: "Structured forms with the fields that matter for your service.",
  },
  {
    icon: "/figma/feat-3.svg",
    title: { en: "Booking system", nl: "Online afspraken laten inplannen" },
    desc: "Let customers pick a time — confirmed automatically, zero back-and-forth.",
  },
  {
    icon: "/figma/feat-4.svg",
    title: { en: "WhatsApp connect", nl: "Direct contact via WhatsApp" },
    desc: "A one-tap chat button for customers already using WhatsApp.",
  },
  {
    icon: "/figma/feat-5.svg",
    title: { en: "Growth Rocket Hub", nl: "Growth Rocket Hub" },
    desc: "One dashboard to see every enquiry and booking at a glance.",
  },
  {
    icon: "/figma/feat-6.svg",
    title: {
      en: "EU hosting + SSL",
      nl: "Veilige hosting in Europa (AVG-proof)",
    },
    desc: "Secure European hosting, GDPR-ready, encrypted out of the box.",
  },
  {
    icon: "/figma/feat-7.svg",
    title: { en: "Content updates", nl: "Wij passen je website voor je aan" },
    desc: "Send us changes, we make them. No dashboard to learn, no wait.",
  },
  {
    icon: "/figma/feat-8.svg",
    title: {
      en: "Monthly maintenance",
      nl: "Maandelijks onderhoud en updates",
    },
    desc: "Updates, backups, security — handled for you every single month.",
  },
  {
    icon: "/figma/feat-9.svg",
    title: { en: "Ticket support", nl: "Snelle ondersteuning wanneer nodig" },
    desc: "Email and ticket support from people who actually know your site.",
  },
];

export default function FeatureGrid() {
  const { t } = useLanguage();
  return (
    <section
      id="features"
      className="relative bg-white lg:pb-[100px] pb-[60px]"
    >
      <div className="fix flex flex-col items-center lg:gap-[56px] gap-[28px]">
        <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
          <Reveal>
            <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
              What you get
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
              <span className="block">
                {t({
                  en: "Everything your business needs.",
                  nl: "Alles wat je nodig hebt om online klanten te krijgen.",
                })}
              </span>
              <span className="block text-grad-brand">
                {t({ en: "In one place.", nl: "Op één plek." })}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
              Nine core capabilities that come standard with every Growth Rocket
              plan.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px] w-full">
          {FEATURES.map((f, i) => (
            <Reveal
              key={f.title.en}
              delay={i * 0.04}
              className="group relative flex flex-col gap-[7px] px-[24px] py-[28px] rounded-[16px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_14px_40px_-12px_rgba(91,33,182,0.18)]"
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-[16px] pointer-events-none bg-[var(--color-violet-98)] group-hover:bg-[linear-gradient(170deg,var(--color-violet-98)_0%,var(--color-violet-92)_100%)] transition-colors duration-300"
              />
              {/* <span className="relative flex items-center justify-center size-[44px] rounded-[12px] bg-white border border-[var(--color-amber-50)]">
                <Image src={f.icon} alt="" width={22} height={22} />

              </span> */}
              <div className="relative flex items-center gap-[10px] lg:flex-col lg:items-start">
  <span className="flex items-center justify-center size-[44px] rounded-[12px] bg-white border border-[var(--color-amber-50)] shrink-0">
    <Image src={f.icon} alt="" width={22} height={22} />
  </span>

  <h3 className="sm:hidden font-poppins font-semibold text-[18px] leading-[25.5px] tracking-[-0.3px] text-[var(--color-haiti)] lg:pt-[8.6px]">
    {t(f.title)}
  </h3>
</div>

              <div className="relative pt-[8.6px]">
                <h3 className="hidden sm:block font-poppins font-semibold text-[18px] leading-[25.5px] tracking-[-0.3px] text-[var(--color-haiti)]">
                  {t(f.title)}
                </h3>
              </div>
              <p className="relative font-poppins text-[13px] leading-[20.8px] text-[var(--color-slate-500)]">
                {f.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
