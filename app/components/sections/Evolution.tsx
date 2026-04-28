"use client";
// import type { CSSProperties, ReactNode } from "react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";

// const BEFORE_ITEMS = [
//   t({ en: "Enquiries scattered across WhatsApp, email and calls", nl: "Aanvragen verspreid over WhatsApp, e-mail en telefoontjes" }),
//   t({ en: "Missed messages and forgotten follow-ups", nl: "Gemiste berichten en vergeten opvolgingen" }),
//   "No structure - just noise",
//   t({ en: "Manual back-and-forth just to set a time", nl: "Heen en weer berichten sturen om een afspraak te maken" }),
//   t({ en: "Outdated website nobody maintains", nl: "Verouderde website die niemand bijhoudt" }),
// ];

// const AFTER_ITEMS = [
//   t({ en: "Every enquiry captured with the right details", nl: "Elke aanvraag wordt vastgelegd met de juiste gegevens" }),
//   "One dashboard - see exactly what needs action",
//   t({ en: "Customers book their own appointments", nl: "Klanten plannen zelf hun afspraken" }),
//   t({ en: "Professional website, always maintained", nl: "Professionele website, altijd onderhouden" }),
//   "No technical setup - we handle everything",
// ];

// function ComparePill({
//   children,
//   background,
//   color,
// }: {
//   children: ReactNode;
//   background: string;
//   color: string;
// }) {
//   return (
//     <span
//       className="inline-flex w-fit items-center rounded-[100px] px-[28px] py-[10px] font-poppins text-[16px] font-medium uppercase tracking-[1.5px]"
//       style={{ background, color }}
//     >
//       {children}
//     </span>
//   );
// }

// function BulletRow({
//   tone,
//   children,
// }: {
//   tone: "before" | "after";
//   children: ReactNode;
// }) {
//   const isBefore = tone === "before";

//   return (
//     <li className="flex items-start gap-[10px]">
//       <span
//         className="mt-[2px] inline-flex size-[20px] shrink-0 items-center justify-center rounded-[10px] font-sans text-[10px] font-bold leading-[15px]"
//         style={{
//           background: isBefore ? "var(--color-red-200)" : "rgba(255, 229, 102, 0.2)",
//           color: isBefore ? "var(--color-red-600)" : "var(--color-amber-200)",
//         }}
//       >
//         {isBefore ? <>&#10005;</> : <>&#10003;</>}
//       </span>
//       <span
//         className="font-poppins text-[14px] leading-[21px]"
//         style={{
//           color: isBefore ? "var(--color-red-900)" : "rgba(255,255,255,0.8)",
//         }}
//       >
//         {children}
//       </span>
//     </li>
//   );
// }

// function CompareCard({
//   tone,
//   label,
//   title,
//   items,
//   delay = 0,
// }: {
//   tone: "before" | "after";
//   label: string;
//   title: string;
//   items: string[];
//   delay?: number;
// }) {
//   const isBefore = tone === "before";
//   const cardStyle: CSSProperties = isBefore
//     ? {
//         background: "#f7f4fc",
//         border: "1px solid var(--color-red-200)",
//       }
//     : {
//         background: "var(--color-violet-12)",
//         border: "1px solid rgba(255,255,255,0.04)",
//         boxShadow: "0 16px 48px -28px rgba(10,5,22,0.7)",
//       };

//   return (
//     <Reveal as="article" delay={delay} className="w-full">
//       <div
//         className="flex min-h-[350px] flex-col gap-[28px] rounded-[18px] px-[28px] py-[34px] lg:px-[32px] lg:py-[38px]"
//         style={cardStyle}
//       >
//         <ComparePill
//           background={isBefore ? "#FFEFE0" : "rgba(255, 229, 102, 0.15)"}
//           color={isBefore ? "var(--color-red-600)" : "var(--color-amber-200)"}
//         >
//           {label}
//         </ComparePill>

//         <div className="flex flex-col gap-[12px]">
//           <h3
//             className="font-poppins text-[22px] font-semibold leading-[25.5px] tracking-[-0.3px]"
//             style={{ color: isBefore ? "var(--color-haiti)" : "#ffffff" }}
//           >
//             {title}
//           </h3>

//           <ul className="flex flex-col gap-[14px] pt-[4px]">
//             {items.map((item) => (
//               <BulletRow key={item} tone={tone}>
//                 {item}
//               </BulletRow>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </Reveal>
//   );
// }

// export default function Evolution() {
//   return (
//     <section id="why-businesses-switch" className="relative overflow-hidden bg-white lg:pb-[100px] pb-[60px]">
//       <div
//         aria-hidden
//         className="pointer-events-none absolute -left-[170px] top-[4px] h-[360px] w-[224px] rotate-[37deg] opacity-70"
//         style={{
//           background:
//             "radial-gradient(50% 50% at 50% 50%, rgba(245, 158, 11, 0.18) 0%, rgba(245, 158, 11, 0) 70%)",
//         }}
//       />
//       <div
//         aria-hidden
//         className="pointer-events-none absolute -right-[122px] top-[161px] h-[270px] w-[289px] rotate-[52deg] opacity-80"
//         style={{
//           background:
//             "radial-gradient(50% 50% at 50% 50%, rgba(167, 139, 250, 0.34) 0%, rgba(167, 139, 250, 0) 70%)",
//         }}
//       />

//       <div className="fix relative flex flex-col items-center gap-[48px] lg:gap-[56px]">
//         <div className="flex w-full max-w-[912px] flex-col items-center gap-[18px]">
//           <Reveal>
//             <span className="font-poppins text-[13px] font-semibold uppercase leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               Why businesses switch
//             </span>
//           </Reveal>
//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="max-w-[912px] text-center font-poppins text-[clamp(36px,5vw,44px)] font-bold leading-[1.08] tracking-[-1px] text-[var(--color-haiti)]">
//                 <span className="block">Stop running your business</span>
//                 <span className="block">from your inbox.</span>
//               </h2>
//             </Parallax>
//           </Reveal>
//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="max-w-[514px] text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 Enquiries scattered across WhatsApp, email, and missed calls - brought into one
//                 clear place.
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         <div className="grid w-full max-w-[1000px] grid-cols-1 gap-[20px] lg:grid-cols-2">
//           <Parallax offset={10}>
//             <CompareCard
//               tone="before"
//               label="Before"
//               title="Most small businesses live with chaos"
//               items={BEFORE_ITEMS}
//             />
//           </Parallax>
//           <Parallax offset={30}>
//             <CompareCard
//               tone="after"
//               label="With Growth Rocket"
//               title="One organised place for everything"
//               items={AFTER_ITEMS}
//               delay={0.08}
//             />
//           </Parallax>
//         </div>
//       </div>
//     </section>
//   );
// }
import type { CSSProperties, ReactNode } from "react";
import Reveal from "../Reveal";
import Parallax from "../Parallax";
import { useLanguage } from "../../i18n/LanguageProvider";

const getBeforeItems = (t: any) => [
  t({ en: "Enquiries scattered across WhatsApp, email and calls", nl: "Aanvragen verspreid over WhatsApp, e-mail en telefoontjes" }),
  t({ en: "Missed messages and forgotten follow-ups", nl: "Gemiste berichten en vergeten opvolgingen" }),
  t({ en: "No structure — just noise", nl: "Geen structuur — alleen chaos" }),
  t({ en: "Manual back-and-forth just to set a time", nl: "Heen en weer berichten sturen om een afspraak te maken" }),
  t({ en: "Outdated website nobody maintains", nl: "Verouderde website die niemand bijhoudt" }),
];

const getAfterItems = (t: any) => [
  t({ en: "Every enquiry captured with the right details", nl: "Elke aanvraag wordt vastgelegd met de juiste gegevens" }),
  t({ en: "One dashboard — see exactly what needs action", nl: "Eén dashboard — zie precies wat aandacht nodig heeft" }),
  t({ en: "Customers book their own appointments", nl: "Klanten plannen zelf hun afspraken" }),
  t({ en: "Professional website, always maintained", nl: "Professionele website, altijd onderhouden" }),
  t({ en: "No technical setup — we handle everything", nl: "Geen technische installatie nodig — wij regelen alles" }),
];

function ComparePill({
  children,
  background,
  color,
}: {
  children: ReactNode;
  background: string;
  color: string;
}) {
  return (
    <span
      className="inline-flex w-fit items-center rounded-[100px] px-[28px] py-[10px] font-poppins text-[16px] font-medium uppercase tracking-[1.5px]"
      style={{ background, color }}
    >
      {children}
    </span>
  );
}

function BulletRow({
  tone,
  children,
}: {
  tone: "before" | "after";
  children: ReactNode;
}) {
  const isBefore = tone === "before";

  return (
    <li className="flex items-start gap-[10px]">
      <span
        className="mt-[2px] inline-flex size-[20px] shrink-0 items-center justify-center rounded-[10px] font-sans text-[10px] font-bold leading-[15px]"
        style={{
          background: isBefore
            ? "var(--color-red-200)"
            : "rgba(255, 229, 102, 0.2)",
          color: isBefore ? "var(--color-red-600)" : "var(--color-amber-200)",
        }}
      >
        {isBefore ? <>&#10005;</> : <>&#10003;</>}
      </span>
      <span
        className="font-poppins text-[14px] leading-[21px]"
        style={{
          color: isBefore ? "var(--color-red-900)" : "rgba(255,255,255,0.8)",
        }}
      >
        {children}
      </span>
    </li>
  );
}

function CompareCard({
  tone,
  label,
  title,
  items,
  delay = 0,
}: {
  tone: "before" | "after";
  label: string;
  title: string;
  items: string[];
  delay?: number;
}) {
  const isBefore = tone === "before";
  const cardStyle: CSSProperties = isBefore
    ? {
        background: "#f7f4fc",
        border: "1px solid var(--color-red-200)",
      }
    : {
        background: "var(--color-violet-12)",
        border: "1px solid rgba(255,255,255,0.04)",
        boxShadow: "0 16px 48px -28px rgba(10,5,22,0.7)",
      };

  return (
    <Reveal as="article" delay={delay} className="w-full">
      <div
        className="flex min-h-[425px]! flex-col gap-[28px] rounded-[18px] px-[20px] py-[34px] lg:px-[32px] lg:py-[38px]"
        style={cardStyle}
      >
        <ComparePill
          background={isBefore ? "#FFEFE0" : "rgba(255, 229, 102, 0.15)"}
          color={isBefore ? "var(--color-red-600)" : "var(--color-amber-200)"}
        >
          {label}
        </ComparePill>

        <div className="flex flex-col gap-[12px]">
          <h3
            className="font-poppins text-[22px] font-semibold leading-[25.5px] tracking-[-0.3px]"
            style={{ color: isBefore ? "var(--color-haiti)" : "#ffffff" }}
          >
            {title}
          </h3>

          <ul className="flex flex-col gap-[14px] pt-[4px]">
            {items.map((item) => (
              <BulletRow key={item} tone={tone}>
                {item}
              </BulletRow>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function Evolution() {
  const { t } = useLanguage();
  return (
    <section
      id="why-businesses-switch"
      className="relative overflow-hidden bg-white lg:pb-[100px] pb-[60px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[170px] top-[4px] h-[360px] w-[224px] rotate-[37deg] opacity-70"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(245, 158, 11, 0.18) 0%, rgba(245, 158, 11, 0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[122px] top-[161px] h-[270px] w-[289px] rotate-[52deg] opacity-80"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(167, 139, 250, 0.34) 0%, rgba(167, 139, 250, 0) 70%)",
        }}
      />

      <div className="fix relative flex flex-col items-center gap-[48px] lg:gap-[56px]">
        <div className="flex w-full max-w-[912px] flex-col items-center gap-[18px]">
          <Reveal>
            <span className="font-poppins text-[13px] font-semibold uppercase leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
              {t({
                en: "Why businesses switch",
                nl: "Waarom bedrijven overstappen",
              })}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="max-w-[912px] text-center font-poppins text-[clamp(36px,5vw,44px)] font-bold leading-[1.08] tracking-[-1px] text-[var(--color-haiti)]">
              <span className="block">
                {t({
                  en: "Stop running your business",
                  nl: "Stop met je bedrijf runnen",
                })}
              </span>
              <span className="block">
                {t({ en: "from your inbox.", nl: "vanuit losse berichten." })}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[514px] text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
              {t({
                en: "Enquiries scattered across WhatsApp, email, and missed calls - brought into one clear place.",
                nl: "Aanvragen verspreid over WhatsApp, e-mail en gemiste oproepen worden samengebracht in één duidelijk systeem.",
              })}
            </p>
          </Reveal>
        </div>

        <div className="grid w-full max-w-[1000px] grid-cols-1 gap-6 lg:gap-[20px] lg:grid-cols-2">
          <CompareCard
            tone="before"
            label={t({ en: "Before", nl: "Voor" })}
            title={t({
              en: "Most small businesses live with chaos",
              nl: "Veel kleine bedrijven werken zonder overzicht",
            })}
            items={getBeforeItems(t)}
          />
          <CompareCard
            tone="after"
            label={t({ en: "With Growth Rocket", nl: "Met Growth Rocket" })}
            title={t({
              en: "One organised place for everything",
              nl: "Eén centrale plek voor alle aanvragen en afspraken",
            })}
            items={getAfterItems(t)}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}
