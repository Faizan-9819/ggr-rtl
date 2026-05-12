"use client";

import { motion, type Variants } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import LeadEnquiryForm from "../LeadEnquiryForm";
import { CONTACT_INFO, phoneHref } from "../../lib/contact";

type ContactPageContentProps = {
  locale: "en" | "nl";
};

const COPY = {
  en: {
    eyebrow: "Contact",
    title: "Contact Us",
    intro:
      "Talk to us about your website, bookings, Growth Rocket Hub, support needs, or partnership questions. We will route your message to the right person.",
    addressLabel: "Address",
    emailLabel: "Email",
    phoneLabel: "Phone",
    socialsLabel: "Social media",
    formLabel: "Send an enquiry",
  },
  nl: {
    eyebrow: "Contact",
    title: "Contact opnemen met Growth Rocket",
    intro:
      "Neem contact met ons op over uw website, boekingen, Growth Rocket Hub, support of samenwerkingsvragen. Wij zorgen dat uw bericht bij de juiste persoon terechtkomt.",
    addressLabel: "Adres",
    emailLabel: "E-mail",
    phoneLabel: "Telefoon",
    socialsLabel: "Sociale media",
    formLabel: "Verstuur een aanvraag",
  },
} as const;

const socialIcons: Record<
  (typeof CONTACT_INFO.socialLinks)[number]["label"],
  IconType
> = {
  Instagram: FaInstagram,
  LinkedIn: FaLinkedin,
  YouTube: FaYoutube,
  "X / Twitter": FaXTwitter,
};

const parentVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex gap-4 rounded-[18px] border border-[var(--color-slate-200)] bg-white px-5 py-4"
    >
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-violet-98)] text-[var(--color-violet-42)]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-poppins text-[13px] font-semibold leading-[19.5px] text-[var(--color-haiti)]">
          {label}
        </p>
        <div className="mt-1 flex flex-col gap-1 font-poppins text-[14px] leading-[1.6] text-[var(--color-dolphin)]">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function ContactPageContent({
  locale,
}: ContactPageContentProps) {
  const copy = COPY[locale];
  const addressLines =
    locale === "nl" ? CONTACT_INFO.addressLinesNl : CONTACT_INFO.addressLines;

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <section className="relative overflow-hidden py-[72px] lg:py-[96px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[145px] -left-[143px] w-[390px] h-[393px] rotate-[52deg] -scale-y-100"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(254,229,102,0.22) 0%, rgba(254,229,102,0) 70%)",
            filter: "blur(10px)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[110px] -right-[60px] w-[390px] h-[393px] rotate-[127deg]"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(254,229,102,0.25) 0%, rgba(254,229,102,0) 70%)",
            filter: "blur(12px)",
          }}
        />

        <div className="fix relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[48px]">
            <motion.div
              variants={parentVariants}
              initial="hidden"
              animate="show"
              className="flex flex-1 flex-col gap-6 lg:max-w-[500px]"
            >
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-4"
              >
                <h1 className="font-poppins text-[clamp(36px,5vw,52px)] font-bold leading-[1.08] tracking-[-1.5px] text-grad-brand">
                  {copy.title}
                </h1>
              </motion.div>

              <div className="flex flex-col gap-3 pt-3">
                <ContactRow
                  icon={<MapPin size={20} />}
                  label={copy.addressLabel}
                >
                  <address className="not-italic">
                    {addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </ContactRow>

                <ContactRow icon={<Mail size={20} />} label={copy.emailLabel}>
                  {CONTACT_INFO.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="break-words text-[var(--color-violet-42)] underline transition-colors hover:text-[var(--color-violet-58)]"
                    >
                      {email}
                    </a>
                  ))}
                </ContactRow>

                <ContactRow icon={<Phone size={20} />} label={copy.phoneLabel}>
                  <a
                    href={phoneHref(CONTACT_INFO.phone)}
                    className="text-[var(--color-violet-42)] underline transition-colors hover:text-[var(--color-violet-58)]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </ContactRow>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-[12px] pt-2"
                >
                  <span className="sr-only">{copy.socialsLabel}</span>
                  {CONTACT_INFO.socialLinks.map((social) => {
                    const Icon = socialIcons[social.label];
                    return (
                      <Link
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-black/70 transition-all duration-200 hover:scale-110 hover:bg-white hover:text-[var(--color-violet-42)]"
                      >
                        <Icon size={18} />
                      </Link>
                    );
                  })}
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.12 }}
              className="w-full flex-1 rounded-[24px] border border-[var(--color-slate-200)] bg-white p-5 sm:p-6 lg:p-8"
            >
              <p className="mb-5 font-poppins text-[22px] font-semibold leading-[1.25] tracking-[-0.3px] text-[var(--color-haiti)]">
                {copy.formLabel}
              </p>
              <LeadEnquiryForm idPrefix={`contact-${locale}`} />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
