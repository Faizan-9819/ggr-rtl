import type { NextConfig } from "next";

// Cloudways WordPress uses a self-signed cert — disable TLS verification for server fetches
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const nextConfig: NextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // This is especially useful for production builds.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // Local images: any path without a query string (the default), plus the
    // feature thumbnails with their cache-busting version (THUMB_VERSION in
    // app/features/data.ts — keep the two in step).
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/features/thumbnails/**", search: "?v=2" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.getgrowthrocket.com",
      },
      {
        protocol: "https",
        hostname: "wordpress-919508-5996429.cloudwaysapps.com",
      },
      {
        protocol: "http",
        hostname: "wordpress-919508-5996429.cloudwaysapps.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blogs",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blogs/:slug*",
        destination: "/blog/:slug*",
        permanent: true,
      },
      {
        source: "/cookie-policy-eu",
        destination: "/cookie-policy",
        permanent: true,
      },
      {
        source: "/cookie-policy-eu/",
        destination: "/cookie-policy",
        permanent: true,
      },
      {
        source: "/fr/cookie-policy-eu",
        destination: "/cookie-policy",
        permanent: true,
      },
      {
        source: "/fr/cookie-policy-eu/",
        destination: "/cookie-policy",
        permanent: true,
      },
      {
        source: "/nl/blog/electrician-website-for-more-calls",
        destination: "/blog/electrician-website-for-more-calls",
        permanent: true,
      },
      {
        source: "/nl/blog/electrician-website-for-more-calls/",
        destination: "/blog/electrician-website-for-more-calls/",
        permanent: true,
      },
      {
        source: "/ggr-electrician",
        destination: "/website-for-electricians",
        permanent: true,
      },
      {
        source: "/ggr-electrician/",
        destination: "/website-for-electricians",
        permanent: true,
      },
      // /home2 is retired in favour of the root home page. Temporary (307)
      // rather than permanent, so browsers don't cache it if /home2 returns.
      {
        source: "/home2",
        destination: "/",
        permanent: false,
      },
      {
        source: "/home2/",
        destination: "/",
        permanent: false,
      },
      {
        source: "/nl/home2",
        destination: "/nl",
        permanent: false,
      },
      {
        source: "/nl/home2/",
        destination: "/nl",
        permanent: false,
      },
      {
        source: "/nl/about",
        destination: "/nl/over-ons",
        permanent: true,
      },
      {
        source: "/nl/about/",
        destination: "/nl/over-ons",
        permanent: true,
      },
      // NL pages renamed to Dutch slugs (allpageurls.xlsx, NL-URL-CHANGES.md).
      // EN URLs are unchanged. Designs with their own NL slug redirect from
      // their old URL in app/nl/ontwerpen/[industry]/[slug] instead.
      // No trailing-slash variants: Next strips the slash (308) before custom
      // redirects run, so `/nl/features/` reaches this rule as `/nl/features`.
      ...[
        ["/nl/features", "/nl/functies"],
        ["/nl/pricing", "/nl/prijzen"],
        ["/nl/privacy-policy", "/nl/privacybeleid"],
        ["/nl/terms-and-conditions", "/nl/algemene-voorwaarden"],
        ["/nl/cookie-policy", "/nl/cookiebeleid"],
        ["/nl/imprint", "/nl/colofon"],
      ].map(([from, to]) => ({ source: from, destination: to, permanent: true })),
    ];
  },
};

export default nextConfig;
