import { localizedHref } from "../i18n/locale-href";

/**
 * The legal pages live on their own subdomain, legal.getgrowthrocket.com,
 * and the rest of the site on www. proxy.ts enforces it in both directions:
 * a legal page asked for on www goes to legal, and anything else asked for on
 * legal goes to www. Their canonicals, the sitemaps and every link to them
 * use the legal URLs below.
 *
 * Local development and Vercel preview hosts are left alone, so every page
 * keeps working on localhost.
 */

export const LEGAL_HOST = "legal.getgrowthrocket.com";
export const LEGAL_ORIGIN = `https://${LEGAL_HOST}`;
export const MAIN_ORIGIN = "https://www.getgrowthrocket.com";
/** The hosts that serve the main site (the bare domain redirects to www). */
export const MAIN_HOSTS = ["www.getgrowthrocket.com", "getgrowthrocket.com"];

/** The legal pages by their EN path. Each one's NL path is its localizedHref
    (/privacy-policy → /nl/privacybeleid); the DPA has no Dutch translation
    yet, so /nl/data-processing-agreement serves the English page. */
export const LEGAL_PAGES = [
  "/terms-and-conditions",
  "/data-processing-agreement",
  "/privacy-policy",
  "/cookie-policy",
  "/imprint",
] as const;

/** Legal pages without a Dutch version: links in Dutch go to the English
    page rather than its English-content /nl URL. */
const EN_ONLY = new Set<string>(["/data-processing-agreement"]);

const LEGAL_PATHS = new Set<string>(
  LEGAL_PAGES.flatMap((path) => [path, localizedHref(path, "nl")]),
);

/** Whether a pathname is one of the legal pages, in either language. */
export function isLegalPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return LEGAL_PATHS.has(path);
}

/** The absolute URL of a legal page in a locale, e.g.
    legalHref("/privacy-policy", "nl") → https://legal…/nl/privacybeleid. */
export function legalHref(enPath: string, locale: "en" | "nl" = "en"): string {
  const lang = EN_ONLY.has(enPath) ? "en" : locale;
  return `${LEGAL_ORIGIN}${localizedHref(enPath, lang)}`;
}

/** Every legal URL that has its own content, for the legal sitemap. */
export function legalSitemapPaths(): string[] {
  return LEGAL_PAGES.flatMap((path) =>
    EN_ONLY.has(path) ? [path] : [path, localizedHref(path, "nl")],
  );
}
