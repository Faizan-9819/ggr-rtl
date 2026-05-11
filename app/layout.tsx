import type { Metadata } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  Bricolage_Grotesque,
  Poppins,
} from "next/font/google";
import "./globals.css";
import Analytics from "./components/Analytics";
import CookieConsent from "./components/CookieConsent";
import JsonLd from "./components/JsonLd";
import LenisProvider from "./components/LenisProvider";
import StickyActions from "./components/StickyActions";
import Navbar from "./components/Navbar";
import Footer from "./components/sections/Footer";
import { detectInitialLocale } from "./i18n/detect";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { buildOrganizationSchema, buildWebsiteSchema, SITE_URL } from "./lib/seo";

const GTM_ID = "GTM-NRP9SSXD";
const GA_ID = "G-12W07KV2LM";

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

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Growth Rocket - Not just a website. A complete business system.",
  description:
    "Your website, your enquiries, and your bookings - all in one managed system. Built for small businesses who want simple, not complicated.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Growth Rocket",
    title: "Growth Rocket - Not just a website. A complete business system.",
    description:
      "Your website, your enquiries, and your bookings - all in one managed system. Built for small businesses who want simple, not complicated.",
    images: [{ url: "/figma/icons/logos/logoblack.svg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Rocket - Not just a website. A complete business system.",
    description:
      "Your website, your enquiries, and your bookings - all in one managed system. Built for small businesses who want simple, not complicated.",
    images: ["/figma/icons/logos/logoblack.svg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await detectInitialLocale();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${jakarta.variable} ${bricolage.variable} ${poppins.variable}`}
    >
      <body className="antialiased">
        <JsonLd data={buildWebsiteSchema()} />
        <JsonLd data={buildOrganizationSchema()} />
        <LanguageProvider initialLocale={locale}>
          <LenisProvider>
            <Navbar />
            {children}
            <Footer />
            <StickyActions />
            <CookieConsent />
          </LenisProvider>
        </LanguageProvider>
        <Analytics gtmId={GTM_ID} gaId={GA_ID} />
      </body>
    </html>
  );
}
