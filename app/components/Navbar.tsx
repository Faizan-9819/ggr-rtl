"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import LanguageToggle from "../i18n/LanguageToggle";
import Button from "./ui/Button";

import { useLanguage } from "../i18n/LanguageProvider";
import { localizedHref } from "../i18n/locale-href";
import type { Locale } from "../i18n/config";

const getLinks = (t: any, locale: Locale) => [
  {
    label: t({ en: "Product", nl: "Product" }),
    href: localizedHref("/#product", locale),
  },
  {
    label: t({ en: "Pricing", nl: "Prijzen" }),
    href: localizedHref("/#pricing", locale),
  },
  {
    label: t({ en: "Features", nl: "Functies" }),
    href: localizedHref("/#features", locale),
  },
  {
    label: t({ en: "Industries", nl: "Branches" }),
    href: localizedHref("/#industries", locale),
  },
  {
    label: t({ en: "Partner Network", nl: "Partnernetwerk" }),
    href: localizedHref("/partner-network", locale),
  },
  {
    label: t({ en: "About", nl: "Over ons" }),
    href: localizedHref("/about", locale),
  },
  {
    label: t({ en: "Contact", nl: "Contact" }),
    href: localizedHref("/contact", locale),
  },
];

function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={localizedHref("/", locale)}
      className="flex items-center shrink-0"
      aria-label="Growth Rocket"
    >
      <img
        src="/figma/icons/logos/logoblack.svg"
        alt="Growth Rocket"
        className="h-auto w-[140px]"
      />
    </Link>
  );
}

function openLeadForm() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-lead-form"));
  }
}

export default function Navbar() {
  const { t, locale } = useLanguage();
  const LINKS = getLinks(t, locale);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const previousScrollY = useRef(0);

  useLenis((lenis) => {
    const latest = lenis.scroll;
    const previous = previousScrollY.current;
    previousScrollY.current = latest;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (open) {
      const scrollY = window.scrollY;
      document.body.style.top = `-${scrollY}px`;
      document.body.classList.add("scroll-locked");
      return () => {
        document.body.classList.remove("scroll-locked");
        document.body.style.top = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [open]);

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full bg-white border-b border-black/5 sticky top-0 z-50"
    >
      <div className="md:max-w-[1400px] md:mx-auto fix flex items-center justify-between h-[74px]">
        <div className="flex gap-7 items-center">
          <Logo locale={locale} />

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-[28px]">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="font-sans font-medium text-[14px] leading-[21px] text-[var(--color-slate-500)] hover:text-[var(--color-violet-42)] transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-[10px]">
          <LanguageToggle />
          {/* <a
            href="#signin"
            className="font-sans font-medium text-[13px] text-[var(--color-haiti)] px-[12px] py-[8px] hover:opacity-80 transition-opacity"
          >
            {t({ en: "Sign in", nl: "Inloggen" })}
          </a> */}
          <Button
            size="sm"
            arrow="right"
            href="https://hub.getgrowthrocket.com/"
          >
            {t({ en: "Vendor Login", nl: "Leverancierslogin" })}
          </Button>
        </div>

        {/* Mobile: language toggle + hamburger */}
        <div className="lg:hidden flex items-center gap-[8px]">
          <LanguageToggle />
          <button
            aria-label="Open menu"
            aria-expanded={open}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="#0A0516"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Override animation for mobile to keep it sticky */}
      <style jsx global>{`
        @media (max-width: 1023px) {
          nav {
            transform: none !important;
          }
        }
      `}</style>

      {/* Mobile fullscreen drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-white"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col"
            >
              <div className="md:max-w-[1400px] md:mx-auto fix flex items-center justify-between h-[74px]">
                <Logo locale={locale} />
                <button
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md"
                  onClick={() => setOpen(false)}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M6 6l12 12M18 6L6 18"
                      stroke="#0A0516"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="md:max-w-[1400px] md:mx-auto fix flex-1 flex flex-col justify-between pb-10 pt-6">
                <ul className="flex flex-col gap-2">
                  {LINKS.map((l, i) => (
                    <motion.li
                      key={l.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block font-jakarta font-semibold text-[28px] leading-[1.2] tracking-[-0.5px] text-[var(--color-haiti)] py-3 border-b border-black/5"
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3 pb-12 pt-8">
                  {/* <Button
                    href="#signin"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                    fullWidth
                  >
                    {t({ en: "Sign in", nl: "Inloggen" })}
                  </Button> */}
                  <Button
                    href="https://hub.getgrowthrocket.com/"
                    onClick={() => {
                      setOpen(false);
                      // openLeadForm();
                    }}
                    arrow="up-right"
                    fullWidth
                  >
                    {t({ en: "Vendor Login", nl: "Leverancier inloggen" })}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
