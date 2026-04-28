import type { Locale } from "./config";

const NL_PREFIX = "/nl";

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

  if (locale !== "nl") return href;
  if (!href.startsWith("/")) return href;
  if (href === "/") return NL_PREFIX;
  if (href.startsWith(`${NL_PREFIX}/`) || href === NL_PREFIX) return href;

  // Blog post pages (/blog/[slug]) are English-only content; keep them
  // locale-agnostic so they match the proxy.ts isLocaleAgnostic guard.
  if (/^\/blog\/[^/]+/.test(href)) return href;

  return `${NL_PREFIX}${href}`;
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === NL_PREFIX) return "/";
  if (pathname.startsWith(`${NL_PREFIX}/`)) {
    return pathname.slice(NL_PREFIX.length) || "/";
  }
  return pathname;
}
