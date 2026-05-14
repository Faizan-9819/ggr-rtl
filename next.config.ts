import type { NextConfig } from "next";

// Cloudways WordPress uses a self-signed cert — disable TLS verification for server fetches
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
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
    ];
  },
};

export default nextConfig;
