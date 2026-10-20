import { designsHref, INDUSTRY_SLUGS, templateHref } from "../designs/design-routes";
import { templates } from "../designs/templates-data";
import { localizedHref } from "../i18n/locale-href";
import { getAllBlogEntries, urlSlugFor } from "./blog-content";
import { SITE_URL } from "./seo";

type Locale = "en" | "nl";

/** One page in both languages; each locale's sitemap lists its own URL. */
type SitemapPage = {
  en: string;
  nl: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
};

/**
 * EN paths of the non-blog, non-design pages. Their NL URL comes from
 * localizedHref — the same EN→NL slug map the Navbar and every link use — so
 * a renamed NL page is picked up here without touching this file.
 */
const STATIC_PAGES: Array<[path: string, priority: string, changefreq: string]> = [
  ["/", "1.0", "weekly"],
  ["/website-for-electricians", "0.9", "weekly"],
  ["/features", "0.9", "monthly"],
  ["/pricing", "0.9", "monthly"],
  ["/designs", "0.8", "monthly"],
  ["/about", "0.7", "monthly"],
  ["/partner-network", "0.7", "monthly"],
  ["/blog", "0.8", "daily"],
  ["/contact", "0.7", "monthly"],
  ["/privacy-policy", "0.3", "yearly"],
  ["/terms-and-conditions", "0.3", "yearly"],
  ["/cookie-policy", "0.3", "yearly"],
  ["/imprint", "0.3", "yearly"],
];

async function getSitemapPages(): Promise<SitemapPage[]> {
  const staticPages = STATIC_PAGES.map(([path, priority, changefreq]) => ({
    en: path,
    nl: localizedHref(path, "nl"),
    priority,
    changefreq,
  }));

  const industryPages = Object.keys(INDUSTRY_SLUGS).map((category) => ({
    en: designsHref("en", category),
    nl: designsHref("nl", category),
    priority: "0.7",
    changefreq: "monthly",
  }));

  const designPages = templates.map((template) => ({
    en: templateHref(template, "en"),
    nl: templateHref(template, "nl"),
    priority: "0.6",
    changefreq: "monthly",
  }));

  // EN and NL entries of a post share `blog.slug`; the URL uses each
  // locale's own slug. Hidden posts are already left out.
  const [enPosts, nlPosts] = await Promise.all([
    getAllBlogEntries("en"),
    getAllBlogEntries("nl"),
  ]);
  const nlBySlug = new Map(nlPosts.map((entry) => [entry.blog.slug, entry]));
  const blogPages = enPosts.map((entry) => {
    const nl = nlBySlug.get(entry.blog.slug) ?? entry;
    const { published, updated } = entry.blog;
    return {
      en: `/blog/${urlSlugFor(entry)}`,
      nl: `/nl/blog/${urlSlugFor(nl)}`,
      priority: "0.7",
      changefreq: "monthly",
      lastmod: (updated ?? published)?.slice(0, 10),
    };
  });

  return [...staticPages, ...industryPages, ...designPages, ...blogPages];
}

const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** The <urlset> for one locale, with hreflang alternates on every entry. */
export async function buildSitemapXml(locale: Locale): Promise<string> {
  const pages = await getSitemapPages();
  const urls = pages.map((page) => {
    const lines = [
      `    <loc>${abs(page[locale])}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${abs(page.en)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="nl" href="${abs(page.nl)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(page.en)}"/>`,
      ...(page.lastmod ? [`    <lastmod>${page.lastmod}</lastmod>`] : []),
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
    ];
    return `  <url>\n${lines.join("\n")}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>`;
}
