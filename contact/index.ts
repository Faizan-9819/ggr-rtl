/* All contact details live here. Shared by proxy.ts, server and client code,
   so no "use client" and nothing server-only.

   Never type a phone number or a tel: / wa.me link by hand. In components use
   <PhoneNumber> / <PhoneLink> / <WhatsAppLink> (app/components/Regional.tsx),
   which show the visitor's regional number from the first paint. Legal pages
   always show CONTACT_INFO.phone, the registered company's number. */

import { DEFAULT_PHONE_REGION, PHONES, type PhoneRegion } from "./phones";

export { DEFAULT_PHONE_REGION, PHONES, PHONE_REGIONS, type PhoneRegion } from "./phones";

/** The main (Dutch) number. */
export const MAIN_PHONE = PHONES[DEFAULT_PHONE_REGION];

/** Set by proxy.ts for visitors with a regional number (1 day); absent = main number. */
export const PHONE_REGION_COOKIE = "ggr_phone_region";

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(phone: string): string {
  return `https://wa.me/${phone.replace(/[^\d]/g, "")}`;
}

export function isPhoneRegion(value: string): value is PhoneRegion {
  return Object.prototype.hasOwnProperty.call(PHONES, value);
}

/** Region to store for a country; null = the visitor gets the main number. */
export function phoneRegionForCountry(country: string): PhoneRegion | null {
  const c = country.trim().toUpperCase();
  return isPhoneRegion(c) && c !== DEFAULT_PHONE_REGION ? c : null;
}

/** Number to show for a stored region (none or unknown → main number). */
export function phoneForRegion(region: string | null | undefined): string {
  const c = region?.trim().toUpperCase();
  return c && isPhoneRegion(c) ? PHONES[c] : MAIN_PHONE;
}

export const CONTACT_INFO = {
  brand: "Growth Rocket",
  company: "Parashift Technologies B.V.",
  kvkno: "KVK Number: 42002389",
  addressLines: [
    "World Trade Center",
    "Prinses Margrietplantsoen 33",
    "2595 AM 's-Gravenhage, Netherlands",
  ],
  addressLinesNl: [
    "World Trade Center",
    "Prinses Margrietplantsoen 33",
    "2595 AM 's-Gravenhage, Nederland",
  ],
  emails: ["sales@getgrowthrocket.com", "support@getgrowthrocket.com"],
  /** The main number. Components show the visitor's via <PhoneNumber>. */
  phone: MAIN_PHONE,
  socialLinks: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/getgrowthrocket/",
    },
    {
      label: "LinkedIn",
      // The public company page. LinkedIn answers crawlers (Semrush, etc.)
      // with status 999, so audits list it as a broken link; it works for
      // visitors.
      href: "https://www.linkedin.com/company/getgrowthrocket/",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@getgrowthrocket",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/getgrowthrocket",
    },
    {
      // The main number; on the page <WhatsAppLink> swaps in the visitor's.
      label: "WhatsApp",
      href: whatsappHref(MAIN_PHONE),
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@growthrocketnederland",
    },
  ],
} as const;
