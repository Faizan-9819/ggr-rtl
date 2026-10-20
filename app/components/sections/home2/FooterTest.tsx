"use client";

import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import ButtonF from "../../ui/ButtonF";
import ContactCta from "./ContactCta";
import FooterLoopStrip from "./FooterLoopStrip";
import { CONTACT_INFO } from "@/app/lib/contact";
import { localizedHref } from "@/app/i18n/locale-href";
import type { Locale } from "@/app/i18n/config";
import { JUMP_LINKS } from "@/app/features/data";

/**
 * Site footer, sitemap pass — {@link Footer2}'s shell around a full sitemap.
 *
 * Everything outside the link grid is Footer2's and behaves the same: the
 * optional {@link ContactCta} and the {@link FooterLoopStrip} print above the
 * card, the lead block (logo, statement, pricing CTA) opens it, and the legal
 * row closes it. `showContactCta` is the same prop, so this drops in wherever
 * Footer2 is mounted — {@link SiteFooter} and Home2Client — by swapping those
 * two imports. Footer2 itself is left untouched.
 *
 * What changes:
 *
 * - Footer2's Product / Explore / Social / Contact columns give way to ten link
 *   groups. They are packed into six stacks rather than ten columns, paired so
 *   the stacks come out close to the same height — which is what lets the same
 *   markup read as one row of six from `xl`, two rows of three from `md`, and
 *   three rows of two on phones without a ragged gap under a short group.
 * - Social links are no longer a column of labelled, lime-chipped rows. They
 *   are bare icons in the bottom-right corner of the legal row, dimmed until
 *   hovered, so they sit under the sitemap instead of competing with it.
 * - The address / email / phone column is gone; "Contact" under Company points
 *   at the page that carries them.
 */

type FooterLink = {
  label: string;
  /**
   * A route, or a bare `#hash` for a section home2 renders (resolved against
   * the home route away from it, as in Footer2). Left out for an entry with no
   * page or section to point at yet — it prints dimmed and unlinked.
   */
  href?: string;
  /** Opt out of the /nl prefix for routes that have no Dutch counterpart. */
  localize?: false;
};

type FooterGroup = { heading: string; links: FooterLink[] };

/*
 * Several entries have no page of their own yet. Until they do, each points at
 * the nearest place that already covers it rather than at a 404 or a dead `#`:
 *
 * - Trades without a landing page go to home2's "Who it's for" fold
 *   (`#voorwie`), which lists them; trades without a design of their own go to
 *   the full designs listing.
 * - Careers and Media Kit go to /contact; Guide and Case Study to home2's
 *   guides (`#guides`) and client examples (`#voorbeelden`) folds; the Wix and
 *   Webflow comparisons to the DIY-builder vs done-for-you article.
 *
 * Swap the href once the real page exists.
 */
const WHO_ITS_FOR = "#voorwie";

/* The Features page's own jump links, so this group always lists the folds that
   page renders under the ids it renders them with. CMS follows them the way it
   does in the page's hero: listed, but dimmed and unlinked, since there is no
   CMS fold to jump to yet. */
const FEATURES: FooterGroup = {
  heading: "Features",
  links: [
    ...JUMP_LINKS.map(({ href, label }) => ({
      label,
      href: `/features${href}`,
    })),
    { label: "CMS" },
  ],
};

const GROWTH_ROCKET_FOR: FooterGroup = {
  heading: "Growth Rocket for",
  links: [
    { label: "Electricians", href: "/website-for-electricians" },
    { label: "Plumbers", href: WHO_ITS_FOR },
    { label: "HVAC", href: WHO_ITS_FOR },
    { label: "Salons", href: WHO_ITS_FOR },
    { label: "Consultants", href: WHO_ITS_FOR },
    { label: "Coaches", href: WHO_ITS_FOR },
    { label: "Carpenters", href: WHO_ITS_FOR },
    { label: "Painters", href: WHO_ITS_FOR },
    { label: "Roofers", href: WHO_ITS_FOR },
    { label: "Solar", href: WHO_ITS_FOR },
    { label: "Clinics", href: WHO_ITS_FOR },
  ],
};

const COMPANY: FooterGroup = {
  heading: "Company",
  links: [
    { label: "About Growth Rocket", href: "/about" },
    { label: "Careers", href: "/contact" },
    { label: "Media Kit", href: "/contact" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "/contact" },
  ],
};

/* Unlocalized, like the lead CTA below and the Navbar's Pricing link.
   `#pricing` is the package fold that lists what the plan includes. */
const PRICING: FooterGroup = {
  heading: "Pricing",
  links: [
    { label: "Plans & Pricing", href: "/pricing", localize: false },
    { label: "What’s Included", href: "/pricing#pricing", localize: false },
    { label: "FAQs", href: "/pricing#pricing-faq", localize: false },
  ],
};

/* The blog is English-only, so its links stay unlocalized. */
const RESOURCES: FooterGroup = {
  heading: "Resources",
  links: [
    { label: "Blog", href: "/blog", localize: false },
    { label: "Guide", href: "#guides" },
    { label: "News", href: "/blog", localize: false },
    { label: "Case Study", href: "#voorbeelden" },
    { label: "Knowledge Base", href: "/features#support" },
    { label: "Support", href: "/contact" },
  ],
};

/* The website templates, by industry. Clinics maps to the DentalCare design. */
const TRENDING_DESIGN: FooterGroup = {
  heading: "Trending Design",
  links: [
    { label: "Electricians", href: "/designs/electrician" },
    { label: "Plumbers", href: "/designs/plumber" },
    { label: "HVAC", href: "/designs" },
    { label: "Salons", href: "/designs/salon" },
    { label: "Consultants", href: "/designs" },
    { label: "Coaches", href: "/designs" },
    { label: "Carpenters", href: "/designs" },
    { label: "Painters", href: "/designs" },
    { label: "Roofers", href: "/designs" },
    { label: "Solar", href: "/designs/solar" },
    { label: "Clinics", href: "/designs/dentist" },
  ],
};

const PARTNER: FooterGroup = {
  heading: "Partner",
  links: [{ label: "Affiliate Program", href: "/partner-network" }],
};

const DIY_VS_DONE_FOR_YOU =
  "/blog/3-diy-vs-done-for-you-website-for-an-electrician-which-one-fits-you";

const COMPARE: FooterGroup = {
  heading: "Compare with Growth Rocket",
  links: [
    {
      label: "vs WordPress",
      href: "/blog/wordpress-vs-waas-website-for-electrician-businesses-an-honest-comparison",
      localize: false,
    },
    { label: "vs Wix", href: DIY_VS_DONE_FOR_YOU, localize: false },
    { label: "vs Webflow", href: DIY_VS_DONE_FOR_YOU, localize: false },
  ],
};

const FOR_BUSINESS_OWNERS: FooterGroup = {
  heading: "For Business Owners",
  links: [
    { label: "Startups & New Businesses", href: WHO_ITS_FOR },
    { label: "Small Businesses", href: WHO_ITS_FOR },
    { label: "Local Service Businesses", href: WHO_ITS_FOR },
    { label: "Growing Businesses", href: WHO_ITS_FOR },
    { label: "Solo Business Owners", href: WHO_ITS_FOR },
  ],
};

/* `#how` is home2's process timeline, which walks through the 7-day launch. */
const HOW_IT_WORKS: FooterGroup = {
  heading: "How Growth Rocket Works",
  links: [
    { label: "Choose your design", href: "/designs" },
    { label: "Add your business details", href: "#how" },
    { label: "Get your website live in 7 days", href: "#how" },
    { label: "Manage enquiries & bookings", href: "/features#enquiries" },
    { label: "Run your business from one place", href: "/features" },
  ],
};

/** One inner array per stack, in reading order. */
const STACKS: FooterGroup[][] = [
  [FEATURES, PRICING],
  [GROWTH_ROCKET_FOR],
  [COMPANY, PARTNER],
  [RESOURCES, COMPARE],
  [TRENDING_DESIGN],
  [FOR_BUSINESS_OWNERS, HOW_IT_WORKS],
];

const SOCIAL_LINKS: { label: string; href: string; Icon: ComponentType }[] = [
  {
    label: "Instagram",
    href: CONTACT_INFO.socialLinks[0].href,
    Icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: CONTACT_INFO.socialLinks[1].href,
    Icon: FaLinkedin,
  },
  { label: "YouTube", href: CONTACT_INFO.socialLinks[2].href, Icon: FaYoutube },
  {
    label: "WhatsApp",
    href: CONTACT_INFO.socialLinks[4].href,
    Icon: FaWhatsapp,
  },
];

const LEGAL_LINKS: (FooterLink & { href: string })[] = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Imprint", href: "/imprint" },
  { label: "Cookies", href: "/cookie-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
];

/* Footer2's heading and link type. The heading's leading is opened up from
   Footer2's `leading-none` because the longer group names here wrap. */
const HEADING_CLASS =
  "mb-[16px] font-sans text-[12px] font-bold uppercase leading-[1.35] tracking-[0.11em] text-[#e4fa65]";

const LINK_CLASS =
  "inline-block font-sans text-[14px] font-medium leading-[1.45] text-white/76 transition-colors hover:text-[#e4fa65]";

/* Dimmer than a link, still AA against the card. */
const UNLINKED_CLASS =
  "inline-block cursor-default font-sans text-[14px] font-medium leading-[1.45] text-white/50";

/**
 * Footer2's link switch: a bare `#hash` only exists here while on home, where
 * it stays a plain anchor so home keeps its native jump; every route (with or
 * without a hash) goes through `next/link`.
 */
function NavLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function FooterTest({
  /** Drop the closing contact fold on pages that shouldn't end on that pitch. */
  showContactCta = true,
}: {
  showContactCta?: boolean;
} = {}) {
  const pathname = usePathname() || "/";
  const locale: Locale =
    pathname === "/nl" || pathname.startsWith("/nl/") ? "nl" : "en";

  // Bare `#hash` entries are home2 sections: in place on home, prefixed with
  // the home route everywhere else.
  const homeHref = localizedHref("/", locale);
  const onHome = pathname === homeHref;

  const resolve = (href: string, localize?: false) => {
    if (href.startsWith("#")) return onHome ? href : `${homeHref}${href}`;
    return localize === false ? href : localizedHref(href, locale);
  };

  return (
    <>
      {showContactCta && <ContactCta />}
      <FooterLoopStrip />
      <footer className="overflow-hidden rounded-[13px] bg-[#0a0516] pt-[34px] pb-[22px] text-white xs:pt-[40px] xs:pb-[28px]">
        <div className="fix">
          {/* Lead block, as in Footer2. */}
          <div className="grid grid-cols-1 items-center gap-[32px] border-b border-white/12 pb-[34px] lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <img
                src="/figma/icons/logos/logowhite.svg"
                alt="Growth Rocket"
                width={145}
                height={40}
                loading="lazy"
                className="mb-[22px] h-auto w-[145px]"
              />
              <h2 className="m-0 max-w-[620px] font-sans text-[18px] font-bold leading-[1.55] text-white">
                Your website and everyday business tools.
              </h2>
              <p className="mt-[8px] max-w-[680px] font-sans text-[16px] leading-[1.65] text-[#c9c2d4]">
                Together, for a business that’s going places. For freelancers
                and small businesses that want to get found, get booked and stay
                organised without handling the technical side.
              </p>
            </div>

            <ButtonF
              href={resolve("/pricing", false)}
              variant="pill"
              size="custom"
              arrowClassName="text-[#5b2dce]"
              className="w-fit justify-center bg-[#e4fa65] px-[20px] py-[13px] text-[15px] font-bold leading-none whitespace-nowrap text-[#0a0516] xs:w-max md:w-full lg:min-h-[52px]"
            >
              View full pricing
            </ButtonF>
          </div>

          {/* Six stacks: two per row on phones, three from md, all six from xl.

              From xl the tracks are sized to their content and the spare width
              goes into the gaps (`justify-between`), rather than six equal
              fractions: the stacks' widest labels run from ~120px (Features)
              to ~230px ("Run your business from one place"), and equal
              fractions squeezed the wide ones into wrapping at 1280px while
              the narrow ones sat half empty. Measured, the row needs ~940px
              and the rail is 1118px there. The 240px cap only guards against a
              future label wider than the rest; the fourth stack is capped at
              160px so its long "Compare with Growth Rocket" heading wraps onto
              two lines instead of widening the column. */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-[24px] gap-y-[40px] py-[36px] md:grid-cols-3 md:gap-x-[32px] xl:grid-cols-[repeat(3,fit-content(240px))_fit-content(160px)_repeat(2,fit-content(240px))] xl:justify-between xl:gap-x-[24px]"
          >
            {STACKS.map((groups, i) => (
              <div key={i} className="flex min-w-0 flex-col gap-[32px]">
                {groups.map((group) => (
                  <div key={group.heading}>
                    <h3 className={HEADING_CLASS}>{group.heading}</h3>
                    <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          {link.href ? (
                            <NavLink
                              href={resolve(link.href, link.localize)}
                              className={LINK_CLASS}
                            >
                              {link.label}
                            </NavLink>
                          ) : (
                            <span className={UNLINKED_CLASS}>{link.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>

          {/* Legal row. The social icons ride its right end — bottom-right of
              the card at every width: beside the legal links from md, on a
              row of their own, pushed right, below that. */}
          <div className="flex flex-col gap-[14px] border-t border-white/10 pt-[22px] md:flex-row md:items-center md:justify-between md:gap-[24px]">
            <div className="flex flex-col gap-[10px] font-sans text-[13px] leading-[1.5] text-white/58 md:flex-row md:flex-wrap md:items-center md:gap-x-[24px]">
              <span>
                © 2026 Growth Rocket by{" "}
                <b className="font-bold text-white">Parashift Technologies</b>
              </span>
              <span className="flex flex-wrap gap-x-[16px] gap-y-[6px]">
                {LEGAL_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={resolve(link.href)}
                    className="text-white/58 transition-colors hover:text-[#e4fa65]"
                  >
                    {link.label}
                  </Link>
                ))}
              </span>
            </div>

            {/* 34px hit areas around 16px glyphs; the negative margin puts the
                last glyph, not its hit area, on the rail's right edge. */}
            <ul
              aria-label="Social media"
              className="m-0 -mr-[9px] flex list-none items-center self-end p-0 md:self-auto"
            >
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-[34px] place-items-center text-white/45 transition-colors hover:text-[#e4fa65] [&_svg]:size-[16px]"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
