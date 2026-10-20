import type { Locale } from "../i18n/config";
import DesignsCta from "./DesignsCta";
import DesignsHero from "./DesignsHero";
import TemplatesPageClient from "./TemplatesPageClient";
import {
  AnimationStyleProvider,
  type AnimationStyle,
} from "../features/FeatureReveal";

/* Scroll-reveal style for this page. See app/features/animationStyle.md.
   "stagger" — children rise, scale and un-blur in sequence.
   "simple"  — the original fade + 24px rise, whole blocks at once. */
const animationStyle: AnimationStyle = "stagger";

/**
 * `.designs-page main{display:grid;gap:14px;padding-top:14px}` — three stacked
 * folds on the page's own white, 14px apart.
 *
 * `leading-[1.65]` restates the source's `body{line-height:1.65}`. Tailwind's
 * preflight puts 1.5 on <html>, so without this every paragraph that inherits
 * its leading in the source (the card subtitles, the filter label, the closing
 * copy) would sit tighter here than in the design. Headings and the folds that
 * set their own line-height override it as usual.
 */
export default function DesignsListing({
  locale,
  category = "all",
}: {
  locale: Locale;
  category?: string;
}) {
  return (
    <AnimationStyleProvider value={animationStyle}>
      <main
        id="main"
        className="relative flex min-h-screen flex-col gap-[14px] bg-white pt-[14px] pb-[14px] text-[16px] leading-[1.65] text-[#0a0516]"
      >
        <DesignsHero locale={locale} />
        <TemplatesPageClient locale={locale} initialCategory={category} />
        <DesignsCta locale={locale} />
      </main>
    </AnimationStyleProvider>
  );
}
