import { buildSitemapXml } from "../lib/sitemap-pages";

export async function GET() {
  return new Response(await buildSitemapXml("nl"), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
