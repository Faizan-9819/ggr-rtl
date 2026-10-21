"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import ButtonF from "../../ui/ButtonF";
import { RevealGroup, RevealItem } from "../../../features/FeatureReveal";
import { useLanguage } from "../../../i18n/LanguageProvider";
import type { Locale } from "../../../i18n/config";

/* Copy from Growth-Rocket-Homepage(-NL)-Standalone.html. */
const HERO_COPY: Record<
  Locale,
  {
    lead: string;
    phrases: string[];
    phrasesLabel: string;
    tail: string;
    start: string;
    link: string;
    audience: string;
    price: string;
    fee: string;
    launch: string;
    footnote: string;
    imageAlt: string;
  }
> = {
  en: {
    lead: "Not just a website.",
    phrases: [
      "An appointment system",
      "A quote desk",
      "An invoice book",
      "A front desk",
      "A complete system",
    ],
    phrasesLabel:
      "An appointment system, a quote desk, an invoice book, a front desk and a complete system",
    tail: "for your business.",
    start: "Get Growth Rocket",
    link: "See what’s included",
    audience: "Built for small businesses",
    price: "€69 per month or €690 per year Plus €290 one-time onboarding fee.",
    fee: "",
    launch: "Online within 7 working days*",
    footnote:
      "* The timeframe starts once we receive all required information and materials and depends on timely approvals.",
    imageAlt: "Electrician using his phone beside a work van",
  },
  nl: {
    lead: "Meer dan een website.",
    phrases: [
      "Een afsprakensysteem",
      "Een offerteloket",
      "Een factuurboek",
      "Een receptie",
      "Een compleet systeem",
    ],
    phrasesLabel:
      "Een afsprakensysteem, een offerteloket, een factuurboek, een receptie en een compleet systeem",
    tail: "voor jouw bedrijf.",
    start: "Start met Growth Rocket",
    link: "Bekijk wat je krijgt",
    audience: "Voor kleine bedrijven",
    price: "€69 per maand of €690 per jaar Plus €290 eenmalige opstartkosten.",
    fee: "",
    launch: "Binnen 7 werkdagen online*",
    footnote:
      "* De termijn begint zodra we alle benodigde informatie en materialen hebben ontvangen en is afhankelijk van tijdige goedkeuring.",
    imageAlt: "Elektricien met zijn telefoon naast een bedrijfswagen",
  },
};

const PHRASE_HOLD_MS = 2400;
const PHRASE_FADE_MS = 250;

/* Out and back-in keyframes of the source's `.is-changing` transition
   (opacity .24s ease, transform .24s ease, translateY(-12px)). */
const PHRASE_HIDDEN: Keyframe = { opacity: 0, transform: "translateY(-12px)" };
const PHRASE_SHOWN: Keyframe = { opacity: 1, transform: "translateY(0)" };
const PHRASE_TIMING: KeyframeAnimationOptions = {
  duration: 240,
  easing: "ease",
  fill: "forwards",
};

function HeroPhraseRotator({ phrases }: { phrases: string[] }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const phraseRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const h1 = box?.closest("h1");
    if (!box || !h1) return;
    const fit = () => {
      h1.style.fontSize = "";
      const base = parseFloat(getComputedStyle(h1).fontSize);
      const avail =
        box.clientWidth - parseFloat(getComputedStyle(box).paddingRight);
      const widest = Math.max(
        ...Array.from(
          box.querySelectorAll<HTMLElement>("[data-phrase-measure]"),
          (m) => m.offsetWidth,
        ),
      );
      if (widest > avail && avail > 0)
        h1.style.fontSize = `${Math.floor(base * (avail / widest) * 0.98)}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(h1.parentElement ?? h1);
    document.fonts?.ready.then(fit);
    return () => {
      observer.disconnect();
      h1.style.fontSize = "";
    };
  }, []);

  useEffect(() => {
    const el = phraseRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let current = 0;
    let timer: number;
    let animation: Animation | undefined;
    const advance = () => {
      animation = el.animate([PHRASE_SHOWN, PHRASE_HIDDEN], PHRASE_TIMING);
      timer = window.setTimeout(() => {
        current = (current + 1) % phrases.length;
        el.textContent = phrases[current];
        animation = el.animate([PHRASE_HIDDEN, PHRASE_SHOWN], PHRASE_TIMING);
        timer = window.setTimeout(advance, PHRASE_HOLD_MS);
      }, PHRASE_FADE_MS);
    };
    timer = window.setTimeout(advance, PHRASE_HOLD_MS);
    return () => {
      window.clearTimeout(timer);
      animation?.cancel();
    };
  }, [phrases]);

  return (
    <span
      ref={boxRef}
      aria-hidden
      className="relative my-[-0.15em] block overflow-x-visible overflow-y-clip py-[0.15em] whitespace-nowrap pr-[0.12em] italic text-[#e4fa65]"
    >
      <span ref={phraseRef} className="block">
        {phrases[0]}
      </span>
      {phrases.map((phrase) => (
        <span
          key={phrase}
          data-phrase-measure
          className="invisible absolute left-0 top-0 whitespace-nowrap"
        >
          {phrase}
        </span>
      ))}
    </span>
  );
}

export default function Hero2({ onStartClick }: { onStartClick?: () => void }) {
  const { locale } = useLanguage();
  const copy = HERO_COPY[locale];

  return (
    <section id="home" className="">
      <div className=" grid grid-cols-1 lg:grid-cols-[minmax(0,max(55%,720px))_minmax(0,1fr)] min-[1600px]:grid-cols-[minmax(0,max(58%,820px))_minmax(0,1fr)] gap-0 overflow-hidden rounded-[13px]">
        {/* Left: copy panel */}

        <div className="fix-left lg:pl-[max(clamp(32px,5vw,86px),calc((100vw-43px)/2-var(--content-width)/2))]! relative flex items-center overflow-hidden rounded-t-[13px] lg:rounded-l-[13px] lg:rounded-tr-none bg-[#0a0516] min-h-[480px] xs:min-h-[510px] lg:min-h-[650px] py-[70px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[120px] -top-[130px] h-[410px] w-[410px] rounded-full bg-[#5b2dce] opacity-[0.18] blur-[110px]"
          />

          <RevealGroup
            eager
            className="relative w-full max-w-[700px] lg:pr-[24px] [container-type:inline-size]"
          >
            <RevealItem>
              <h1
                aria-label={`${copy.lead} ${copy.phrasesLabel} ${copy.tail}`}
                className="m-0 font-bricolage text-[min(36px,9cqw)] xs:text-[62px] font-semibold leading-[1.05] tracking-[-0.06em] text-white"
              >
                <span aria-hidden className="block whitespace-nowrap">
                  {copy.lead}
                </span>
                <HeroPhraseRotator phrases={copy.phrases} />
                <span aria-hidden className="block whitespace-nowrap">
                  {copy.tail}
                </span>
              </h1>
            </RevealItem>

            <RevealItem className="mt-[30px] flex flex-wrap items-center gap-[18px]">
              <ButtonF
                variant="violet"
                size="sm"
                arrow="right"
                onClick={onStartClick}
                className="px-[20px]"
              >
                {copy.start}
              </ButtonF>

              {/* The package fold (Solution, `#oplossing`) — the source's
                  `#product`. */}
              <ButtonF
                href="#oplossing"
                native
                variant="link"
                arrow="right"
                className="gap-[8px] border-b border-white/55 font-sans text-[14px] font-semibold text-white"
              >
                {copy.link}
              </ButtonF>
            </RevealItem>

            {/* `p.system-hero-meta` from Growth-Rocket-Homepage-Standalone.html:
                three short points stacked one below another, each led by a
                lime ✳ bullet. */}
            <RevealItem
              as="div"
              className="mt-[22px] flex flex-col gap-[8px] max-[1599px]:text-[12px] font-sans text-[13px] leading-[1.5] text-[#c9c2d4]"
            >
              <div className="flex items-center gap-[10px]">
                <span
                  aria-hidden
                  className="text-[18px] leading-none text-[#e4fa65]"
                >
                  ✳
                </span>
                {copy.audience}
              </div>
              {/* The source's `.compact-price-summary`: the price, with the
                  one-time fee on its own line beneath it. */}
              <div className="flex items-start gap-[10px]">
                <span
                  aria-hidden
                  className="text-[18px] leading-[1.1] text-[#e4fa65]"
                >
                  ✳
                </span>
                <span>
                  {copy.price}
                  <br />
                  {copy.fee}
                </span>
              </div>
              <div className="flex items-center gap-[10px]">
                <span
                  aria-hidden
                  className="text-[18px] leading-none text-[#e4fa65]"
                >
                  ✳
                </span>
                {copy.launch}
              </div>
            </RevealItem>

            {/* `.home-system-hero .launch-condition`: margin 12px 0 0,
                max-width 620px, 12px/1.5, --gr-text-inverse-muted. */}
            <RevealItem
              as="p"
              className="mt-[12px] max-w-[620px] font-sans text-[12px] leading-[1.5] text-[#c9c2d4]"
            >
              {copy.footnote}
            </RevealItem>
          </RevealGroup>
        </div>

        {/* Right: photo panel */}
        <div className="relative overflow-hidden rounded-b-[13px] lg:rounded-r-[13px] lg:rounded-bl-none bg-[#e7e1f5] min-h-[480px] lg:min-h-[650px]">
          <Image
            src="/home2/hero-electrician.png"
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 901px) 50vw, 100vw"
            className="object-cover object-[38%_50%]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
