import ElectricianClient from "./ElectricianClient";
import { getAllBlogPosts } from "../lib/blog-posts";

export default async function Home() {
  const posts = await getAllBlogPosts();

  return <ElectricianClient posts={posts} />;
}
