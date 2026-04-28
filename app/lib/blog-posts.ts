import { cache } from "react";

const WORDPRESS_API_BASE =
  "https://wordpress-919508-5996429.cloudwaysapps.com/wp-json/wp/v2";
const POSTS_PER_PAGE = 100;
const MAX_PAGES = 50;
const FALLBACK_IMAGE = "/figma/hero-dashboard.png";

type WordPressRendered = {
  rendered: string;
};

type WordPressAuthor = {
  name?: string;
};

type WordPressFeaturedMedia = {
  source_url?: string;
};

type WordPressTerm = {
  name?: string;
  taxonomy?: string;
};

type WordPressYoastHeadJson = {
  title?: string;
  description?: string;
  og_image?: Array<{
    url?: string;
  }>;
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
  authorName: string;
  description: string;
  coverImage: string;
  sourceLink: string;
};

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

  return value.replace(/&[a-zA-Z#0-9]+;/g, (entity) => entities[entity] ?? entity);
}

function stripHtml(html: string) {
  return decodeHtml(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

function sanitizeHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
}

function formatReadTime(html: string) {
  const words = stripHtml(html)
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return `${minutes.toString().padStart(2, "0")} Mins`;
}

export function formatBlogDate(date: string) {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));

  return formatted.replace(/ /g, "-");
}

function mapWordPressPost(post: WordPressPost): BlogPost {
  const category =
    post._embedded?.["wp:term"]
      ?.flat()
      .find((term) => term.taxonomy === "category" && term.name)?.name ?? "Blog";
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
    authorName: post._embedded?.author?.[0]?.name ?? "Growth Rocket",
    description: decodeHtml(post.yoast_head_json?.description ?? excerpt),
    coverImage: featuredImage,
    sourceLink: post.link,
  };
}

async function fetchWordPressPostsPage(
  page: number,
  extra?: Record<string, string>,
) {
  const params = new URLSearchParams({
    per_page: String(POSTS_PER_PAGE),
    page: String(page),
    _embed: "1",
    ...extra,
  });

  const response = await fetch(
    `${WORDPRESS_API_BASE}/posts?${params.toString()}`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    return { posts: [] as WordPressPost[], totalPages: 0 };
  }

  const totalPages = Number(response.headers.get("x-wp-totalpages") ?? "1");
  const data = (await response.json()) as WordPressPost[];
  return { posts: data, totalPages };
}

async function fetchWordPressPosts(query?: Record<string, string>) {
  const all: WordPressPost[] = [];
  const first = await fetchWordPressPostsPage(1, query);
  all.push(...first.posts);

  const totalPages = Math.min(first.totalPages || 1, MAX_PAGES);
  if (totalPages > 1) {
    const pages = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
    const rest = await Promise.all(
      pages.map((page) => fetchWordPressPostsPage(page, query)),
    );
    for (const r of rest) all.push(...r.posts);
  }

  return all.map(mapWordPressPost);
}

const getCachedWordPressPosts = cache(async () => fetchWordPressPosts());

export async function getAllBlogPosts() {
  return getCachedWordPressPosts();
}

export async function getBlogPostBySlug(slug: string) {
  const cachedPosts = await getCachedWordPressPosts();
  const cachedPost = cachedPosts.find((post) => post.slug === slug);
  if (cachedPost) return cachedPost;

  // Fallback: fetch directly by slug from WP API
  const params = new URLSearchParams({ slug, _embed: "1" });
  const response = await fetch(
    `${WORDPRESS_API_BASE}/posts?${params.toString()}`,
    { next: { revalidate: 3600 } },
  );
  if (!response.ok) return null;
  const data = (await response.json()) as WordPressPost[];
  if (!data.length) return null;
  return mapWordPressPost(data[0]!);
}

export async function getRelatedBlogPosts(slug: string, limit = 6) {
  const posts = await getCachedWordPressPosts();
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}

export function buildBlogPostingJsonLd(post: BlogPost, siteUrl: string) {
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title,
    description: post.description,
    image: [post.coverImage],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Person", name: post.authorName },
    publisher: {
      "@type": "Organization",
      name: "Growth Rocket",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/figma/logo.png`,
      },
    },
    articleSection: post.category,
    url,
  };
}
