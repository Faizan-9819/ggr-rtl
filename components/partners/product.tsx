"use client";
import Reveal from "@/app/components/Reveal";
import { productCards } from "@/app/partner-network/data";
import {
  Globe,
  Inbox,
  Server,
  Headphones,
  LayoutDashboard,
  RefreshCw,
} from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import { FOLD, H2, LEAD } from "./theme";

const ICONS = [Globe, Inbox, Server, Headphones, LayoutDashboard, RefreshCw];

/* Lime fold with deep cards — home2's Solution surface. */
export default function Product() {
  const { t } = useLanguage();
  return (
    <section
      id="product"
      className={`relative overflow-hidden bg-[#e4fa65] text-[#0a0516] ${FOLD}`}
    >
      <div className="fix flex flex-col gap-[28px] lg:gap-[56px]">
        <div className="flex flex-col items-center">
          <Reveal>
            <h2 className={`${H2} text-center`}>
              {t({
                en: "A simple website & enquiry",
                nl: "Een eenvoudige website &",
              })}
              <br />
              {t({
                en: "system for small businesses.",
                nl: "aanvraagsysteem voor kleine bedrijven.",
              })}
            </h2>
          </Reveal>
          <Reveal>
            <p
              className={`${LEAD} m-0 mt-[22px] max-w-[640px] text-center text-[#3d3550]`}
            >
              {t({
                en: "Growth Rocket helps small businesses establish a professional online presence — while making it easier to capture, organise, and respond to enquiries from one place.",
                nl: "Growth Rocket helpt kleine bedrijven aan een professionele online aanwezigheid — en maakt het makkelijker om aanvragen vanaf één plek vast te leggen, te organiseren en te beantwoorden.",
              })}
            </p>
          </Reveal>
        </div>

        <Reveal className="grid grid-cols-1 gap-[14px] sm:grid-cols-3 duration-100">
          {productCards.map((card, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={card.num}
                className="group relative flex translate-y-0 flex-col gap-[7px] rounded-[13px] bg-[#0a0516] px-[24px] py-[28px] text-white transition-[translate,box-shadow] duration-380 ease-in-out hover:-translate-y-1 hover:shadow-[0_22px_46px_rgba(10,5,22,0.24)] hover:duration-300 hover:ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:hover:translate-y-0"
              >
                <div className="relative flex items-center gap-[10px] lg:flex-col lg:items-start">
                  <span className="grid size-[44px] shrink-0 place-items-center rounded-[13px] bg-[#ffffff0d] text-[#e4fa65]">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h3 className="sm:hidden m-0 font-bricolage text-[21px] font-semibold leading-[1.18] tracking-[-0.03em] lg:pt-[8.6px]">
                    {t(card.title)}
                  </h3>
                </div>
                <div className="relative pt-[8.6px]">
                  <h3 className="hidden sm:block m-0 font-bricolage text-[21px] font-semibold leading-[1.18] tracking-[-0.03em]">
                    {t(card.title)}
                  </h3>
                </div>
                <p className="relative m-0 font-sans text-[15px] leading-[1.6] text-[#c9c2d4]">
                  {t(card.body)}
                </p>
              </div>
            );
          })}
        </Reveal>

        <Reveal>
          <p className="m-0 flex items-center justify-center gap-[10px] text-center font-sans text-[15px] font-semibold lg:-mt-5">
            <span aria-hidden className="text-[23px] leading-none text-[#5b2dce]">
              ✳
            </span>
            {t({
              en: "All managed in one simple system.",
              nl: "Alles beheerd in één eenvoudig systeem.",
            })}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
