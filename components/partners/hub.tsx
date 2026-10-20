"use client";
import Reveal from "@/app/components/Reveal";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import {
  hubFeatures,
  hubMetrics,
  hubEnquiries,
} from "@/app/partner-network/data";
import { FOLD, H2, LEAD } from "./theme";

const metricColors = [
  "bg-[var(--color-violet-98)]",
  "bg-amber-50",
  "bg-slate-50",
  "bg-orange-50",
];
const sparkColors = [
  "var(--color-violet-75)",
  "var(--color-amber-300)",
  "var(--color-slate-300)",
  "var(--color-amber-500)",
];
const sparkHeights = [10, 14, 8, 16, 12, 18, 14];

function HubMockup() {
  const { t } = useLanguage();
  return (
    <div className="bg-white text-[#0a0516] rounded-[13px] shadow-[0_30px_70px_rgba(10,5,22,0.35)] p-6">
      {/* Topbar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2.5">
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--color-violet-42), var(--color-violet-58))",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </span>
          <span className="font-bricolage font-semibold text-[14px] text-[var(--color-haiti)]">
            Hub · Bridge Café
          </span>
        </div>
        <div className="flex gap-1.5">
          {["bg-red-300", "bg-yellow-300", "bg-green-300"].map((c, i) => (
            <span key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[140px_1fr] gap-6">
        {/* Sidebar */}
        <nav className="flex flex-col gap-1">
          {[
            { label: { en: "Overview", nl: "Overzicht" }, active: true },
            { label: { en: "Enquiries", nl: "Aanvragen" }, active: false },
            { label: { en: "Bookings", nl: "Afspraken" }, active: false },
            { label: { en: "Customers", nl: "Klanten" }, active: false },
            { label: { en: "Analytics", nl: "Analyses" }, active: false },
            { label: { en: "Settings", nl: "Instellingen" }, active: false },
          ].map((item) => (
            <div
              key={item.label.en}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[13px] ${item.active ? "bg-[var(--color-violet-98)] text-[var(--color-violet-42)] font-semibold" : "text-[var(--color-dolphin)]"}`}
            >
              {t(item.label)}
            </div>
          ))}
        </nav>

        {/* Main */}
        <div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {hubMetrics.map((m, i) => (
              <div
                key={m.label.en}
                className={`p-4 border border-transparent rounded-xl ${metricColors[i]}`}
              >
                <div className="text-[12px] text-[var(--color-dolphin)]">
                  {t(m.label)}
                </div>
                <div className="font-bricolage text-[28px] font-bold text-[var(--color-haiti)] my-1">
                  {m.value}
                </div>
                <div className="text-[11px] font-semibold text-[var(--color-green-600)]">
                  {m.delta}
                </div>
                <div className="flex gap-0.5 items-end h-4 mt-1.5">
                  {sparkHeights.map((h, j) => (
                    <span
                      key={j}
                      className="w-1.5 rounded-sm"
                      style={{ height: h, background: sparkColors[i] }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="border border-slate-200 rounded-xl p-3.5">
            <div className="flex justify-between items-center mb-3">
              <div className="text-[13px] font-semibold text-[var(--color-haiti)]">
                {t({ en: "Today’s enquiries", nl: "Aanvragen vandaag" })}
              </div>
              <div className="text-[11px] text-[var(--color-dolphin)]">
                {t({ en: "3 unread", nl: "3 ongelezen" })}
              </div>
            </div>
            {hubEnquiries.map((e, i) => (
              <div
                key={e.name}
                className={`flex items-center gap-2.5 py-2.5 ${i < hubEnquiries.length - 1 ? "border-b border-slate-100" : ""}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${e.isNew ? "bg-[var(--color-violet-42)]" : "bg-transparent"}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--color-haiti)]">
                    {e.name}
                  </div>
                  <div className="text-[12px] text-[var(--color-dolphin)] truncate">
                    {t(e.topic)}
                  </div>
                </div>
                <div className="text-[11px] text-[var(--color-slate-500)]">
                  {e.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hub() {
  const { t } = useLanguage();
  return (
    <section
      id="hub"
      className={`relative overflow-hidden bg-[#5b2dce] text-white ${FOLD}`}
    >
      <div className="fix">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 items-center">
          <Reveal>
            <div>
              <h2 className={`${H2} text-white`}>
                {t({
                  en: "More than just a website.",
                  nl: "Meer dan alleen een website.",
                })}
              </h2>
              <p className={`${LEAD} m-0 mt-4 text-white/[0.88]`}>
                {t({
                  en: "The Growth Rocket Hub is a simple business dashboard — a cleaner workflow instead of managing everything manually.",
                  nl: "De Growth Rocket Hub is een eenvoudig bedrijfsdashboard — een overzichtelijkere werkwijze in plaats van alles handmatig bij te houden.",
                })}
              </p>
              <ul className="m-0 mt-7 flex list-none flex-col p-0">
                {hubFeatures.map(([title, sub]) => (
                  <li
                    key={title.en}
                    className="flex gap-[15px] border-t border-[#ffffff29] py-[14px]"
                  >
                    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[13px] bg-white/[0.12] text-[#e4fa65]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <div>
                      <div className="font-bricolage text-[19px] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                        {t(title)}
                      </div>
                      <div className="mt-[2px] font-sans text-[14px] leading-[1.6] text-white/[0.75]">
                        {t(sub)}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="lg:block hidden" delay={0.1}>
            <HubMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
