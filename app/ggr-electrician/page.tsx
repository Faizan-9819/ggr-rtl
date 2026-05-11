import type { Metadata } from "next";
import ElectricianClient from "./ElectricianClient";
import { getAllBlogPosts } from "../lib/blog-posts";

export const metadata: Metadata = {
  title: "Electrician Website & Booking System | Growth Rocket",
  description:
    "Managed websites and enquiry systems for electricians in the Netherlands. Launch fast, capture every lead, and manage bookings in one dashboard.",
  alternates: {
    canonical: "/ggr-electrician",
  },
};

export default async function Home() {
  const posts = await getAllBlogPosts();

  return <ElectricianClient posts={posts} />;
}
