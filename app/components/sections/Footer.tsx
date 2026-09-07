"use client";
import Link from "next/link";
import Reveal from "../Reveal";
import { useLanguage } from "../../i18n/LanguageProvider";
import { localizedHref } from "../../i18n/locale-href";
import type { Translation } from "../../i18n/config";
import { Mail, Phone, MapPin } from "lucide-react";
// import { Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import {
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { RiTwitterXFill } from "react-icons/ri";
import { CONTACT_INFO, phoneHref } from "@/app/lib/contact";
import { OPEN_COOKIE_PREFERENCES_EVENT } from "../CookieConsent";

type Column = {
  heading: Translation;
  links: {
    label: Translation;
    href?: string;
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
      { label: { en: "FAQ", nl: "FAQ" }, href: "/#faq" },
    ],
  },
  {
    heading: { en: "Company", nl: "Bedrijf" },
    links: [
      {
        label: { en: "About", nl: "Over ons" },
        href: "/about",
      },
      { label: { en: "Industries", nl: "Branches" }, href: "/#industries" },
      {
        label: { en: "Partner Network", nl: "Partnernetwerk" },
        href: "/partner-network",
      },
      { label: { en: "Contact", nl: "Contact" }, href: "/contact" },
      { label: { en: "Blog", nl: "Blog" }, href: "/blog" },
    ],
  },
  {
    heading: { en: "Contact", nl: "Contact" },
    links: [],
  },
];

export default function Footer() {
  const { t, locale } = useLanguage();
  return (
    <footer className="bg-[var(--color-haiti)]">
      <div className="md:max-w-[1400px] md:mx-auto fix pt-[56px] pb-[100px] lg:pb-[28px] flex flex-col gap-[28px]">
        {/* <div className="grid grid-cols-[3fr_1fr_2fr_3fr] lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-[32px] gap-y-[32px] border-b border-white/10 pb-[33px]"> */}
        <div className="flex flex-wrap flex-col lg:grid  lg:grid-cols-[1fr_1fr_1fr_1fr] gap-x-[32px] gap-y-[32px] border-b border-white/10 pb-[33px]">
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
                nl: "Eén compleet systeem voor MKB-bedrijven — je website, je afspraken en alles overzichtelijk bij elkaar.",
              })}
            </p>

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
                href="https://www.youtube.com/@getgrowthrocket"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
              >
                <FaYoutube size={18} />
              </Link>

              <Link
                href="https://x.com/getgrowthrocket"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
              >
                <RiTwitterXFill size={18} />
              </Link>

              <Link
                href="https://wa.me/31857444176"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-white/50 hover:text-white transition-all duration-200 hover:scale-110"
              >
                <FaWhatsapp size={18} />
              </Link>
            </div>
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
                {col.links?.map((l) => {
                  const linkClasses =
                    "font-sans text-[13px] leading-[19.5px] text-white/50 hover:text-white transition-colors text-left cursor-pointer";
                  const rawHref = l.href ?? "#";
                  const isExternal = rawHref.startsWith("http");
                  const href = isExternal
                    ? rawHref
                    : localizedHref(rawHref, locale);
                  return (
                    <li key={l.label.en}>
                      <Link
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={linkClasses}
                      >
                        {t(l.label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {col.heading.en === "Contact" && (
                <ul className="flex flex-col gap-[7px] pt-[2px]">
                  <li>
                    <p
                      // href={`https://maps.google.com/?q=${encodeURIComponent(
                      //   [
                      //     CONTACT_INFO.company,
                      //     ...CONTACT_INFO.addressLines,
                      //   ].join(", "),
                      // )}`}
                      // target="_blank"
                      // rel="noopener noreferrer"
                      className="flex items-start gap-2 font-sans text-[13px] leading-[19.5px] text-white/50"
                    >
                      <MapPin
                        size={14}
                        className="shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <span>{CONTACT_INFO.company}</span>
                        {CONTACT_INFO.addressLines.map((add, i) => (
                          <span key={i}>
                            <br />
                            {add}
                          </span>
                        ))}
                      </div>
                    </p>
                  </li>
                  {CONTACT_INFO.emails.map((email) => (
                    <li key={email}>
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-2 font-sans text-[13px] leading-[19.5px] text-white/50 hover:text-white transition-colors"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span className="break-all">{email}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={phoneHref(CONTACT_INFO.phone)}
                      className="flex items-center gap-2 font-sans text-[13px] leading-[19.5px] text-white/50 hover:text-white transition-colors"
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span>{CONTACT_INFO.phone}</span>
                    </a>
                  </li>
                  <li>
                    <p
                      // href={phoneHref(CONTACT_INFO.phone)}
                      className="flex items-center gap-2 font-sans text-[13px] leading-[19.5px] text-white/50"
                    >
                      {/* <Phone size={14} aria-hidden="true" /> */}
                      <span>{CONTACT_INFO.kvkno}</span>
                    </p>
                  </li>
                </ul>
              )}
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap gap-y-[8px] items-center justify-between text-white/55 font-sans text-[12px] leading-[18px]">
          <span>
            {t({
              en: "© 2026 Growth Rocket by",
              nl: "© 2026 Growth Rocket deur",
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
            <Link
              href={localizedHref("/privacy-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Privacy", nl: "Privacy" })}
            </Link>
            <span>·</span>
            <Link
              href={localizedHref("/imprint", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Imprint", nl: "Colofon" })}
            </Link>
            <span>·</span>

            <Link
              href={localizedHref("/cookie-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Cookies", nl: "Cookies" })}
            </Link>
            <span>·</span>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT))
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t({ en: "Cookie settings", nl: "Cookie-instellingen" })}
            </button>
            {/* <span>·</span>
            <Link
              href={localizedHref("/imprint", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Imprint", nl: "Colofon" })}
            </Link>
            <span>·</span> */}
            {/* <Link
              href={localizedHref("/cookie-policy", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Cookies", nl: "Cookies" })}
            </Link>
            <span>·</span> */}
            <Link
              href={localizedHref("/terms-and-conditions", locale)}
              className="hover:text-white transition-colors"
            >
              {t({ en: "Terms", nl: "Algemene Voorwaarden" })}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
