"use client";
import Link from "next/link";
import Reveal from "../Reveal";
import { useLanguage } from "../../i18n/LanguageProvider";
// import { Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import { FaInstagram, FaLinkedin, FaYoutube, FaXTwitter } from "react-icons/fa6";

type Column = {
  heading: string;
  links: {
    label: string;
    href?: string;
    action?: "open-lead-form";
  }[];
};

const COLUMNS: Column[] = [
  {
    heading: "Product",
    links: [
      { label: "Website", href: "/#product" },
      { label: "Booking", href: "/#product" },
      { label: "The Hub", href: "/#product" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#why-businesses-switch" },
      { label: "Industries", href: "/#industries" },
      { label: "Contact", action: "open-lead-form" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help centre", href: "/#faq" },
      {
        label: "sales@getgrowthrocket.com",
        href: "mailto:sales@getgrowthrocket.com",
      },
      {
        label: "support@getgrowthrocket.com",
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
  const { t } = useLanguage();
  return (
    <footer className="bg-[var(--color-haiti)]">
      <div className="fix pt-[56px] pb-[100px] lg:pb-[28px] flex flex-col gap-[28px]">
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-[32px] gap-y-[32px] border-b border-white/10 pb-[33px]">
          <Reveal className="col-span-2 lg:col-span-1 flex flex-col gap-[13px]">
            <Link
              href="/"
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
              key={col.heading}
              delay={0.05 + i * 0.05}
              className="flex flex-col gap-[7px]"
            >
              <h5 className="font-sans font-semibold text-[13px] leading-[19.5px] text-white">
                {col.heading}
              </h5>
              <ul className="flex flex-col gap-[7px] pt-[6px]">
                {col.links.map((l) => {
                  const linkClasses =
                    "font-sans text-[13px] leading-[19.5px] text-white/50 hover:text-white transition-colors text-left cursor-pointer";
                  if (l.action === "open-lead-form") {
                    return (
                      <li key={l.label}>
                        <button
                          type="button"
                          onClick={openLeadForm}
                          className={linkClasses}
                        >
                          {l.label}
                        </button>
                      </li>
                    );
                  }
                  const href = l.href ?? "#";
                  const isExternal = href.startsWith("http");
                  return (
                    <li key={l.label}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={linkClasses}
                      >
                        {l.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {col.heading === "Support" && (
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
            © 2026 Growth Rocket by{" "}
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
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
