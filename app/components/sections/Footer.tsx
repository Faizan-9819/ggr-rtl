"use client";
import Link from "next/link";
import Reveal from "../Reveal";
import { useLanguage } from "../../i18n/LanguageProvider";
import { localizedHref } from "../../i18n/locale-href";
import type { Translation } from "../../i18n/config";
// import { Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

type Column = {
  heading: Translation;
  links: {
    label: Translation;
    href?: string;
    action?: "open-lead-form";
  }[];
};

const COLUMNS: Column[] = [
  {
    heading: { en: "Product", nl: "Product" },
    links: [
      { label: { en: "Website", nl: "Website" }, href: "/#product" },
      { label: { en: "Booking", nl: "Boekingen" }, href: "/#pricing" },
      {
        label: { en: "The Hub", nl: "Hub" },
        href: "https://hub.getgrowthrocket.com/",
      },
      { label: { en: "Pricing", nl: "Prijzen" }, href: "/#pricing" },
    ],
  },
  {
    heading: { en: "Company", nl: "Bedrijf" },
    links: [
      {
        label: { en: "About", nl: "Over ons" },
        href: "/#why-businesses-switch",
      },
      { label: { en: "Industries", nl: "Branches" }, href: "/#industries" },
      { label: { en: "Contact", nl: "Contact" }, action: "open-lead-form" },
    ],
  },
  {
    heading: { en: "Support", nl: "Support" },
    links: [
      { label: { en: "Help centre", nl: "Helpcentrum" }, href: "/#faq" },
      {
        label: {
          en: "sales@getgrowthrocket.com",
          nl: "sales@getgrowthrocket.com",
        },
        href: "mailto:sales@getgrowthrocket.com",
      },
      {
        label: {
          en: "support@getgrowthrocket.com",
          nl: "support@getgrowthrocket.com",
        },
        href: "mailto:support@getgrowthrocket.com",
      },
    ],
  },
];

function openLeadForm() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-lead-form"));
  }
}

export default function Footer() {
  const { t, locale } = useLanguage();
  return (
    <footer className="bg-[var(--color-haiti)]">
      <div className="fix pt-[56px] pb-[100px] lg:pb-[28px] flex flex-col gap-[28px]">
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-[32px] gap-y-[32px] border-b border-white/10 pb-[33px]">
          <Reveal className="col-span-2 lg:col-span-1 flex flex-col gap-[13px]">
            <Link
              href={localizedHref("/", locale)}
              aria-label="Growth Rocket"
              className="flex items-center"
            >
              <img
                src="/figma/icons/logos/logowhite.svg"
                alt="Growth Rocket"
                className="h-auto w-auto"
              />
            </Link>
            <p className="max-w-[280px] font-sans text-[13px] leading-[21.45px] text-white/55">
              {t({
                en: "A complete business system for small businesses — website, booking, and a simple Hub to manage it all.",
                nl: "Een compleet systeem voor kleine bedrijven — website laten maken, afspraken plannen en alles beheren vanuit één overzicht.",
              })}
            </p>
          </Reveal>

          {COLUMNS.map((col, i) => (
            <Reveal
              key={col.heading.en}
              delay={0.05 + i * 0.05}
              className="flex flex-col gap-[7px]"
            >
              <h5 className="font-sans font-semibold text-[13px] leading-[19.5px] text-white">
                {t(col.heading)}
              </h5>
              <ul className="flex flex-col gap-[7px] pt-[6px]">
                {col.links.map((l) => {
                  const linkClasses =
                    "font-sans text-[13px] leading-[19.5px] text-white/50 hover:text-white transition-colors text-left cursor-pointer";
                  if (l.action === "open-lead-form") {
                    return (
                      <li key={l.label.en}>
                        <button
                          type="button"
                          onClick={openLeadForm}
                          className={linkClasses}
                        >
                          {t(l.label)}
                        </button>
                      </li>
                    );
                  }
                  const rawHref = l.href ?? "#";
                  const isExternal = rawHref.startsWith("http");
                  const href = isExternal
                    ? rawHref
                    : localizedHref(rawHref, locale);
                  return (
                    <li key={l.label.en}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={linkClasses}
                      >
                        {t(l.label)}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {col.heading.en === "Support" && (
                <div className="flex items-center gap-[12px] pt-[14px]">
                  <Link
                    href="https://www.instagram.com/getgrowthrocket/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <FaInstagram size={18} />
                  </Link>

                  <Link
                    href="https://www.linkedin.com/company/getgrowthrocket/about/?viewAsMember=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <FaLinkedin size={18} />
                  </Link>

                  <Link
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <FaYoutube size={18} />
                  </Link>

                  <Link
                    href="https://x.com/getgrowthr56841"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <FaXTwitter size={18} />
                  </Link>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap gap-y-[8px] items-center justify-between text-white/55 font-sans text-[12px] leading-[18px]">
          <span>
            {t({
              en: "© 2026 Growth Rocket by",
              nl: "© 2026 Growth Rocket door",
            })}{" "}
            <a
              href="https://parashifttech.com/"
              target="_blank"
              className="underline"
              rel="noopener noreferrer"
            >
              Parashift Technologies
            </a>
          </span>
          <div className="flex items-center gap-[6px]">
            <a
              href={localizedHref("/privacy-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Privacy", nl: "Privacy" })}
            </a>
            <span>·</span>
            <a
              href={localizedHref("/imprint", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Imprint", nl: "Imprint" })}
            </a>
            <span>·</span>
            <a
              href={localizedHref("/cookie-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Cookies", nl: "Cookies" })}
            </a>
            {/* <a
              href={localizedHref("/privacy-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Terms", nl: "Voorwaarden" })}
            </a> */}
            {/* <span>·</span>
            <a href="#" className="hover:text-white transition-colors">
              {t({ en: "Disclaimer", nl: "Disclaimer" })}
            </a> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
