import { getAllBlogPosts } from "@/app/lib/blog-posts";
import { SITE_URL } from "@/app/lib/seo";

export const dynamic = "force-dynamic";

type StaticPage = {
  path: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly";
};

const staticPages: StaticPage[] = [
  { path: "/", priority: 1, changefreq: "daily" },
  { path: "/nl/", priority: 1, changefreq: "daily" },
  { path: "/blog", priority: 0.8, changefreq: "weekly" },
  { path: "/nl/blog", priority: 0.8, changefreq: "weekly" },
  { path: "/website-for-electricians", priority: 0.9, changefreq: "weekly" },
  { path: "/nl/website-voor-elektriciens", priority: 0.9, changefreq: "weekly" },
  { path: "/cookie-policy", priority: 0.4, changefreq: "monthly" },
  { path: "/nl/cookie-policy", priority: 0.4, changefreq: "monthly" },
  { path: "/privacy-policy", priority: 0.4, changefreq: "monthly" },
  { path: "/nl/privacy-policy", priority: 0.4, changefreq: "monthly" },
  { path: "/imprint", priority: 0.3, changefreq: "monthly" },
  { path: "/nl/imprint", priority: 0.3, changefreq: "monthly" },
  { path: "/terms-and-conditions", priority: 0.3, changefreq: "monthly" },
  { path: "/nl/terms-and-conditions", priority: 0.3, changefreq: "monthly" },
];

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function fullUrl(path: string) {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function urlBlock(
  loc: string,
  lastmod: string,
  changefreq: "daily" | "weekly" | "monthly",
  priority: number,
) {
  return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${esc(lastmod)}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`;
}

export async function GET() {
  const now = new Date().toISOString();
  const posts = await getAllBlogPosts();

  const blocks: string[] = [];

  for (const page of staticPages) {
    blocks.push(urlBlock(fullUrl(page.path), now, page.changefreq, page.priority));
  }

  for (const post of posts) {
    const lastmod = new Date(post.publishedAt).toISOString();
    blocks.push(urlBlock(fullUrl(`/blog/${post.slug}`), lastmod, "weekly", 0.8));
    blocks.push(urlBlock(fullUrl(`/nl/blog/${post.slug}`), lastmod, "weekly", 0.8));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${blocks.join("\n")}\n</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
