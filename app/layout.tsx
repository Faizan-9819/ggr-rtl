import type { Metadata } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  Bricolage_Grotesque,
  Poppins,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Analytics from "./components/Analytics";
import CookieConsent from "./components/CookieConsent";
import JsonLd from "./components/JsonLd";
import LenisProvider from "./components/LenisProvider";
import StickyActions from "./components/StickyActions";
import WidowGuard from "./components/WidowGuard";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import CurrencyProvider from "./components/CurrencyProvider";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { DEFAULT_LOCALE } from "./i18n/config";
import { EUR_EN } from "@/pricing";
import { getEurRates } from "./lib/fx-rates";
import { BOOT_SCRIPT, VARIANT_CSS } from "./lib/visitor-boot";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  SITE_URL,
} from "./lib/seo";

const HOME_TITLE = `Small Business Website & Business Tools – ${EUR_EN.perPeriodTitle}`;

const GTM_ID = "GTM-NRP9SSXD";
const GA_ID = "G-12W07KV2LM";
const GADS_ID = "AW-18192680995";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

/* Arabic copy on the /ar homepage. Not preloaded: only /ar uses it (through
   the [dir="rtl"] rule in globals.css), so other pages never download it. */
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
  // Indexing is switched off for the whole site (see next.config.ts).
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  title: HOME_TITLE,
  description:
    "A complete online business system for small businesses: your professional website and Growth Rocket Hub, with hosting, maintenance and support handled for you.",
  alternates: {
    canonical: "/",
    languages: {
      en: `${SITE_URL}/`,
      nl: `${SITE_URL}/nl`,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Growth Rocket",
    title: HOME_TITLE,
    description:
      "A complete online business system for small businesses: your professional website and Growth Rocket Hub, with hosting, maintenance and support handled for you.",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description:
      "A complete online business system for small businesses: your professional website and Growth Rocket Hub, with hosting, maintenance and support handled for you.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLocale = DEFAULT_LOCALE;
  // EUR exchange rates for euro amounts that are not our prices (refreshed
  // twice a day; pages stay static).
  const rates = await getEurRates();

  return (
    // suppressHydrationWarning: the boot script below sets data-currency /
    // data-phone-region / data-no-monthly on <html> before React hydrates.
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${bricolage.variable} ${poppins.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Shows only the visitor's currency / phone variant, and the boot
            script marks <html> with them before <body> is painted: no flash
            of euro prices or the Dutch number. See app/lib/visitor-boot.ts. */}
        <style dangerouslySetInnerHTML={{ __html: VARIANT_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {/* No Google tag loads here: Google Tag Manager, GA4 and the Google
            Ads tag load from <Analytics> only after the visitor consents
            (Cookie Policy §2). */}
        <JsonLd data={buildWebsiteSchema()} />
        <JsonLd data={buildOrganizationSchema()} />
        <LanguageProvider initialLocale={initialLocale}>
          <CurrencyProvider rates={rates}>
            <LenisProvider>
              <Navbar />
              {children}
              <SiteFooter />
              <StickyActions />
              <CookieConsent />
            </LenisProvider>
          </CurrencyProvider>
        </LanguageProvider>
        <Analytics gtmId={GTM_ID} gaId={GA_ID} gadsId={GADS_ID} />
        {/* Vercel Web Analytics: cookieless page views, served from
            /_vercel/insights on our own domain. */}
        <VercelAnalytics />
        <WidowGuard />
      </body>
    </html>
  );
}
