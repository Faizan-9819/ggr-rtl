import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import BlogPostView from "../../../components/blog/BlogPostView";
import { translateBlogPath } from "../../../i18n/blog-locale-slugs";
import { buildStaticBlogMetadata } from "../../../lib/blog-metadata";
import { getAllBlogEntries, urlSlugFor } from "../../../lib/blog-content";

type NlBlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

/**
 * /nl/blog/<url-slug> — every listed post in its Dutch URL. Posts without a
 * Dutch translation yet resolve under their English slug and fall back to the
 * English content (see getAllBlogEntries).
 */
export async function generateStaticParams() {
  const entries = await getAllBlogEntries("nl");
  return entries.map((entry) => ({ slug: urlSlugFor(entry) }));
}

export async function generateMetadata({
  params,
}: NlBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildStaticBlogMetadata(decodeURIComponent(slug), "nl");
}

export default async function NlBlogPostPage({ params }: NlBlogPostPageProps) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  // A translated post reached by its English slug (/nl/blog/electrician-
  // website-checklist) goes to its Dutch URL in one permanent redirect.
  const href = translateBlogPath(`/nl/blog/${decoded}`, "nl");
  if (href && href !== `/nl/blog/${decoded}`) permanentRedirect(href);
  return <BlogPostView pairingSlug={decoded} locale="nl" />;
}
