import type { MetadataRoute } from "next";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { getAllBlogPosts } from "./lib/blog-posts";
import { SITE_URL } from "./lib/seo";

const APP_DIR = path.join(process.cwd(), "app");
const EXCLUDED_SEGMENTS = new Set(["api"]);
async function collectStaticRoutes(dir: string, baseRoute = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const routes: string[] = [];

  const hasPage = entries.some((entry) => entry.isFile() && entry.name === "page.tsx");
  if (hasPage) {
    routes.push(baseRoute || "/");
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const segment = entry.name;
    if (segment.startsWith("(") || segment.startsWith("@") || EXCLUDED_SEGMENTS.has(segment)) {
      continue;
    }
    if (segment.includes("[")) {
      continue;
    }

    const nextBase = `${baseRoute}/${segment}`.replace(/\/+/g, "/");
    routes.push(...(await collectStaticRoutes(path.join(dir, segment), nextBase)));
  }

  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = await collectStaticRoutes(APP_DIR);
  const posts = await getAllBlogPosts();

  const staticUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.7,
    alternates: {
      languages: {
        en: `${SITE_URL}${route === "/" ? "" : route}`,
        nl: `${SITE_URL}/nl${route === "/" ? "" : route}`,
        "x-default": `${SITE_URL}${route === "/" ? "" : route}`,
      },
    },
  }));

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "weekly",
    priority: 0.8,
    alternates: {
      languages: {
        en: `${SITE_URL}/blog/${post.slug}`,
        nl: `${SITE_URL}/nl/blog/${post.slug}`,
        "x-default": `${SITE_URL}/blog/${post.slug}`,
      },
    },
  }));

  return [...staticUrls, ...blogUrls];
}
