import { cache } from "react";

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const WORDPRESS_API_BASE =
  "https://wordpress-919508-5996429.cloudwaysapps.com/wp-json/wp/v2";

const POSTS_PER_PAGE = 100;
const MAX_PAGES = 50;
const FALLBACK_IMAGE = "/figma/hero-dashboard.png";
export const SITE_URL = "https://www.getgrowthrocket.com";

type WordPressRendered = { rendered: string };
type WordPressAuthor = { name?: string };
type WordPressFeaturedMedia = { source_url?: string };
type WordPressTerm = { name?: string; taxonomy?: string };

type WordPressYoastHeadJson = {
  title?: string;
  description?: string;
  og_image?: { url?: string }[];
};

type WordPressPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: WordPressRendered;
  excerpt: WordPressRendered;
  content: WordPressRendered;
  yoast_head_json?: WordPressYoastHeadJson;
  acf?: {
    blogs_categories?: string[];
    post_author?: string;
  };
  _embedded?: {
    author?: WordPressAuthor[];
    "wp:featuredmedia"?: WordPressFeaturedMedia[];
    "wp:term"?: WordPressTerm[][];
  };
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  excerptHtml: string;
  contentHtml: string;
  publishedAt: string;
  readTime: string;
  category: string;
  acfCategories: string[];
  authorName: string;
  description: string;
  coverImage: string;
  sourceLink: string;
};

function normalizeImageUrl(url: string) {
  if (!url) return `${SITE_URL}${FALLBACK_IMAGE}`;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

// --- Helpers ---

function decodeHtml(value: string) {
  const entities: Record<string, string> = {
    "&amp;": "&",
    "&#038;": "&",
    "&quot;": '"',
    "&#039;": "'",
    "&#8217;": "'",
    "&#8216;": "'",
    "&#8220;": '"',
    "&#8221;": '"',
    "&#8211;": "-",
    "&#8212;": "-",
    "&mdash;": "-",
    "&ndash;": "-",
    "&nbsp;": " ",
    "&hellip;": "...",
    "&#8230;": "...",
    "&lt;": "<",
    "&gt;": ">",
  };
  return value.replace(/&[a-zA-Z#0-9]+;/g, (e) => entities[e] ?? e);
}

function stripHtml(html: string) {
  return decodeHtml(
    html
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function sanitizeHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
}

function formatReadTime(html: string) {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes.toString().padStart(2, "0")} Mins`;
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(new Date(date))
    .replace(/ /g, "-");
}

export function buildBlogPostingJsonLd(post: BlogPost, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: normalizeImageUrl(post.coverImage),
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Growth Rocket",
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };
}

function mapWordPressPost(post: WordPressPost): BlogPost {
  const category =
    post._embedded?.["wp:term"]
      ?.flat()
      .find((t: WordPressTerm) => t.taxonomy === "category")?.name ?? "Blog";
  const acfCategories: string[] = Array.isArray(post.acf?.blogs_categories)
    ? post.acf.blogs_categories
    : [];
  const featuredImage =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    post.yoast_head_json?.og_image?.[0]?.url ??
    FALLBACK_IMAGE;
  const excerpt = stripHtml(post.excerpt.rendered);

  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    excerpt,
    excerptHtml: sanitizeHtml(post.excerpt.rendered),
    contentHtml: sanitizeHtml(post.content.rendered),
    publishedAt: post.date,
    readTime: formatReadTime(post.content.rendered),
    category,
    acfCategories,
    authorName: post.acf?.post_author || post._embedded?.author?.[0]?.name || "Growth Rocket",
    description: decodeHtml(post.yoast_head_json?.description ?? excerpt),
    coverImage: featuredImage,
    sourceLink: post.link,
  };
}

// --- Data Fetching ---

async function fetchWordPressPostsPage(page: number) {
  const params = new URLSearchParams({
    per_page: String(POSTS_PER_PAGE),
    page: String(page),
    _embed: "1",
  });

  const url = `${WORDPRESS_API_BASE}/posts?${params.toString()}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      console.error(`WP Error [${res.status}] page ${page}:`, await res.text());
      return { posts: [], totalPages: 0 };
    }

    const totalPages = Number(res.headers.get("x-wp-totalpages") ?? "1");
    const data = (await res.json()) as WordPressPost[];
    return { posts: data, totalPages };
  } catch (err) {
    console.error(
      `❌ Fetch failed for page ${page}:`,
      JSON.stringify(err, Object.getOwnPropertyNames(err)),
    );
    return { posts: [], totalPages: 0 };
  }
}

export const getAllBlogPosts = cache(async () => {
  const all: WordPressPost[] = [];

  try {
    const first = await fetchWordPressPostsPage(1);
    all.push(...first.posts);

    const totalPages = Math.min(first.totalPages, MAX_PAGES);

    if (totalPages > 1) {
      const rest = await Promise.all(
        Array.from({ length: totalPages - 1 }, (_, i) =>
          fetchWordPressPostsPage(i + 2),
        ),
      );
      for (const r of rest) all.push(...r.posts);
    }

    console.log(`✅ Loaded ${all.length} WordPress posts`);
    return all.map(mapWordPressPost);
  } catch (error) {
    console.error(
      "❌ getAllBlogPosts failed:",
      JSON.stringify(error, Object.getOwnPropertyNames(error)),
    );
    return [];
  }
});

export async function getBlogPostBySlug(slug: string) {
  const posts = await getAllBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedBlogPosts(slug: string, limit = 6) {
  const posts = await getAllBlogPosts();
  return posts.filter((p) => p.slug !== slug).slice(0, limit);
}
