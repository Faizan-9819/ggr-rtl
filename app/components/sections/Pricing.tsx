"use client";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Get online fast with a professional one-page website.", nl: "Snel online met een professionele one-page website." }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "1-page professional website", nl: "Professionele one-page website" }),
//       t({ en: "WhatsApp enquiry connect", nl: "WhatsApp-koppeling voor aanvragen" }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({ en: "Everything you need to capture and manage enquiries.", nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren." }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({ en: "Booking & appointment system", nl: "Boekings- en afsprakensysteem" }),
//       t({ en: "Growth Rocket Hub dashboard", nl: "Growth Rocket Hub-dashboard" }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Bespoke design and advanced features, built around you.", nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf." }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// function PlanCard({ p, delay, onStartClick }: { p: Plan; delay: number; onStartClick?: () => void }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />
//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}
//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>
//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>
//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>
//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-extrabold text-[15px] leading-[15px] line-through tracking-[-2px]"
//               style={{ color: p.strikeColor }}
//             >
//               {p.strike}
//             </span>
//           )}
//         </div>
//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>
//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />
//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f) => (
//             <li key={f} className="flex items-end gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>
//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-[background,transform] hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-[background,transform] hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// export default function Pricing({ onStartClick }: { onStartClick?: () => void }) {
//   return (
//     <section id="pricing" className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]">

//       <div className="fix flex flex-col items-center gap-[48px]">
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               Transparent Pricing
//             </span>
//           </Reveal>
//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 One yearly price. <span className="text-grad-brand">No surprises.</span>
//               </h2>
//             </Parallax>
//           </Reveal>
//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 No setup fees. No monthly bills. No hidden charges. One fixed amount per year.
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px] w-full max-w-[900px]">
//           {getPlans(t).map((p, i) => (
//             <Parallax key={p.eyebrow} offset={(i + 1) * 15}>
//               <PlanCard p={p} delay={i * 0.07} onStartClick={onStartClick} />
//             </Parallax>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// import { ArrowRight } from "lucide-react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonIcon?: boolean;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const PLANS: Plan[] = [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Get online fast with a professional one-page website.", nl: "Snel online met een professionele one-page website." }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "1-page professional website", nl: "Professionele one-page website" }),
//       t({ en: "WhatsApp enquiry connect", nl: "WhatsApp-koppeling voor aanvragen" }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({ en: "Everything you need to capture and manage enquiries.", nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren." }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({ en: "Booking & appointment system", nl: "Boekings- en afsprakensysteem" }),
//       t({ en: "Growth Rocket Hub dashboard", nl: "Growth Rocket Hub-dashboard" }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Bespoke design and advanced features, built around you.", nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf." }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// function PlanCard({ p, delay, onStartClick }: { p: Plan; delay: number; onStartClick?: () => void }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>

//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span className="">{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f) => (
//             <li key={f} className="flex items-end gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-[background,transform] hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-[background,transform] hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// export default function Pricing({ onStartClick }: { onStartClick?: () => void }) {
//   return (
//     <section id="pricing" className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]">
//       <div className="fix flex flex-col items-center gap-[48px]">
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               Transparent Pricing
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 One yearly price. <span className="text-grad-brand">No surprises.</span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 No setup fees. No monthly bills. No hidden charges. One fixed amount per year.
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px] w-full max-w-[900px]">
//           {PLANS.map((p, i) => (
//             <Parallax key={p.eyebrow} offset={(i + 1) * 15}>
//               <PlanCard p={p} delay={i * 0.07} onStartClick={onStartClick} />
//             </Parallax>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// import { ArrowRight } from "lucide-react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonIcon?: boolean;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Get online fast with a professional one-page website.", nl: "Snel online met een professionele one-page website." }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "1-page professional website", nl: "Professionele one-page website" }),
//       t({ en: "WhatsApp enquiry connect", nl: "WhatsApp-koppeling voor aanvragen" }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({ en: "Everything you need to capture and manage enquiries.", nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren." }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({ en: "Booking & appointment system", nl: "Boekings- en afsprakensysteem" }),
//       t({ en: "Growth Rocket Hub dashboard", nl: "Growth Rocket Hub-dashboard" }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Bespoke design and advanced features, built around you.", nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf." }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// function PlanCard({
//   p,
//   delay,
//   onStartClick,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>

//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span className="">{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f) => (
//             <li key={f} className="flex items-end gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-[background,transform] hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-[background,transform] hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// export default function Pricing({
//   onStartClick,
// }: {
//   onStartClick?: () => void;
// }) {
//   const { t } = useLanguage();
//   return (
//     <section
//       id="pricing"
//       className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
//     >
//       <div className="fix flex flex-col items-center gap-[48px]">
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 {t({
//                   en: "One yearly price.",
//                   nl: "Eén vaste prijs per jaar.",
//                 })}{" "}
//                 <span className="text-grad-brand">
//                   {t({ en: "No surprises.", nl: "Geen verrassingen." })}
//                 </span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 {t({
//                   en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
//                   nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
//                 })}
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-[16px] w-full max-w-[900px]">
//           {getPlans(t).map((p, i) => (
//             <PlanCard
//               key={p.eyebrow}
//               p={p}
//               delay={i * 0.07}
//               onStartClick={onStartClick}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// ========================
// ======================== chat - fail
// "use client";

// import { useState } from "react";
// import { ArrowRight } from "lucide-react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonIcon?: boolean;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Get online fast with a professional one-page website.", nl: "Snel online met een professionele one-page website." }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "1-page professional website", nl: "Professionele one-page website" }),
//       t({ en: "WhatsApp enquiry connect", nl: "WhatsApp-koppeling voor aanvragen" }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({ en: "Everything you need to capture and manage enquiries.", nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren." }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({ en: "Booking & appointment system", nl: "Boekings- en afsprakensysteem" }),
//       t({ en: "Growth Rocket Hub dashboard", nl: "Growth Rocket Hub-dashboard" }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Bespoke design and advanced features, built around you.", nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf." }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0" style={{ background: bg }}>
//       <span className="font-sans font-bold text-[9px]" style={{ color }}>
//         ✓
//       </span>
//     </span>
//   );
// }

// function PlanCard({
//   p,
//   delay,
//   onStartClick,
//   compact,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
//   compact?: boolean;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col h-fit transition-transform duration-500 " +
//         (compact
//           ? "px-0 py-0 shadow-none"
//           : "px-[27px] py-[31px] rounded-[18px] hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       <div className="relative flex flex-col">
//         <span className="pb-[12px] font-semibold uppercase text-[13px] tracking-[2px]" style={{ color: p.eyebrowColor }}>
//           {p.eyebrow}
//         </span>

//         <p className="pb-[6px] text-[13px]" style={{ color: p.textColor }}>
//           {p.desc}
//         </p>

//         <div className="flex items-end gap-[6px]">
//           <span className="font-bold text-[36px]" style={{ color: p.priceColor }}>
//             {p.price}
//           </span>

//           {p.strike && (
//             <span className="text-[14px]" style={{ color: p.strikeColor }}>
//               <span className="line-through">{p.strike}</span>
//             </span>
//           )}
//         </div>

//         <span className="pb-[16px] text-[12px]" style={{ color: p.periodColor }}>
//           {p.period}
//         </span>

//         <ul className="pb-[16px] flex flex-col gap-[8px]">
//           {p.features.map((f) => (
//             <li key={f} className="flex gap-[8px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span className="text-[13px]" style={{ color: p.textColor }}>
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           onClick={onStartClick}
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full bg-white py-[12px] rounded-[10px] font-semibold text-[var(--color-violet-42)]"
//               : "w-full border border-[var(--color-violet-42)] py-[12px] rounded-[10px] font-semibold text-[var(--color-violet-42)]"
//           }
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// export default function Pricing({ onStartClick }: { onStartClick?: () => void }) {
//   const { t } = useLanguage();
//   const [openIndex, setOpenIndex] = useState<number | null>(0);

//   return (
//     <section className="bg-[#faf7ff] py-[60px] lg:py-[100px]">
//       <div className="fix flex flex-col items-center gap-[48px]">

//         {/* HEADER */}
//         <div className="text-center max-w-[700px]">
//           <h2 className="text-[32px] lg:text-[44px] font-bold">
//             {t({ en: "Simple pricing", nl: "Simpele prijzen" })}
//           </h2>
//         </div>

//         {/* MOBILE ACCORDION */}
//         <div className="w-full max-w-[900px] flex flex-col gap-4 lg:hidden">
//           {getPlans(t).map((p, i) => {
//             const isOpen = openIndex === i;

//             return (
//               <div key={i} className="border rounded-[14px] bg-white overflow-hidden">
//                 <button
//                   onClick={() => setOpenIndex(isOpen ? null : i)}
//                   className="w-full flex justify-between px-[16px] py-[14px]"
//                 >
//                   <div>
//                     <div className="text-[13px] font-semibold">{p.eyebrow}</div>
//                     <div className="text-[18px] font-bold">{p.price}</div>
//                   </div>

//                   <ArrowRight className={isOpen ? "rotate-90" : ""} />
//                 </button>

//                 <div className={isOpen ? "max-h-[1000px]" : "max-h-0 overflow-hidden"}>
//                   <div className="p-[12px]">
//                     <PlanCard p={p} delay={0} onStartClick={onStartClick} compact />
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* DESKTOP */}
//         <div className="hidden lg:grid grid-cols-3 gap-[16px] max-w-[900px] w-full">
//           {getPlans(t).map((p, i) => (
//             <PlanCard key={i} p={p} delay={i * 0.1} onStartClick={onStartClick} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// ================================
// ================================ grok
// import { ChevronDown } from "lucide-react";
// import { useState } from "react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Get online fast with a professional one-page website.", nl: "Snel online met een professionele one-page website." }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "1-page professional website", nl: "Professionele one-page website" }),
//       t({ en: "WhatsApp enquiry connect", nl: "WhatsApp-koppeling voor aanvragen" }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({ en: "Everything you need to capture and manage enquiries.", nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren." }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({ en: "Booking & appointment system", nl: "Boekings- en afsprakensysteem" }),
//       t({ en: "Growth Rocket Hub dashboard", nl: "Growth Rocket Hub-dashboard" }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({ en: "Bespoke design and advanced features, built around you.", nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf." }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// // Desktop Plan Card (unchanged)
// function PlanCard({
//   p,
//   delay,
//   onStartClick,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>
//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span>{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f, i) => (
//             <li key={i} className="flex items-start gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-all hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-all hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// // Mobile Accordion Card
// function AccordionPlanCard({
//   p,
//   isOpen,
//   onToggle,
//   onStartClick,
// }: {
//   p: Plan;
//   isOpen: boolean;
//   onToggle: () => void;
//   onStartClick?: () => void;
// }) {
//   return (
//     <div className="w-full">
//       <div
//         className={`rounded-[18px] overflow-hidden border transition-all duration-300 ${
//           isOpen ? "border-violet-500 shadow-xl" : "border-slate-200"
//         }`}
//         style={{ background: p.cardBg }}
//       >
//         {/* Accordion Header */}
//         <button
//           onClick={onToggle}
//           className="w-full px-6 py-5 flex items-center justify-between text-left"
//           aria-expanded={isOpen}
//         >
//           <div className="flex items-center gap-3">
//             <span
//               className="font-poppins font-semibold uppercase text-[13px] tracking-[2px]"
//               style={{ color: p.eyebrowColor }}
//             >
//               {p.eyebrow}
//             </span>
//             {p.recommended && (
//               <span className="rounded-full bg-[var(--color-amber-200)] text-[var(--color-violet-21)] text-[10px] font-bold px-3 py-1 tracking-wider">
//                 RECOMMENDED
//               </span>
//             )}
//           </div>

//           <div className="flex items-center gap-4">
//             <span
//               className="font-poppins font-bold text-[28px] leading-none tracking-[-0.8px]"
//               style={{ color: p.priceColor }}
//             >
//               {p.price}
//             </span>
//             <ChevronDown
//               className={`w-6 h-6 transition-transform duration-300 text-violet-600 ${
//                 isOpen ? "rotate-180" : ""
//               }`}
//             />
//           </div>
//         </button>

//         {/* Expandable Content */}
//         <div
//           className={`overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="px-6 pb-8 pt-2">
//             <p
//               className="font-poppins text-[13px] leading-[20.8px] mb-6"
//               style={{ color: p.textColor }}
//             >
//               {p.desc}
//             </p>

//             <div className="flex items-end gap-2 mb-1">
//               <span
//                 className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//                 style={{ color: p.priceColor }}
//               >
//                 {p.price}
//               </span>
//               {p.strike && (
//                 <span
//                   className="pb-2 line-through text-[16px]"
//                   style={{ color: p.strikeColor }}
//                 >
//                   {p.strike}
//                 </span>
//               )}
//             </div>

//             <span
//               className="font-poppins text-[12px] leading-[20.8px] block mb-6"
//               style={{ color: p.periodColor }}
//             >
//               {p.period}
//             </span>

//             <div className="h-px w-full mb-6" style={{ background: p.divider }} />

//             <ul className="space-y-[11px] mb-8">
//               {p.features.map((f, i) => (
//                 <li key={i} className="flex items-start gap-[9px]">
//                   <Check bg={p.checkBg} color={p.checkColor} />
//                   <span
//                     className="font-poppins text-[13px] leading-[20.8px]"
//                     style={{ color: p.textColor }}
//                   >
//                     {f}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             <button
//               onClick={onStartClick}
//               className={`w-full rounded-[10px] py-[15px] font-sans font-semibold text-[14px] transition-all active:scale-[0.98] ${
//                 p.buttonVariant === "filled-white"
//                   ? "bg-white text-[var(--color-violet-42)] hover:brightness-95"
//                   : "bg-white border border-[var(--color-violet-42)] text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)]"
//               }`}
//               type="button"
//             >
//               {p.button}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Main Component
// export default function Pricing({
//   onStartClick,
// }: {
//   onStartClick?: () => void;
// }) {
//   const { t } = useLanguage();
//   const plans = getPlans(t);

//   const [openIndex, setOpenIndex] = useState<number>(1); // Pro plan open by default

//   const togglePlan = (index: number) => {
//     setOpenIndex(openIndex === index ? -1 : index);
//   };

//   return (
//     <section
//       id="pricing"
//       className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
//     >
//       <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center gap-[48px]">
//         {/* Header Section */}
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 {t({ en: "One yearly price.", nl: "Eén vaste prijs per jaar." })}{" "}
//                 <span className="text-grad-brand">
//                   {t({ en: "No surprises.", nl: "Geen verrassingen." })}
//                 </span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 {t({
//                   en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
//                   nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
//                 })}
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         {/* Pricing Content */}
//         <div className="w-full max-w-[900px]">
//           {/* Desktop Grid */}
//           <div className="hidden lg:grid grid-cols-3 gap-5 lg:gap-[16px]">
//             {plans.map((p, i) => (
//               <PlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 delay={i * 0.07}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>

//           {/* Mobile Accordion */}
//           <div className="lg:hidden flex flex-col gap-4">
//             {plans.map((p, i) => (
//               <AccordionPlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 isOpen={openIndex === i}
//                 onToggle={() => togglePlan(i)}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// =========================== final grok
// import { ChevronDown } from "lucide-react";
// import { useState } from "react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Get online fast with a professional one-page website.",
//       nl: "Snel online met een professionele one-page website.",
//     }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({
//         en: "1-page professional website",
//         nl: "Professionele one-page website",
//       }),
//       t({
//         en: "WhatsApp enquiry connect",
//         nl: "WhatsApp-koppeling voor aanvragen",
//       }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({
//       en: "Everything you need to capture and manage enquiries.",
//       nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren.",
//     }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({
//         en: "Booking & appointment system",
//         nl: "Boekings- en afsprakensysteem",
//       }),
//       t({
//         en: "Growth Rocket Hub dashboard",
//         nl: "Growth Rocket Hub-dashboard",
//       }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Bespoke design and advanced features, built around you.",
//       nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf.",
//     }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// // Desktop Plan Card (kept same as before)
// function PlanCard({
//   p,
//   delay,
//   onStartClick,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>
//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span>{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f, i) => (
//             <li key={i} className="flex items-start gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-all hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-all hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// // Improved Mobile Accordion Card
// function AccordionPlanCard({
//   p,
//   isOpen,
//   onToggle,
//   onStartClick,
// }: {
//   p: Plan;
//   isOpen: boolean;
//   onToggle: () => void;
//   onStartClick?: () => void;
// }) {
//   return (
//     <div className="w-full">
//       <div
//         className={`rounded-[18px] overflow-hidden border transition-all duration-300 ${
//           isOpen
//             ? "border-violet-500 shadow-xl"
//             : "border-slate-200 hover:border-slate-300"
//         }`}
//         style={{ background: p.cardBg }}
//       >
//         {/* Header - Always visible */}
//         <button
//           onClick={onToggle}
//           className="w-full px-6 py-5 flex items-center justify-between text-left group"
//           aria-expanded={isOpen}
//         >
//           <div className="flex-1 pr-4">
//             <div className="flex items-center gap-3 mb-6">
//               <span
//                 className="font-poppins font-semibold uppercase text-[13px] tracking-[2px]"
//                 style={{ color: p.eyebrowColor }}
//               >
//                 {p.eyebrow}
//               </span>
//               {p.recommended && (
//                 <span className="rounded-full bg-[var(--color-amber-200)] text-[var(--color-violet-21)] text-[10px] font-bold px-3 py-0.5 tracking-wider">
//                   RECOMMENDED
//                 </span>
//               )}
//             </div>

//             {/* Short description - always visible */}
//             <p
//               className="font-poppins text-[13px] leading-[20px] line-clamp-2"
//               style={{ color: p.textColor }}
//             >
//               {p.desc}
//             </p>
//           </div>

//           {/* Price + Chevron */}
//           <div className="flex flex-col items-end  gap-9 shrink-0">
//             <span
//               className="font-poppins font-bold text-[28px] leading-none tracking-[-0.5px]"
//               style={{ color: p.priceColor }}
//             >
//               {p.price}
//             </span>
//             <ChevronDown
//               className={`w-5 h-5 transition-transform duration-300 ${
//                 isOpen ? "rotate-180" : ""
//               }`}
//               style={{
//                 color:
//                   p.priceColor === "#ffffff"
//                     ? "#d1d5db"
//                     : "var(--color-violet-42)",
//               }}
//             />
//           </div>
//         </button>

//         {/* Expandable Content */}
//         <div
//           className={`overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div
//             className="px-6 pb-8 border-t"
//             style={{ borderColor: p.divider }}
//           >
//             {/* Full Price Section (only in expanded state) */}
//             <div className="pt-4 pb-0 flex items-end gap-3">
//               <span
//                 className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//                 style={{ color: p.priceColor }}
//               >
//                 {p.price}
//               </span>
//               {p.strike && (
//                 <span
//                   className="pb-2 line-through text-[17px]"
//                   style={{ color: p.strikeColor }}
//                 >
//                   {p.strike}
//                 </span>
//               )}
//             </div>

//             <span
//               className="font-poppins text-[12px] leading-[20.8px] block mb-3"
//               style={{ color: p.periodColor }}
//             >
//               {p.period}
//             </span>

//             <div
//               className="h-px w-full mb-6"
//               style={{ background: p.divider }}
//             />

//             {/* Features */}
//             <ul className="space-y-[11px] mb-8">
//               {p.features.map((f, i) => (
//                 <li key={i} className="flex items-start gap-[9px]">
//                   <Check bg={p.checkBg} color={p.checkColor} />
//                   <span
//                     className="font-poppins text-[13px] leading-[20.8px]"
//                     style={{ color: p.textColor }}
//                   >
//                     {f}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             {/* Button */}
//             <button
//               onClick={onStartClick}
//               className={`w-full rounded-[10px] py-[15px] font-sans font-semibold text-[14px] transition-all active:scale-[0.98] ${
//                 p.buttonVariant === "filled-white"
//                   ? "bg-white text-[var(--color-violet-42)] hover:brightness-95"
//                   : "bg-white border border-[var(--color-violet-42)] text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)]"
//               }`}
//               type="button"
//             >
//               {p.button}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Main Pricing Component
// export default function Pricing({
//   onStartClick,
// }: {
//   onStartClick?: () => void;
// }) {
//   const { t } = useLanguage();
//   const plans = getPlans(t);

//   const [openIndex, setOpenIndex] = useState<number>(1); // Pro open by default

//   const togglePlan = (index: number) => {
//     setOpenIndex(openIndex === index ? -1 : index);
//   };

//   return (
//     <section
//       id="pricing"
//       className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
//     >
//       <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center gap-[48px]">
//         {/* Header */}
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 {t({
//                   en: "One yearly price.",
//                   nl: "Eén vaste prijs per jaar.",
//                 })}{" "}
//                 <span className="text-grad-brand">
//                   {t({ en: "No surprises.", nl: "Geen verrassingen." })}
//                 </span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 {t({
//                   en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
//                   nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
//                 })}
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         {/* Pricing Cards */}
//         <div className="w-full max-w-[900px]">
//           {/* Desktop Grid */}
//           <div className="hidden lg:grid grid-cols-3 gap-5 lg:gap-[16px]">
//             {plans.map((p, i) => (
//               <PlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 delay={i * 0.07}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>

//           {/* Mobile Accordion */}
//           <div className="lg:hidden flex flex-col gap-4">
//             {plans.map((p, i) => (
//               <AccordionPlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 isOpen={openIndex === i}
//                 onToggle={() => togglePlan(i)}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// ======================
// ======================
// import { ChevronDown } from "lucide-react";
// import { useState } from "react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Get online fast with a professional one-page website.",
//       nl: "Snel online met een professionele one-page website.",
//     }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({
//         en: "1-page professional website",
//         nl: "Professionele one-page website",
//       }),
//       t({
//         en: "WhatsApp enquiry connect",
//         nl: "WhatsApp-koppeling voor aanvragen",
//       }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({
//       en: "Everything you need to capture and manage enquiries.",
//       nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren.",
//     }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({
//         en: "Booking & appointment system",
//         nl: "Boekings- en afsprakensysteem",
//       }),
//       t({
//         en: "Growth Rocket Hub dashboard",
//         nl: "Growth Rocket Hub-dashboard",
//       }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Bespoke design and advanced features, built around you.",
//       nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf.",
//     }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// // Desktop Plan Card (unchanged)
// function PlanCard({
//   p,
//   delay,
//   onStartClick,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>
//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span>{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f, i) => (
//             <li key={i} className="flex items-start gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-all hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-all hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// // Fixed Mobile Accordion Card - Price shown ONLY ONCE
// function AccordionPlanCard({
//   p,
//   isOpen,
//   onToggle,
//   onStartClick,
// }: {
//   p: Plan;
//   isOpen: boolean;
//   onToggle: () => void;
//   onStartClick?: () => void;
// }) {
//   return (
//     <div className="w-full">
//       <div
//         className={`rounded-[18px] overflow-hidden border transition-all duration-300 ${
//           isOpen
//             ? "border-violet-500 shadow-xl"
//             : "border-slate-200 hover:border-slate-300"
//         }`}
//         style={{ background: p.cardBg }}
//       >
//         {/* Header (Closed State) - Shows Price + Description */}
//         <button
//           onClick={onToggle}
//           className="w-full px-6 py-5 flex items-center justify-start text-left"
//           aria-expanded={isOpen}
//         >
//           <div className="flex-1 pr-4">
//             <div className="flex items-center gap-3 mb-5">
//               <span
//                 className="font-poppins font-semibold uppercase text-[13px] tracking-[2px]"
//                 style={{ color: p.eyebrowColor }}
//               >
//                 {p.eyebrow}
//               </span>
//               {p.recommended && (
//                 <span className="rounded-full bg-[var(--color-amber-200)] text-[var(--color-violet-21)] text-[10px] font-bold px-3 py-0.5 tracking-wider">
//                   RECOMMENDED
//                 </span>
//               )}
//             </div>

//             {/* Description - Always visible (2 lines) */}
//             <p
//               className="font-poppins text-[13px] leading-[20px] line-clamp-2 pr-2"
//               style={{ color: p.textColor }}
//             >
//               {p.desc}
//             </p>
//           </div>

//           {/* Price shown ONLY here in header */}
//           <div className="flex flex-col items-end gap-1  shrink-0">
//             <span
//               className="font-poppins font-bold text-[28px] leading-none tracking-[-0.6px]"
//               style={{ color: p.priceColor }}
//             >
//               {p.price}
//             </span>
//             {p.strike && (
//               <span
//                 className="text-xs line-through"
//                 style={{ color: p.strikeColor }}
//               >
//                 {p.strike}
//               </span>
//             )}
//           </div>

//           <ChevronDown
//             className={`w-5 h-5 ml-3 transition-transform duration-300 shrink-0 ${
//               isOpen ? "rotate-180" : ""
//             }`}
//             style={{
//               color:
//                 p.priceColor === "#ffffff"
//                   ? "#d1d5db"
//                   : "var(--color-violet-42)",
//             }}
//           />
//         </button>

//         {/* Expanded Content - NO duplicate price */}
//         <div
//           className={`overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div
//             className="px-6 pb-8 pt-2 border-t"
//             style={{ borderColor: p.divider }}
//           >
//             <div
//               className="h-px w-full mb-6"
//               style={{ background: p.divider }}
//             />

//             {/* Features */}
//             <ul className="space-y-[11px] mb-8">
//               {p.features.map((f, i) => (
//                 <li key={i} className="flex items-start gap-[9px]">
//                   <Check bg={p.checkBg} color={p.checkColor} />
//                   <span
//                     className="font-poppins text-[13px] leading-[20.8px]"
//                     style={{ color: p.textColor }}
//                   >
//                     {f}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             {/* Button */}
//             <button
//               onClick={onStartClick}
//               className={`w-full rounded-[10px] py-[15px] font-sans font-semibold text-[14px] transition-all active:scale-[0.98] ${
//                 p.buttonVariant === "filled-white"
//                   ? "bg-white text-[var(--color-violet-42)] hover:brightness-95"
//                   : "bg-white border border-[var(--color-violet-42)] text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)]"
//               }`}
//               type="button"
//             >
//               {p.button}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Main Component
// export default function Pricing({
//   onStartClick,
// }: {
//   onStartClick?: () => void;
// }) {
//   const { t } = useLanguage();
//   const plans = getPlans(t);

//   const [openIndex, setOpenIndex] = useState<number>(1); // Pro open by default

//   const togglePlan = (index: number) => {
//     setOpenIndex(openIndex === index ? -1 : index);
//   };

//   return (
//     <section
//       id="pricing"
//       className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
//     >
//       <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center gap-[48px]">
//         {/* Header Section */}
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 {t({
//                   en: "One yearly price.",
//                   nl: "Eén vaste prijs per jaar.",
//                 })}{" "}
//                 <span className="text-grad-brand">
//                   {t({ en: "No surprises.", nl: "Geen verrassingen." })}
//                 </span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 {t({
//                   en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
//                   nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
//                 })}
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         {/* Pricing Content */}
//         <div className="w-full max-w-[900px]">
//           {/* Desktop Grid */}
//           <div className="hidden lg:grid grid-cols-3 gap-5 lg:gap-[16px]">
//             {plans.map((p, i) => (
//               <PlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 delay={i * 0.07}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>

//           {/* Mobile Accordion */}
//           <div className="lg:hidden flex flex-col gap-4">
//             {plans.map((p, i) => (
//               <AccordionPlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 isOpen={openIndex === i}
//                 onToggle={() => togglePlan(i)}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// ===============================
// ===============================
// import { ChevronDown } from "lucide-react";
// import { useState } from "react";
// import Reveal from "../Reveal";
// import Parallax from "../Parallax";
// import { useLanguage } from "../../i18n/LanguageProvider";

// type Plan = {
//   eyebrow: string;
//   eyebrowColor: string;
//   desc: string;
//   price: string;
//   priceColor: string;
//   strike?: string;
//   strikeColor?: string;
//   period: string;
//   periodColor: string;
//   divider: string;
//   checkBg: string;
//   checkColor: string;
//   textColor: string;
//   features: string[];
//   button: string;
//   buttonVariant: "outline-violet" | "filled-white";
//   cardBg: string;
//   cardBorder: string;
//   recommended?: boolean;
// };

// const getPlans = (t: any): Plan[] => [
//   {
//     eyebrow: "Basic",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Get online fast with a professional one-page website.",
//       nl: "Snel online met een professionele one-page website.",
//     }),
//     price: "€199",
//     priceColor: "#263040",
//     strike: "€349",
//     strikeColor: "#6b7280",
//     period: "per year",
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({
//         en: "1-page professional website",
//         nl: "Professionele one-page website",
//       }),
//       t({
//         en: "WhatsApp enquiry connect",
//         nl: "WhatsApp-koppeling voor aanvragen",
//       }),
//       "Secure EU hosting + SSL",
//       t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
//       t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
//     ],
//     button: t({ en: "Get started", nl: "Aan de slag" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
//   {
//     eyebrow: "Pro",
//     eyebrowColor: "var(--color-kournikova)",
//     desc: t({
//       en: "Everything you need to capture and manage enquiries.",
//       nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren.",
//     }),
//     price: "€349",
//     priceColor: "#ffffff",
//     strike: "€649",
//     strikeColor: "rgba(255,255,255,0.35)",
//     period: "per year",
//     periodColor: "#d1d5db",
//     divider: "rgba(255,255,255,0.1)",
//     checkBg: "rgba(255,229,102,0.2)",
//     checkColor: "var(--color-amber-200)",
//     textColor: "#d1d5db",
//     features: [
//       "Everything in Basic +",
//       t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
//       t({
//         en: "Booking & appointment system",
//         nl: "Boekings- en afsprakensysteem",
//       }),
//       t({
//         en: "Growth Rocket Hub dashboard",
//         nl: "Growth Rocket Hub-dashboard",
//       }),
//       t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
//       "Free .com domain (1st year)",
//     ],
//     button: t({ en: "Start with Pro →", nl: "Start met Pro →" }),
//     buttonVariant: "filled-white",
//     cardBg: "#160e30",
//     cardBorder: "#160e30",
//     recommended: true,
//   },
//   {
//     eyebrow: "Custom",
//     eyebrowColor: "var(--color-violet-42)",
//     desc: t({
//       en: "Bespoke design and advanced features, built around you.",
//       nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf.",
//     }),
//     price: t({ en: "Bespoke", nl: "Maatwerk" }),
//     priceColor: "#263040",
//     period: t({ en: "based on scope", nl: "op basis van de scope" }),
//     periodColor: "var(--color-dolphin)",
//     divider: "var(--color-slate-200)",
//     checkBg: "#efe7fb",
//     checkColor: "var(--color-violet-42)",
//     textColor: "var(--color-dolphin)",
//     features: [
//       t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
//       t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
//       t({ en: "Flexible structure", nl: "Flexibele structuur" }),
//       t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
//     ],
//     button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
//     buttonVariant: "outline-violet",
//     cardBg: "#ffffff",
//     cardBorder: "var(--color-slate-200)",
//   },
// ];

// function Check({ bg, color }: { bg: string; color: string }) {
//   return (
//     <span
//       className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
//       style={{ background: bg }}
//     >
//       <span
//         className="font-sans font-bold text-[9px] leading-[12.6px]"
//         style={{ color }}
//       >
//         ✓
//       </span>
//     </span>
//   );
// }

// // Desktop Plan Card
// function PlanCard({
//   p,
//   delay,
//   onStartClick,
// }: {
//   p: Plan;
//   delay: number;
//   onStartClick?: () => void;
// }) {
//   return (
//     <Reveal
//       delay={delay}
//       className={
//         "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
//         (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
//       }
//     >
//       <div
//         className="absolute inset-0 rounded-[18px] pointer-events-none"
//         aria-hidden
//         style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
//       />

//       {p.recommended && (
//         <span
//           aria-hidden
//           className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
//         >
//           Recommended
//         </span>
//       )}

//       <div className="relative flex flex-col">
//         <span
//           className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
//           style={{ color: p.eyebrowColor }}
//         >
//           {p.eyebrow}
//         </span>

//         <p
//           className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
//           style={{ color: p.textColor }}
//         >
//           {p.desc}
//         </p>

//         <div className="pb-[2px] flex items-end gap-[6px]">
//           <span
//             className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
//             style={{ color: p.priceColor }}
//           >
//             {p.price}
//           </span>
//           {p.strike && (
//             <span
//               className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
//               style={{ color: p.strikeColor }}
//             >
//               <span className="relative inline-block">
//                 <span>{p.strike}</span>
//                 <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
//               </span>
//             </span>
//           )}
//         </div>

//         <span
//           className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
//           style={{ color: p.periodColor }}
//         >
//           {p.period}
//         </span>

//         <div
//           className="h-px w-full mb-[20px]"
//           style={{ background: p.divider }}
//         />

//         <ul className="pb-[26px] flex flex-col gap-[11px]">
//           {p.features.map((f, i) => (
//             <li key={i} className="flex items-start gap-[9px]">
//               <Check bg={p.checkBg} color={p.checkColor} />
//               <span
//                 className="font-poppins text-[13px] leading-[20.8px]"
//                 style={{ color: p.textColor }}
//               >
//                 {f}
//               </span>
//             </li>
//           ))}
//         </ul>

//         <button
//           className={
//             p.buttonVariant === "filled-white"
//               ? "w-full rounded-[10px] bg-white px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:brightness-95 transition-all hover:-translate-y-[1px]"
//               : "w-full rounded-[10px] bg-white border border-[var(--color-violet-42)] px-[14px] py-[14px] font-sans font-semibold text-[14px] leading-none text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)] transition-all hover:-translate-y-[1px]"
//           }
//           onClick={onStartClick}
//           type="button"
//         >
//           {p.button}
//         </button>
//       </div>
//     </Reveal>
//   );
// }

// // Mobile Accordion Card - Clean & Modern
// function AccordionPlanCard({
//   p,
//   isOpen,
//   onToggle,
//   onStartClick,
// }: {
//   p: Plan;
//   isOpen: boolean;
//   onToggle: () => void;
//   onStartClick?: () => void;
// }) {
//   return (
//     <div className="w-full">
//       <div
//         className={`rounded-[18px] overflow-hidden border transition-all duration-300 ${
//           isOpen
//             ? "border-violet-500 shadow-xl"
//             : "border-slate-200 hover:border-slate-300"
//         }`}
//         style={{ background: p.cardBg }}
//       >
//         {/* Header */}
//         <button
//           onClick={onToggle}
//           className="w-full px-6 py-5 flex items-center justify-between text-left"
//           aria-expanded={isOpen}
//         >
//           <div className="flex-1 pr-4">
//             <div className="flex items-center gap-3 mb-3">
//               <span
//                 className="font-poppins font-semibold uppercase text-[13px] tracking-[2px]"
//                 style={{ color: p.eyebrowColor }}
//               >
//                 {p.eyebrow}
//               </span>
//               {p.recommended && (
//                 <span className="rounded-full bg-[var(--color-amber-200)] text-[var(--color-violet-21)] text-[10px] font-bold px-3 py-0.5 tracking-wider">
//                   RECOMMENDED
//                 </span>
//               )}
//             </div>

//             {/* Description always visible */}
//             <p
//               className="font-poppins text-[13px] leading-[20px] line-clamp-2"
//               style={{ color: p.textColor }}
//             >
//               {p.desc}
//             </p>
//           </div>

//           {/* Price + "per year" badge */}
//           <div className="flex flex-col items-end gap-1 shrink-0">
//             <span
//               className="font-poppins font-bold text-[28px] leading-none tracking-[-0.6px]"
//               style={{ color: p.priceColor }}
//             >
//               {p.price}
//             </span>
//             {p.strike && (
//               <span
//                 className="text-xs line-through"
//                 style={{ color: p.strikeColor }}
//               >
//                 {p.strike}
//               </span>
//             )}

//             {/* "per year" badge */}
//             <span
//               className="text-[10px] font-medium px-2.5 py-0.5 rounded-full tracking-wider"
//               style={{
//                 background:
//                   p.priceColor === "#ffffff"
//                     ? "rgba(255,255,255,0.15)"
//                     : "var(--color-slate-100)",
//                 color: p.priceColor === "#ffffff" ? "#d1d5db" : p.periodColor,
//               }}
//             >
//               {p.period}
//             </span>
//           </div>

//           <ChevronDown
//             className={`w-5 h-5 ml-4 transition-transform duration-300 shrink-0 ${
//               isOpen ? "rotate-180" : ""
//             }`}
//             style={{
//               color:
//                 p.priceColor === "#ffffff"
//                   ? "#d1d5db"
//                   : "var(--color-violet-42)",
//             }}
//           />
//         </button>

//         {/* Expanded Content */}
//         <div
//           className={`overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div
//             className="px-6 pb-8 pt-2 border-t"
//             style={{ borderColor: p.divider }}
//           >
//             {/* Features */}
//             <ul className="space-y-[11px] mb-8 mt-3">
//               {p.features.map((f, i) => (
//                 <li key={i} className="flex items-start gap-[9px]">
//                   <Check bg={p.checkBg} color={p.checkColor} />
//                   <span
//                     className="font-poppins text-[13px] leading-[20.8px]"
//                     style={{ color: p.textColor }}
//                   >
//                     {f}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             {/* Button */}
//             <button
//               onClick={onStartClick}
//               className={`w-full rounded-[10px] py-[15px] font-sans font-semibold text-[14px] transition-all active:scale-[0.98] ${
//                 p.buttonVariant === "filled-white"
//                   ? "bg-white text-[var(--color-violet-42)] hover:brightness-95"
//                   : "bg-white border border-[var(--color-violet-42)] text-[var(--color-violet-42)] hover:bg-[var(--color-violet-98)]"
//               }`}
//               type="button"
//             >
//               {p.button}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Main Component
// export default function Pricing({
//   onStartClick,
// }: {
//   onStartClick?: () => void;
// }) {
//   const { t } = useLanguage();
//   const plans = getPlans(t);

//   const [openIndex, setOpenIndex] = useState<number>(1); // Pro open by default

//   const togglePlan = (index: number) => {
//     setOpenIndex(openIndex === index ? -1 : index);
//   };

//   return (
//     <section
//       id="pricing"
//       className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
//     >
//       <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center gap-[48px]">
//         {/* Header */}
//         <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
//           <Reveal>
//             <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
//               {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
//             </span>
//           </Reveal>

//           <Reveal delay={0.05}>
//             <Parallax offset={20}>
//               <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
//                 {t({
//                   en: "One yearly price.",
//                   nl: "Eén vaste prijs per jaar.",
//                 })}{" "}
//                 <span className="text-grad-brand">
//                   {t({ en: "No surprises.", nl: "Geen verrassingen." })}
//                 </span>
//               </h2>
//             </Parallax>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <Parallax offset={15}>
//               <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
//                 {t({
//                   en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
//                   nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
//                 })}
//               </p>
//             </Parallax>
//           </Reveal>
//         </div>

//         {/* Pricing Content */}
//         <div className="w-full max-w-[900px]">
//           {/* Desktop Grid */}
//           <div className="hidden lg:grid grid-cols-3 gap-5 lg:gap-[16px]">
//             {plans.map((p, i) => (
//               <PlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 delay={i * 0.07}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>

//           {/* Mobile Accordion */}
//           <div className="lg:hidden flex flex-col gap-4">
//             {plans.map((p, i) => (
//               <AccordionPlanCard
//                 key={p.eyebrow}
//                 p={p}
//                 isOpen={openIndex === i}
//                 onToggle={() => togglePlan(i)}
//                 onStartClick={onStartClick}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// ============================
// ============================
// ============================
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Reveal from "../Reveal";
import Parallax from "../Parallax";
import Button from "../ui/Button";
import { useLanguage } from "../../i18n/LanguageProvider";

type Plan = {
  eyebrow: string;
  eyebrowColor: string;
  desc: string;
  price: string;
  priceColor: string;
  strike?: string;
  strikeColor?: string;
  period: string;
  periodColor: string;
  divider: string;
  checkBg: string;
  checkColor: string;
  textColor: string;
  features: string[];
  button: string;
  buttonVariant: "outline-violet" | "filled-white";
  cardBg: string;
  cardBorder: string;
  recommended?: boolean;
};

const getPlans = (t: any): Plan[] => [
  {
    eyebrow: "Basic",
    eyebrowColor: "var(--color-violet-42)",
    desc: t({
      en: "Get online fast with a professional one-page website.",
      nl: "Snel online met een professionele one-page website.",
    }),
    price: "€199",
    priceColor: "#263040",
    strike: "€349",
    strikeColor: "#6b7280",
    period: t({ en: "per year", nl: "per jaar" }),
    periodColor: "var(--color-dolphin)",
    divider: "var(--color-slate-200)",
    checkBg: "#efe7fb",
    checkColor: "var(--color-violet-42)",
    textColor: "var(--color-dolphin)",
    features: [
      t({
        en: "1-page professional website",
        nl: "Professionele one-page website",
      }),
      t({
        en: "WhatsApp enquiry connect",
        nl: "WhatsApp-koppeling voor aanvragen",
      }),
      t({ en: "Secure EU hosting + SSL", nl: "Veilige EU-hosting + SSL" }),
      t({ en: "GDPR-compliant setup", nl: "AVG-proof installatie" }),
      t({ en: "Monthly maintenance", nl: "Maandelijks onderhoud" }),
    ],
    button: t({ en: "Get started", nl: "Aan de slag" }),
    buttonVariant: "outline-violet",
    cardBg: "#ffffff",
    cardBorder: "var(--color-slate-200)",
  },
  {
    eyebrow: "Pro",
    eyebrowColor: "var(--color-kournikova)",
    desc: t({
      en: "Everything you need to capture and manage enquiries.",
      nl: "Alles wat je nodig hebt om aanvragen te ontvangen en te beheren.",
    }),
    price: "€349",
    priceColor: "#ffffff",
    strike: "€649",
    strikeColor: "rgba(255,255,255,0.35)",
    period: t({ en: "per year", nl: "per jaar" }),
    periodColor: "#d1d5db",
    divider: "rgba(255,255,255,0.1)",
    checkBg: "rgba(255,229,102,0.2)",
    checkColor: "var(--color-amber-200)",
    textColor: "#d1d5db",
    features: [
      t({ en: "Everything in Basic +", nl: "Alles uit Basic +" }),
      t({ en: "Up to 8-page website", nl: "Tot 8 pagina’s website" }),
      t({
        en: "Booking & appointment system",
        nl: "Boekings- en afsprakensysteem",
      }),
      t({
        en: "Growth Rocket Hub dashboard",
        nl: "Growth Rocket Hub-dashboard",
      }),
      t({ en: "30-sec intro video", nl: "Introvideo van 30 seconden" }),
      t({
        en: "Free .com domain (1st year)",
        nl: "Gratis .com-domein (eerste jaar)",
      }),
    ],
    button: t({ en: "Start with Pro", nl: "Start met Pro" }),
    buttonVariant: "filled-white",
    cardBg: "#160e30",
    cardBorder: "#160e30",
    recommended: true,
  },
  {
    eyebrow: "Custom",
    eyebrowColor: "var(--color-violet-42)",
    desc: t({
      en: "Bespoke design and advanced features, built around you.",
      nl: "Maatwerk design en geavanceerde functies, afgestemd op jouw bedrijf.",
    }),
    price: t({ en: "Bespoke", nl: "Maatwerk" }),
    priceColor: "#263040",
    period: t({ en: "based on scope", nl: "op basis van de scope" }),
    periodColor: "var(--color-dolphin)",
    divider: "var(--color-slate-200)",
    checkBg: "#efe7fb",
    checkColor: "var(--color-violet-42)",
    textColor: "var(--color-dolphin)",
    features: [
      t({ en: "Everything in Pro", nl: "Alles uit Pro" }),
      t({ en: "Fully custom design", nl: "Volledig maatwerk design" }),
      t({ en: "Flexible structure", nl: "Flexibele structuur" }),
      t({ en: "Dedicated project lead", nl: "Vaste projectverantwoordelijke" }),
    ],
    button: t({ en: "Get a quote", nl: "Offerte aanvragen" }),
    buttonVariant: "outline-violet",
    cardBg: "#ffffff",
    cardBorder: "var(--color-slate-200)",
  },
];

function Check({ bg, color }: { bg: string; color: string }) {
  return (
    <span
      className="inline-flex items-center justify-center size-[17px] rounded-[8.5px] shrink-0"
      style={{ background: bg }}
    >
      <span
        className="font-sans font-bold text-[9px] leading-[12.6px]"
        style={{ color }}
      >
        ✓
      </span>
    </span>
  );
}

// Desktop Plan Card (unchanged)
function PlanCard({
  p,
  delay,
  onStartClick,
}: {
  p: Plan;
  delay: number;
  onStartClick?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <Reveal
      delay={delay}
      className={
        "relative flex flex-col px-[27px] h-fit py-[31px] rounded-[18px] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(91,33,182,0.3)]" +
        (p.recommended ? " shadow-[0_24px_60px_-20px_rgba(22,14,48,0.4)]" : "")
      }
    >
      <div
        className="absolute inset-0 rounded-[18px] pointer-events-none"
        aria-hidden
        style={{ background: p.cardBg, border: `1px solid ${p.cardBorder}` }}
      />

      {p.recommended && (
        <span
          aria-hidden
          className="absolute left-[26px] -top-[13px] rounded-[100px] px-[14px] py-[4px] font-sans font-bold text-[10px] leading-[15px] tracking-[0.3px] bg-[var(--color-amber-200)] text-[var(--color-violet-21)]"
        >
          {t({ en: "Recommended", nl: "Aanbevolen" })}
        </span>
      )}

      <div className="relative flex flex-col">
        <span
          className="pb-[12px] font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px]"
          style={{ color: p.eyebrowColor }}
        >
          {p.eyebrow}
        </span>

        <p
          className="min-h-[56px] pb-[2px] font-poppins text-[13px] leading-[20.8px]"
          style={{ color: p.textColor }}
        >
          {p.desc}
        </p>

        <div className="pb-[2px] flex items-end gap-[6px]">
          <span
            className="font-poppins font-bold text-[46px] leading-[46px] tracking-[-1px]"
            style={{ color: p.priceColor }}
          >
            {p.price}
          </span>
          {p.strike && (
            <span
              className="pb-[6px] font-bricolage font-semibold text-[16px] leading-[16px]"
              style={{ color: p.strikeColor }}
            >
              <span className="relative inline-block">
                <span>{p.strike}</span>
                <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
              </span>
            </span>
          )}
        </div>

        <span
          className="pb-[22px] font-poppins text-[12px] leading-[20.8px]"
          style={{ color: p.periodColor }}
        >
          {p.period}
        </span>

        <div
          className="h-px w-full mb-[20px]"
          style={{ background: p.divider }}
        />

        <ul className="pb-[26px] flex flex-col gap-[11px]">
          {p.features.map((f, i) => (
            <li key={i} className="flex items-start gap-[9px]">
              <Check bg={p.checkBg} color={p.checkColor} />
              <span
                className="font-poppins text-[13px] leading-[20.8px]"
                style={{ color: p.textColor }}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>

        <Button
          variant="secondary"
          arrow="right"
          fullWidth
          onClick={onStartClick}
          className={
            p.buttonVariant === "filled-white"
              ? "!bg-white !border-white !text-[var(--color-violet-42)] hover:!bg-[var(--color-violet-98)]"
              : "!bg-white !border-[var(--color-violet-42)] !text-[var(--color-violet-42)] hover:!bg-[var(--color-violet-98)]"
          }
        >
          {p.button}
        </Button>
      </div>
    </Reveal>
  );
}

// Mobile Accordion Card - With "Per Year" Badge on Top Right
function AccordionPlanCard({
  p,
  isOpen,
  onToggle,
  onStartClick,
}: {
  p: Plan;
  isOpen: boolean;
  onToggle: () => void;
  onStartClick?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="w-full relative">
      <div
        className={`rounded-[18px] overflow-hidden border transition-all duration-300 ${
          isOpen
            ? "border-violet-500 shadow-xl"
            : "border-slate-200 hover:border-slate-300"
        }`}
        style={{ background: p.cardBg }}
      >
        {/* "Per Year" Badge - Top Right Corner */}
        {/* <div
          className="absolute border-2 top-[-6px] right-0 z-10 px-3 py-1 text-[10px] font-medium tracking-wider rounded-full"
          style={{
            background:
              p.priceColor === "#ffffff" ? "rgba(255,255,255,0.15)" : "#f1f5f9",
            color: p.priceColor === "#ffffff" ? "#d1d5db" : p.periodColor,
            border:
              p.priceColor === "#ffffff"
                ? "1px solid rgba(255,255,255,0.2)"
                : "none",
          }}
        >
          {p.period}
        </div> */}

        {/* Header */}
        <button
          onClick={onToggle}
          className="w-full px-6 pt-5 pb-4 flex items-start justify-between text-left"
          aria-expanded={isOpen}
        >
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-poppins font-semibold uppercase text-[13px] tracking-[2px]"
                style={{ color: p.eyebrowColor }}
              >
                {p.eyebrow}
              </span>
              {p.recommended && (
                <span className="rounded-full bg-[var(--color-amber-200)] text-[var(--color-violet-21)] text-[10px] font-bold px-3 py-0.5 tracking-wider uppercase">
                  {t({ en: "Recommended", nl: "Aanbevolen" })}
                </span>
              )}
            </div>

            {/* Description - Always visible */}
            <p
              className="font-poppins text-[13px] leading-[20px] line-clamp-2 pr-8"
              style={{ color: p.textColor }}
            >
              {p.desc}
            </p>
          </div>

          {/* Price */}
          <div className="flex flex-col items-end shrink-0 pt-1">
            <span
              className="font-poppins font-bold text-[28px] leading-none tracking-[-0.6px]"
              style={{ color: p.priceColor }}
            >
              {p.price}
            </span>
            {p.strike && (
              <span
                className="text-xs line-through mt-1"
                style={{ color: p.strikeColor }}
              >
                {p.strike}
              </span>
            )}
          </div>

          <ChevronDown
            className={`w-5 h-5 ml-4 mt-1 transition-transform duration-300 shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
            style={{
              color:
                p.priceColor === "#ffffff"
                  ? "#d1d5db"
                  : "var(--color-violet-42)",
            }}
          />
        </button>

        {/* Expanded Content */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className="px-6 pb-8 pt-4 border-t"
            style={{ borderColor: p.divider }}
          >
            {/* Features */}
            <ul className="space-y-[11px] mb-8">
              {p.features.map((f, i) => (
                <li key={i} className="flex items-start gap-[9px]">
                  <Check bg={p.checkBg} color={p.checkColor} />
                  <span
                    className="font-poppins text-[13px] leading-[20.8px]"
                    style={{ color: p.textColor }}
                  >
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <Button
              variant="secondary"
              arrow="right"
              fullWidth
              onClick={onStartClick}
              className={
                p.buttonVariant === "filled-white"
                  ? "!bg-white !border-white !text-[var(--color-violet-42)] hover:!bg-[var(--color-violet-98)]"
                  : "!bg-white !border-[var(--color-violet-42)] !text-[var(--color-violet-42)] hover:!bg-[var(--color-violet-98)]"
              }
            >
              {p.button}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Component
export default function Pricing({
  onStartClick,
}: {
  onStartClick?: () => void;
}) {
  const { t } = useLanguage();
  const plans = getPlans(t);

  const [openIndex, setOpenIndex] = useState<number>(1); // Pro open by default

  const togglePlan = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="pricing"
      className="relative bg-[#faf7ff] lg:py-[100px] py-[60px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 flex flex-col items-center gap-[48px]">
        {/* Header */}
        <div className="flex flex-col gap-[18px] items-center max-w-[912px] w-full">
          <Reveal>
            <span className="font-poppins font-semibold uppercase text-[13px] leading-[19.5px] tracking-[2px] text-[var(--color-violet-42)]">
              {t({ en: "Transparent Pricing", nl: "Transparante prijzen" })}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <Parallax offset={20}>
              <h2 className="text-center font-poppins font-bold text-[clamp(32px,5vw,44px)] leading-[1.09] tracking-[-1px] text-[var(--color-haiti)]">
                {t({
                  en: "One yearly price.",
                  nl: "Eén vaste prijs per jaar.",
                })}{" "}
                <span className="text-grad-brand">
                  {t({ en: "No surprises.", nl: "Geen verrassingen." })}
                </span>
              </h2>
            </Parallax>
          </Reveal>

          <Reveal delay={0.1}>
            <Parallax offset={15}>
              <p className="text-center font-poppins text-[16px] leading-[1.4] tracking-[0.16px] text-[var(--color-dolphin)]">
                {t({
                  en: "No setup fees. No monthly bills. No hidden charges. One fixed amount per year.",
                  nl: "Geen opstartkosten, geen maandelijkse kosten en geen verborgen tarieven.",
                })}
              </p>
            </Parallax>
          </Reveal>
        </div>

        {/* Pricing Content */}
        <div className="w-full max-w-[900px]">
          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-5 lg:gap-[16px]">
            {plans.map((p, i) => (
              <PlanCard
                key={p.eyebrow}
                p={p}
                delay={i * 0.07}
                onStartClick={onStartClick}
              />
            ))}
          </div>

          {/* Mobile Accordion */}
          <div className="lg:hidden flex flex-col gap-4">
            {plans.map((p, i) => (
              <AccordionPlanCard
                key={p.eyebrow}
                p={p}
                isOpen={openIndex === i}
                onToggle={() => togglePlan(i)}
                onStartClick={onStartClick}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
