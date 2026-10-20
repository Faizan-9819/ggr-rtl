import type { Locale } from "./config";
import { translateDesignsPath } from "../designs/design-routes";
import { translateBlogPath } from "./blog-locale-slugs";

const NL_PREFIX = "/nl";

// Pages whose slug changes between EN and NL. Each NL slug is its page's folder
// under app/nl; the old NL slugs redirect to these (next.config.ts).
const NL_SLUG_MAP: Record<string, string> = {
  "/website-for-electricians": "/website-voor-elektriciens",
  "/partner-network": "/partnernetwerk",
  "/about": "/over-ons",
  "/features": "/functies",
  "/pricing": "/prijzen",
  "/privacy-policy": "/privacybeleid",
  "/terms-and-conditions": "/algemene-voorwaarden",
  "/cookie-policy": "/cookiebeleid",
  "/imprint": "/colofon",
};

const EN_SLUG_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(NL_SLUG_MAP).map(([en, nl]) => [nl, en])
);

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === NL_PREFIX) return "/";
  if (pathname.startsWith(`${NL_PREFIX}/`)) {
    return pathname.slice(NL_PREFIX.length) || "/";
  }
  return pathname;
}

export function localizedHref(href: string, locale: Locale): string {
  if (!href) return href;
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }

  // Translate only the path; any ?query or #anchor rides along unchanged
  // (/about#team → /nl/over-ons#team, /#voorwie → /nl#voorwie).
  const cut = href.search(/[?#]/);
  if (cut > 0) return localizedHref(href.slice(0, cut), locale) + href.slice(cut);

  // The designs section translates its base and industry segment
  // (/designs/electrician ↔ /nl/ontwerpen/elektricien), not just the prefix.
  const designs = translateDesignsPath(href, locale);
  if (designs) return designs;

  // Translated blog posts have their own NL slug (/blog/electrician-website-
  // checklist ↔ /nl/blog/website-checklist-elektriciens).
  const blog = translateBlogPath(href, locale);
  if (blog) return blog;

  if (locale !== "nl") {
    // Going to EN — strip /nl prefix and map NL slugs back to EN slugs
    const stripped = stripLocalePrefix(href);
    return EN_SLUG_MAP[stripped] ?? stripped;
  }

  if (!href.startsWith("/")) return href;
  if (href === "/") return NL_PREFIX;
  if (href.startsWith(`${NL_PREFIX}/`) || href === NL_PREFIX) return href;

  // Map EN slugs to their NL equivalents before prefixing
  const nlSlug = NL_SLUG_MAP[href] ?? href;
  return `${NL_PREFIX}${nlSlug}`;
}
