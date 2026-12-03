import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Indexing is switched off for the whole site (see next.config.ts):
    // every crawler is told to stay out, and no sitemaps are advertised.
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    // No `host`: the Host directive is non-standard (Yandex-only) and Google
    // Search Console flags it as "Rule ignored by Googlebot". The preferred
    // domain comes from the canonical tags and the www redirect instead.
  };
}
