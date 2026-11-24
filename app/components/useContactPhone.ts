"use client";

import { useSyncExternalStore } from "react";
import { CONTACT_INFO, PHONE_REGION_COOKIE, phoneForRegion } from "@/contact";
import { readCookie } from "../lib/currency";

/* The cookie only changes with a page request: nothing to subscribe to. */
const subscribe = () => () => {};
const getSnapshot = () => phoneForRegion(readCookie(PHONE_REGION_COOKIE));
/* Static HTML carries the main number. */
const getServerSnapshot = () => CONTACT_INFO.phone;

/**
 * The visitor's phone number: the main number on the server and during
 * hydration, the regional one after mount. Use it for behaviour and
 * attributes (an input placeholder, analytics); visible numbers and links
 * render with <PhoneNumber> / <PhoneLink> / <WhatsAppLink>, which are right
 * from the first paint.
 */
export function useContactPhone(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
