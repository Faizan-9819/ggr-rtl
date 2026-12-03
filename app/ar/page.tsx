import type { Metadata } from "next";
import Home2Client from "../home2/Home2Client";
import type { AnimationStyle } from "../features/FeatureReveal";
import { getHomeBlogPosts } from "../lib/blog-posts";
import { EUR_EN } from "@/pricing";

/* The AR homepage: the English homepage laid out right-to-left, opened from
   the navbar's language switcher (AR). There is no Arabic copy yet, so it
   isn't indexed and points search engines at the English page. */
const animationStyle: AnimationStyle = "stagger";

export const metadata: Metadata = {
  title: `Small Business Website & Business Tools – ${EUR_EN.perPeriodTitle}`,
  description:
    "A complete online business system for small businesses: your professional website and Growth Rocket Hub, with hosting, maintenance and support handled for you.",
  alternates: {
    canonical: "https://www.getgrowthrocket.com/",
  },
  robots: { index: false, follow: true },
};

export default async function ArHomePage() {
  const blogPosts = await getHomeBlogPosts();
  return (
    <Home2Client
      animationStyle={animationStyle}
      blogPosts={blogPosts}
      dir="rtl"
    />
  );
}
