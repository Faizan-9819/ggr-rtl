/* The phone / WhatsApp number shown per visitor country (from the IP, set by
   proxy.ts). To add a country, add one line with its ISO code — nothing
   else changes. */
export const PHONES = {
  NL: "+31 85 744 4176", // Netherlands, and every country not listed
  AE: "+971 558554594", // United Arab Emirates
  IN: "+91 8108270911", // India
} as const;

export type PhoneRegion = keyof typeof PHONES;
export const DEFAULT_PHONE_REGION: PhoneRegion = "NL";
/** Render order of the per-region variants; the default first. */
export const PHONE_REGIONS = [
  DEFAULT_PHONE_REGION,
  ...(Object.keys(PHONES) as PhoneRegion[]).filter((r) => r !== DEFAULT_PHONE_REGION),
];
