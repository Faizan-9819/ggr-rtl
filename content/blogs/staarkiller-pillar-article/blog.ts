import type { BlogContent, BlogTocEntry } from "@/app/lib/blog-content-types";
import HeroSection from "@/components/blogs/staarkiller-pillar-article/HeroSection";
import IntroSection from "@/components/blogs/staarkiller-pillar-article/IntroSection";
import GapSection from "@/components/blogs/staarkiller-pillar-article/GapSection";
import FundamentalsSection from "@/components/blogs/staarkiller-pillar-article/FundamentalsSection";
import WhySection from "@/components/blogs/staarkiller-pillar-article/WhySection";
import FirstCustomerSection from "@/components/blogs/staarkiller-pillar-article/FirstCustomerSection";
import StartklaarSection from "@/components/blogs/staarkiller-pillar-article/StartklaarSection";
import LaunchpadSection from "@/components/blogs/staarkiller-pillar-article/LaunchpadSection";
import FounderSection from "@/components/blogs/staarkiller-pillar-article/FounderSection";
import FaqSection from "@/components/blogs/electrician-website-cost/FaqSection";
import { getStartklaarArticleMeta, getStartklaarFaq } from "./source";

const meta = getStartklaarArticleMeta();

const toc: BlogTocEntry[] = [
  { id: "gap", label: "The gap your degree missed" },
  { id: "fundamentals", label: "More than going online" },
  { id: "why", label: "Why they never start" },
  { id: "firstcustomer", label: "First customer > first logo" },
  { id: "startklaar", label: "Five kinds of ready" },
  { id: "launchpad", label: "One system, not a pile" },
  { id: "founder", label: "You become a founder" },
  { id: "faq", label: "FAQ" },
];

const blog: BlogContent = {
  slug: "staarkiller-pillar-article",
  language: "en",
  title: meta.title,
  excerpt: meta.subtitle,
  heroImage: "/home/blog-eerste-bedrijf.jpg",
  author: { name: meta.author },
  tags: ["StartKlaar", "Business Growth"],
  category: "Business Growth",
  readingTime: "09 Mins",
  published: meta.published,
  toc,
  faq: getStartklaarFaq(),
  hero: {
    component: HeroSection,
    props: {
      eyebrow:
        '<span class="text-[var(--color-violet-42)]">StartKlaar</span><span class="px-2 text-[var(--color-slate-300)]">&middot;</span><span>Series for starters</span><span class="px-2 text-[var(--color-slate-300)]">&mdash;</span><span>Article 1</span>',
      title: meta.title,
      subtitle: meta.subtitle,
      metaDate: meta.publishedLabel,
      metaReadTime: meta.readingTime,
    },
  },
  sections: [
    { component: IntroSection },
    { component: GapSection },
    { component: FundamentalsSection },
    { component: WhySection },
    { component: FirstCustomerSection },
    { component: StartklaarSection },
    { component: LaunchpadSection },
    { component: FounderSection },
    {
      component: FaqSection,
      props: {
        heading: "Frequently asked questions",
        items: getStartklaarFaq(),
      },
    },
  ],
};

export default blog;
