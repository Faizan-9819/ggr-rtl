import AboutPageClient from "@/components/about/AboutPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Growth Rocket | Built for Small Business Operations",
  description:
    "Learn how Growth Rocket is built by Parashift Technologies to help small businesses run clearer, simpler and more organised digital systems.",
  alternates: {
    canonical: "https://www.getgrowthrocket.com/about",
    languages: {
      en: "https://www.getgrowthrocket.com/about",
      nl: "https://www.getgrowthrocket.com/nl/",
    },
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
