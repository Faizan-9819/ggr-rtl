import ELPPageClient from "../components/elp/ELPPageClient";
import { detectInitialLocale } from "../i18n/detect";
import { getAllBlogPosts } from "../lib/blog-posts";

export default async function ElectricianLandingPage() {
  const posts = await getAllBlogPosts();
  const relatedPosts = posts.slice(0, 6);
  const locale = await detectInitialLocale();

  return <ELPPageClient relatedPosts={relatedPosts} locale={locale} />;
}
