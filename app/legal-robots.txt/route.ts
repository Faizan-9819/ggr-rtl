export const dynamic = "force-static";

/** robots.txt of legal.getgrowthrocket.com (proxy.ts serves it there).
    Indexing is switched off for the whole site (see next.config.ts), so
    every crawler is told to stay out. */
export function GET() {
  const body = `User-Agent: *
Disallow: /
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
