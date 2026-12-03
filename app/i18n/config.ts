export const SUPPORTED_LOCALES = ["en", "nl"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "nl";
}

/* `ar` is optional: only the /ar homepage (and what it shows: navbar,
   footer, cookie banner, sticky buttons) has Arabic copy. Anywhere it is
   missing, /ar falls back to the English. */
export type Translation = { en: string; nl: string; ar?: string };

/** The language copy is shown in: the URL's locale, or "ar" on /ar (whose
    links, anchors and prices still follow the "en" locale). */
export type ContentLocale = Locale | "ar";

/** Copy kept per locale, with an optional Arabic version for /ar. */
export type WithAr<T> = Record<Locale, T> & { ar?: T };

/** Picks a {@link WithAr} record's copy for the content language: the
    Arabic when there is one on /ar, else the locale's own. */
export function pickCopy<T>(
  record: WithAr<T>,
  locale: Locale,
  contentLocale: ContentLocale,
): T {
  return (contentLocale === "ar" ? record.ar : undefined) ?? record[locale];
}
