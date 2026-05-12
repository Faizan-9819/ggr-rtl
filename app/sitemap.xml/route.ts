import { getAllBlogPosts } from "@/app/lib/blog-posts";
import { SITE_URL } from "@/app/lib/seo";

export const dynamic = "force-dynamic";

const staticPages = [
  { en: "/", nl: "/nl/", priority: 1, changefreq: "daily" },
  { en: "/blog", nl: "/nl/blog", priority: 0.8, changefreq: "weekly" },
  { en: "/website-for-electricians", nl: "/nl/website-voor-elektriciens", priority: 0.9, changefreq: "weekly" },
  { en: "/cookie-policy", nl: "/nl/cookie-policy", priority: 0.4, changefreq: "monthly" },
  { en: "/privacy-policy", nl: "/nl/privacy-policy", priority: 0.4, changefreq: "monthly" },
  { en: "/imprint", nl: "/nl/imprint", priority: 0.3, changefreq: "monthly" },
  { en: "/terms-and-conditions", nl: "/nl/terms-and-conditions", priority: 0.3, changefreq: "monthly" },
];

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function urlBlock(loc: string, en: string, nl: string, lastmod: string, changefreq: string, priority: number) {
  return `  <url>
    <loc>${esc(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${esc(en)}"/>
    <xhtml:link rel="alternate" hreflang="nl" href="${esc(nl)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(en)}"/>
  </url>`;
}

export async function GET() {
  const now = new Date().toISOString();
  const posts = await getAllBlogPosts();

  const blocks: string[] = [];

  for (const page of staticPages) {
    const en = page.en === "/" ? SITE_URL : `${SITE_URL}${page.en}`;
    const nl = `${SITE_URL}${page.nl}`;
    blocks.push(urlBlock(en, en, nl, now, page.changefreq, page.priority));
    blocks.push(urlBlock(nl, en, nl, now, page.changefreq, page.priority));
  }

  for (const post of posts) {
    const lastmod = new Date(post.publishedAt).toISOString();
    const en = `${SITE_URL}/blog/${post.slug}`;
    const nl = `${SITE_URL}/nl/blog/${post.slug}`;
    blocks.push(urlBlock(en, en, nl, lastmod, "weekly", 0.8));
    blocks.push(urlBlock(nl, en, nl, lastmod, "weekly", 0.8));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${blocks.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
