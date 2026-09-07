/**
 * The one place that declares which EN blog slug pairs with which NL URL
 * slug. Add a row here whenever a blog's Dutch URL differs from its English
 * one — LanguageToggle reads this to build the correct /nl link, and
 * app/lib/blog-registry.ts's NL_BLOG_MODULES should register that same NL
 * folder. Keeping this list in sync with blog-registry.ts is the only manual
 * step; everything that needs the mapping (the navbar toggle, and anything
 * else added later) reads from here instead of hardcoding its own table.
 *
 * A blog with no row here is assumed to use the same slug for EN and NL
 * (e.g. electrician-7-day-launch, which has no dedicated NL translation yet).
 */
export const BLOG_LOCALE_SLUGS: Array<{ en: string; nl: string }> = [
  {
    en: "electrician-website-cost-netherlands",
    nl: "kosten-website-voor-elektricien-in-nederland",
  },
  { en: "electrician-website-checklist", nl: "website-checklist-elektriciens" },
  {
    en: "electrician-website-build-timeline",
    nl: "hoe-lang-duurt-een-elektricienwebsite",
  },
  {
    en: "7-elements-of-a-high-converting-electrician-homepage",
    nl: "de-7-elementen-van-een-elektricien-homepage-die-aanvragen-oplevert",
  },
  {
    en: "6-mobile-website-for-electricians",
    nl: "mobiele-website-voor-elektriciens",
  },
  {
    en: "mobile-website-for-electricians-a-practical-guide-to-getting-it-right",
    nl: "mobielvriendelijke-elektricienwebsite-de-praktische-gids-om-het-goed-te-doen",
  },
  {
    en: "8-electrician-website-examples-that-actually-win-customers",
    nl: "8-voorbeelden-van-elektricienwebsites-die-klanten-opleveren",
  },
  {
    en: "wordpress-vs-waas-website-for-electrician-businesses-an-honest-comparison",
    nl: "wordpress-of-een-website-abonnement-de-eerlijke-vergelijking-voor-elektriciens",
  },
  {
    en: "3-diy-vs-done-for-you-website-for-an-electrician-which-one-fits-you",
    nl: "3-website-zelf-maken-of-laten-maken-de-eerlijke-vergelijking-voor-elektriciens",
  },
  {
    en: "10-how-to-write-an-about-us-page-for-an-electrician",
    nl: "10-zo-schrijf-je-een-over-ons-pagina-voor-een-elektricien",
  },
  {
    en: "11-how-growth-rocket-gets-your-electrician-website-live-in-7-days",
    nl: "11-elektricienwebsite-laten-maken",
  },
];

export function blogEnToNlSlug(enSlug: string): string {
  return BLOG_LOCALE_SLUGS.find((pair) => pair.en === enSlug)?.nl ?? enSlug;
}

export function blogNlToEnSlug(nlSlug: string): string {
  return BLOG_LOCALE_SLUGS.find((pair) => pair.nl === nlSlug)?.en ?? nlSlug;
}
