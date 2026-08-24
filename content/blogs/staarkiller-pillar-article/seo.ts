import type { BlogSeo } from "@/app/lib/blog-content-types";
import { getStartklaarArticleMeta } from "./source";

const meta = getStartklaarArticleMeta();

const seo: BlogSeo = {
  slug: "staarkiller-pillar-article",
  language: "en",
  title: meta.title,
  description: meta.subtitle,
  keywords: [
    "startklaar",
    "first business after studies",
    "start a business Netherlands",
    "first customer",
    "growth rocket",
  ],
  canonical: "/blog/staarkiller-pillar-article",
  robots: "index, follow",
  ogImage: "/home/blog-eerste-bedrijf.jpg",
  twitter: {
    card: "summary_large_image",
  },
};

export default seo;
