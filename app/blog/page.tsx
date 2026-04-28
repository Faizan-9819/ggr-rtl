import type { Metadata } from "next";
import { getAllBlogPosts } from "../lib/blog-posts";
import BlogLandingClient from "../components/blog/BlogLandingClient";

export const metadata: Metadata = {
  title: "Blogs - Growth Rocket",
  description: "Live Growth Rocket blog posts loaded from the WordPress API.",
};

export default async function BlogLandingPage() {
  const posts = await getAllBlogPosts();
  return <BlogLandingClient posts={posts} />;
}
