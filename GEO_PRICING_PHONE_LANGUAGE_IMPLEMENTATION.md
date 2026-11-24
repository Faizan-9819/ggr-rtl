# Implementation guide: IP-based pricing, regional phone numbers and browser-language redirect

This guide describes three features built in the staging project (Next.js 16, App Router, hosted on Vercel) so they can be rebuilt in the production project:

1. **IP-based pricing**: visitors see prices in their own currency (EUR / GBP / USD / INR), based on the country of their IP address.
2. **Regional phone numbers**: visitors see a phone / WhatsApp number for their country (NL / AE / IN), based on the same IP country.
3. **Browser-language redirect**: on a first visit, a visitor whose browser prefers Dutch is sent to the `/nl` version of the page. After that, their own choice (the language switch) always wins.

All three are decided in **one place**: the Next.js proxy (`proxy.ts`, the file that used to be called `middleware.ts`). The proxy runs on every page request, works out the visitor's country and language, and stores the answer in cookies. The pages themselves stay **static** (rendered in EUR, with the Dutch main number, in English or Dutch by URL). After the page loads in the browser, small client components read the cookies and swap in the visitor's prices and phone number.

> **Next.js 16 note:** in this version the middleware file is `proxy.ts` at the project root and it exports a function named `proxy` (not `middleware`). Check `node_modules/next/dist/docs/` in the production project if it runs a different version.

---

## 1. Overview

```
Request ──► proxy.ts
             │  country  = ?country=XX override cookie  ||  x-vercel-ip-country header
             │  language = /nl in URL  ||  NEXT_LOCALE cookie  ||  Accept-Language header
             │
             ├─ Sets cookie ggr_currency      (EUR | GBP | USD | INR)        1 day
             ├─ Sets cookie ggr_phone_region  (AE | IN, absent = main number) 1 day
             ├─ Sets cookie NEXT_LOCALE       (en | nl)                       1 year
             └─ Redirects to /nl/... on first visit if browser prefers Dutch
                    │
                    ▼
Static page (EUR prices, NL main number, EN or NL copy by URL)
                    │  after hydration
                    ▼
CurrencyProvider   reads ggr_currency     → rewrites prices on the page
useContactPhone()  reads ggr_phone_region → shows regional number
LanguageProvider   reads the URL          → sets <html lang>, writes NEXT_LOCALE on switch
```

**Why cookies plus client swap instead of rendering per country on the server:** reading headers or cookies in a page makes it dynamic (no static/ISR caching), and Google always crawls from the US. With this approach every page stays static and cacheable, and search engines always see the EUR copy.

### Cookies

| Cookie             | Values                    | Set by                  | Lifetime        | Purpose                                         |
| ------------------ | ------------------------- | ----------------------- | --------------- | ----------------------------------------------- |
| `ggr_currency`     | `EUR` `GBP` `USD` `INR`   | proxy                   | 1 day           | Currency to show prices in                      |
| `ggr_phone_region` | `AE` `IN` (absent = main) | proxy                   | 1 day           | Which phone number to show                      |
| `ggr_country`      | ISO code, e.g. `GB`       | proxy (from `?country=`) | browser session | Testing override, wins over the IP country     |
| `NEXT_LOCALE`      | `en` `nl`                 | proxy + language switch | 1 year          | Visitor's language choice                       |

All cookies: `path=/`, `SameSite=Lax`, not `HttpOnly` (the client must read them).

> These are functional cookies. If production has a cookie banner / policy, list them there as strictly necessary / functional.

### Country source

Vercel adds the `x-vercel-ip-country` request header (ISO 3166-1 alpha-2, e.g. `NL`, `GB`) on every request. **If production is not on Vercel**, swap this for your host's equivalent:

| Host        | Header                    |
| ----------- | ------------------------- |
| Vercel      | `x-vercel-ip-country`     |
| Cloudflare  | `cf-ipcountry`            |
| AWS CloudFront | `cloudfront-viewer-country` |
| Netlify     | `x-country` (or `context.geo.country` in edge functions) |

No header (localhost, unknown) → EUR and the main phone number.

---

## 2. File layout

```
proxy.ts                         # decides currency, phone region, language
pricing/                         # ALL prices live here
  types.ts                       # Pricing type
  eur.ts gbp.ts usd.ts inr.ts    # one file per currency
  view.ts                        # derived figures + formatting + fillPrices
  phrases.ts                     # price phrases ("€69 per month or €690 per year")
  index.ts                       # PRICING map, EUR_EN / EUR_NL, swap tables
contact/                         # ALL contact details live here
  phones.ts                      # phone number per country
  index.ts                       # CONTACT_INFO, phoneHref, whatsappHref, cookie helpers
app/lib/currency.ts              # country → currency mapping, cookie names
app/lib/fx-rates.ts              # daily EUR exchange rates (for non-our-price figures)
app/lib/currency-dom.ts          # rewrites € amounts in page text
app/components/CurrencyProvider.tsx
app/components/useContactPhone.ts
app/i18n/config.ts               # locales, cookie name
app/i18n/LanguageProvider.tsx    # locale context, language switch
app/i18n/locale-href.ts          # EN ↔ NL URL mapping
app/layout.tsx                   # wires the providers
app/globals.css                  # hides [data-monthly-only] for yearly-only currencies
```

The `@/` import alias points at the project root (`tsconfig.json` → `"paths": { "@/*": ["./*"] }`).

---

## 3. Feature 1: IP-based pricing

### 3.1 Rules

| Visitor country                                                   | Currency | Prices                                           |
| ----------------------------------------------------------------- | -------- | ------------------------------------------------ |
| Europe except UK (NL, DE, BE, FR, …)                              | € EUR    | €69/mo (was €99), €690/yr (was €990), €290 onboarding, launch offer €490/yr for first 100 customers, 2 years |
| UK, Guernsey, Jersey, Isle of Man, Gibraltar (`GB UK GG JE IM GI`) | £ GBP    | £69/mo, £690/yr, £290 onboarding, no offer       |
| India (`IN`)                                                      | ₹ INR    | **yearly only**: ₹65,000/yr, ₹19,000 onboarding, no offer |
| Everyone else                                                     | $ USD    | $75/mo, $750/yr, $290 onboarding, no offer       |
| Unknown / no header                                               | € EUR    |                                                  |

Confirm the current numbers with the business before going live. They are all in `pricing/*.ts`.

### 3.2 Price data (`pricing/`)

`pricing/types.ts`

```ts
export type CurrencyCode = "EUR" | "GBP" | "INR" | "USD";
export type PriceLocale = "en" | "nl";

export type Pricing = {
  currency: CurrencyCode;
  symbol: string;                                   // "€"
  monthly: { price: number; was?: number } | null;  // null = yearly billing only
  yearly: { price: number; was?: number };
  onboarding: number;                               // one-time fee
  launchOffer: { yearly: number; customers: number; years: number } | null;
};
```

`pricing/eur.ts` (the other three follow the same shape)

```ts
export const EUR: Pricing = {
  currency: "EUR",
  symbol: "€",
  monthly: { price: 69, was: 99 },
  yearly: { price: 690, was: 990 },
  onboarding: 290,
  launchOffer: { yearly: 490, customers: 100, years: 2 },
};

// gbp.ts: { currency: "GBP", symbol: "£", monthly: { price: 69 }, yearly: { price: 690 }, onboarding: 290, launchOffer: null }
// usd.ts: { currency: "USD", symbol: "$", monthly: { price: 75 }, yearly: { price: 750 }, onboarding: 290, launchOffer: null }
// inr.ts: { currency: "INR", symbol: "₹", monthly: null,          yearly: { price: 65000 }, onboarding: 19000, launchOffer: null }
```

**EUR must have every field** (monthly, `was` prices, launch offer), because the site copy is written in euros and quotes all of them. `pricing/index.ts` throws at build time if one is missing.

`pricing/index.ts` exports `PRICING = { EUR, GBP, USD, INR }`.

### 3.3 Derived figures and formatting (`pricing/view.ts`)

Copy quotes more than the four base numbers. These are computed, never typed:

| Token            | Formula                                   | EUR example |
| ---------------- | ----------------------------------------- | ----------- |
| `monthly`        | monthly.price                             | €69         |
| `monthlyWas`     | monthly.was                               | €99         |
| `yearly`         | yearly.price                              | €690        |
| `yearlyWas`      | yearly.was                                | €990        |
| `onboarding`     | onboarding                                | €290        |
| `yearlyPerMonth` | yearly / 12                               | €57.50      |
| `twelveMonthly`  | monthly × 12                              | €828        |
| `annualSaving`   | monthly × 12 − yearly                     | €138        |
| `savingPercent`  | annualSaving / twelveMonthly              | 17%         |
| `firstYear`      | yearly + onboarding                       | €980        |
| `threeYears`     | monthly × 36 (or yearly × 3 if no monthly) | €2,484     |
| `offerYearly`    | launchOffer.yearly                        | €490        |
| `offerPerMonth`  | offerYearly / 12                          | €40.83      |
| `offerSaving`    | monthly × 12 − offerYearly                | €338        |
| `offerCustomers` | launchOffer.customers                     | 100         |
| `offerYears`     | launchOffer.years as a word               | two / twee  |
| `offerFromYear`  | years + 1 as a word                       | three / derde |

A figure the currency doesn't have is `null` (INR: no monthly → no `monthly`, `yearlyPerMonth`, `annualSaving`, …; GBP/USD/INR: no offer figures).

Formatting rules (`formatMoney`):
- Symbol before the amount: `€690`, `£690`, `$750`, `₹65,000`.
- Whole amounts show no decimals; otherwise 2 decimals.
- English uses `en-GB` grouping (`€2,484`, `€57.50`), Dutch uses `nl-NL` (`€2.484`, `€57,50`).
- INR always rounds to whole rupees and uses `en-IN` grouping (`₹1,00,000`).

`priceView(pricing, locale)` returns all tokens as formatted strings.

`fillPrices(template, view)` fills `"{token}"` placeholders, e.g. `"Save {annualSaving} a year"`. **It returns `null` if the line uses a token the currency doesn't have**, and the caller then hides that line. Unknown tokens throw (catches typos).

### 3.4 Price phrases (`pricing/phrases.ts`)

Some sentences change shape, not just numbers, when a currency has no monthly billing. Each phrase is a function of the price view, per language:

```ts
export const PHRASES = {
  perPeriod: {
    en: (v) => (v.monthly ? `${v.monthly} per month` : `${v.yearly} per year`),
    nl: (v) => (v.monthly ? `${v.monthly} per maand` : `${v.yearly} per jaar`),
  },
  monthlyOrYearly: {
    en: (v) => v.monthly ? `${v.monthly} per month or ${v.yearly} per year` : `${v.yearly} per year`,
    nl: (v) => v.monthly ? `${v.monthly} per maand of ${v.yearly} per jaar` : `${v.yearly} per jaar`,
  },
  // perPeriodTitle ("From €69/Month"), perPeriodShort ("€69/mo"), yearlyOrMonthly, …
  // A sentence that only makes sense with monthly billing returns "" when !v.monthly.
  // Such removable sentences start with their own leading space so surrounding text stays tidy.
};
```

Copy authors write with the EUR versions:

```ts
import { EUR_EN, EUR_NL } from "@/pricing";

const text = `Growth Rocket costs ${EUR_EN.monthlyOrYearly}, plus a ${EUR_EN.onboarding} one-time onboarding fee.`;
```

`EUR_EN` / `EUR_NL` hold every token and every phrase as a string, built from `eur.ts`. **Rule for the whole codebase: never type a `€` price by hand; always use `EUR_EN` / `EUR_NL`.** That way a price change is one edit.

### 3.5 Country → currency (`app/lib/currency.ts`)

Shared by the proxy and the client, so no server-only imports here.

```ts
export const CURRENCY_COOKIE = "ggr_currency";
export const COUNTRY_OVERRIDE_COOKIE = "ggr_country";

export const FALLBACK_RATES = { GBP: 0.84, INR: 104, USD: 1.1 }; // used if live rates fail

const GBP_COUNTRIES = new Set(["GB", "UK", "GG", "JE", "IM", "GI"]);
const EUR_COUNTRIES = new Set([
  "AD","AL","AT","AX","BA","BE","BG","BY","CH","CY","CZ","DE","DK","EE","ES","FI",
  "FO","FR","GR","HR","HU","IE","IS","IT","LI","LT","LU","LV","MC","MD","ME","MK",
  "MT","NL","NO","PL","PT","RO","RS","RU","SE","SI","SK","SM","UA","VA","XK",
]);

export function currencyForCountry(country: string): CurrencyCode {
  const c = country.trim().toUpperCase();
  if (GBP_COUNTRIES.has(c)) return "GBP";
  if (c === "IN") return "INR";
  if (EUR_COUNTRIES.has(c)) return "EUR";
  return "USD";
}

export function isCurrencyCode(v: unknown): v is CurrencyCode {
  return ["EUR", "GBP", "INR", "USD"].includes(v as string);
}
```

### 3.6 Proxy: setting the currency cookie

```ts
const ONE_DAY = 60 * 60 * 24;

function setCurrency(request: NextRequest, response: NextResponse) {
  // ?country=GB for testing; ?country=auto clears it
  const param = request.nextUrl.searchParams.get("country")?.trim().toUpperCase();
  let override = request.cookies.get(COUNTRY_OVERRIDE_COOKIE)?.value;
  if (param === "AUTO") {
    response.cookies.delete(COUNTRY_OVERRIDE_COOKIE);
    override = undefined;
  } else if (param && /^[A-Z]{2}$/.test(param)) {
    response.cookies.set(COUNTRY_OVERRIDE_COOKIE, param, { path: "/", sameSite: "lax" }); // session cookie
    override = param;
  }

  const country = override ?? request.headers.get("x-vercel-ip-country");
  const currency = country ? currencyForCountry(country) : "EUR";
  if (request.cookies.get(CURRENCY_COOKIE)?.value !== currency) {
    response.cookies.set(CURRENCY_COOKIE, currency, { path: "/", maxAge: ONE_DAY, sameSite: "lax" });
  }

  // phone region: see section 4.3
}
```

The full proxy (with the language part) is in section 5.4.

### 3.7 Exchange rates (`app/lib/fx-rates.ts`)

Only used for euro amounts on the page that are **not our prices** (e.g. a blog post quoting "freelancers charge €1,500–3,000"). Our own prices always come from `pricing/*.ts`, never from a rate.

```ts
const RATES_URL = "https://api.frankfurter.dev/v1/latest?base=EUR&symbols=GBP,INR,USD"; // ECB rates, free, no key

export async function getEurRates(): Promise<EurRates> {
  try {
    const res = await fetch(RATES_URL, {
      next: { revalidate: 60 * 60 * 12 },     // refresh twice a day
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return FALLBACK_RATES;
    const data = await res.json();
    const rates = { ...FALLBACK_RATES };
    for (const code of Object.keys(rates)) {
      const v = data.rates?.[code];
      if (typeof v === "number" && Number.isFinite(v) && v > 0) rates[code] = v;
    }
    return rates;
  } catch {
    return FALLBACK_RATES;
  }
}
```

Called once in the root layout and passed to `CurrencyProvider`.

### 3.8 Showing the prices on the client

There are **two mechanisms**, used together.

#### A. Components that build price lines themselves (pricing cards, price blocks)

Use `usePriceView(locale)` + `fillPrices`:

```tsx
"use client";
import { usePriceView } from "@/app/components/CurrencyProvider";
import { fillPrices } from "@/pricing";

export function BillingCard({ locale }: { locale: "en" | "nl" }) {
  const view = usePriceView(locale);
  const fill = (line: string) => fillPrices(line, view);

  return (
    <div>
      <p>{view.monthly ?? view.yearly}</p>
      {view.hasMonthly && <BillingToggle />}           {/* no monthly/yearly switch for INR */}
      {view.yearlyWas && <s>{view.yearlyWas}</s>}      {/* struck-through price only if set */}
      {[ "Save {annualSaving} a year", "{onboarding} one-time onboarding" ]
        .map(fill)
        .filter(Boolean)                               // drops lines the currency can't fill
        .map((l) => <p key={l}>{l}</p>)}
    </div>
  );
}
```

`usePriceView` returns EUR on the server and during hydration (so the HTML matches), then the visitor's currency after mount.

#### B. Everything else (page copy, FAQs, blog posts, page title)

`CurrencyProvider` rewrites the page text in the browser after hydration. For EUR visitors it does nothing.

```tsx
"use client";
const EUR_INFO = { code: "EUR", symbol: "€", rate: 1, pricing: PRICING.EUR };
const CurrencyContext = createContext(EUR_INFO);

export const useCurrency = () => useContext(CurrencyContext);
export function usePriceView(locale: PriceLocale) {
  const { pricing } = useCurrency();
  return useMemo(() => priceView(pricing, locale), [pricing, locale]);
}

export default function CurrencyProvider({ rates, children }) {
  const [info, setInfo] = useState(EUR_INFO);

  useEffect(() => {
    const code = readCookie(CURRENCY_COOKIE);
    if (!isCurrencyCode(code) || code === "EUR") return;
    const pricing = PRICING[code];
    setInfo({ code, symbol: pricing.symbol, rate: rates[code], pricing });

    const html = document.documentElement;
    html.dataset.currency = code;
    if (!pricing.monthly) html.dataset.noMonthly = "";   // hides [data-monthly-only]

    const converter = createConverter(code, rates[code], () => (html.lang === "nl" ? "nl" : "en"));
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "childList") r.addedNodes.forEach((n) => converter.convertTree(n));
        else converter.convertTree(r.target);
      }
      observer.takeRecords();                            // ignore our own edits
    });

    // setTimeout 0 = after hydration, so React's first render matches the server HTML
    const start = setTimeout(() => {
      converter.convertTree(document.body);
      const title = document.querySelector("title");
      if (title) converter.convertTree(title);
      observer.observe(html, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ["aria-label", "title", "alt", "placeholder"],
      });
    }, 0);

    return () => { clearTimeout(start); observer.disconnect(); delete html.dataset.currency; delete html.dataset.noMonthly; };
  }, [rates]);

  return <CurrencyContext.Provider value={info}>{children}</CurrencyContext.Provider>;
}
```

The MutationObserver keeps converting new content (client-side navigation, accordions opening, tab switches, title changes).

#### The text converter (`app/lib/currency-dom.ts`)

For each text node (and `aria-label`, `title`, `alt`, `placeholder` attributes), three passes:

1. **Phrases**: every EUR phrase from `phrases.ts` (both languages) is replaced by the same phrase built from the visitor's pricing. Longest phrases first. This is how INR visitors lose "€69 per month or €690 per year" → "₹65,000 per year", and monthly-only sentences become empty.
2. **Our figures**: a lone euro amount that equals one of our EUR figures (`€690`, `€57.50`, `€2,484`) becomes the matching figure in the visitor's currency (from `priceAmounts`). If two different tokens share the same euro value but map to different foreign values, neither is converted (ambiguous).
3. **Other amounts**: any other `€` amount converts at the day's rate and is rounded to a whole number.

Details it handles:
- Formats: `€490`, `€ 290`, `€40.83`, `€40,83`, `€1,500`, `€1.500`. Rule: a final group of 3 digits = thousands separator, 1–2 digits = decimals.
- Ranges: `€20–45`, `€20 - 45`, `€20 to 45`, `€20 tot 45` (both ends converted).
- `€5k` style: keeps one decimal (`£4.2k`).
- JSX like `€{price}` renders as two text nodes (`"€"`, `"490"`); the converter joins them.
- A lone `€` (e.g. an input label) just gets the new symbol.
- Skipped: `script`, `style`, `noscript`, `textarea`, `code`, `pre`, form fields, `contenteditable`, and anything inside an element with **`data-no-currency`** (use this for amounts that must stay in euros, e.g. legal text quoting fixed EUR amounts).

The production project can copy `app/lib/currency-dom.ts` as is; it has no dependencies besides `@/pricing`.

#### C. Hiding monthly-only blocks (`app/globals.css`)

```css
html[data-no-monthly] [data-monthly-only] {
  display: none !important;
}
```

Put `data-monthly-only` on any block that only makes sense with monthly billing (e.g. a "monthly vs yearly" FAQ item).

### 3.9 Wiring in the root layout

```tsx
// app/layout.tsx
import CurrencyProvider from "./components/CurrencyProvider";
import { getEurRates } from "./lib/fx-rates";
import { LanguageProvider } from "./i18n/LanguageProvider";

export default async function RootLayout({ children }) {
  const rates = await getEurRates();
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider initialLocale="en">
          <CurrencyProvider rates={rates}>
            {/* Navbar, children, Footer, … */}
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` is needed on `<html>`/`<body>` because the provider changes `data-*` attributes and text after load.

### 3.10 SEO notes

- Server HTML always contains EUR prices, so Google (which crawls from the US) indexes the EUR copy. That is intended: EUR is the main market.
- Structured data (`Offer`/`Product` JSON-LD) should use EUR from `pricing/eur.ts`.
- Do not use the visitor's currency in `generateMetadata`; titles are converted client-side by the provider.

---

## 4. Feature 2: Regional phone numbers

### 4.1 Rules

| Visitor country           | Number shown     |
| ------------------------- | ---------------- |
| Netherlands (and default) | +31 85 744 4176  |
| United Arab Emirates (AE) | +971 558554594   |
| India (IN)                | +91 8108270911   |
| Any other country         | +31 85 744 4176  |

The same number is used for calls (`tel:`) and WhatsApp (`wa.me`). Legal pages (imprint, privacy policy, terms) **always** show the main NL number, as it is the registered company's number.

### 4.2 Data (`contact/phones.ts` and `contact/index.ts`)

```ts
// contact/phones.ts
export const PHONES = {
  NL: "+31 85 744 4176", // Netherlands, also everyone not listed
  AE: "+971 558554594",  // United Arab Emirates
  IN: "+91 8108270911",  // India
} as const;

export type PhoneRegion = keyof typeof PHONES;
export const DEFAULT_PHONE_REGION: PhoneRegion = "NL";
```

To add a country, add one line with its ISO code (e.g. `DE: "+49 …"`). Nothing else changes.

```ts
// contact/index.ts   (shared by proxy, server and client: no "use client", nothing server-only)
export const MAIN_PHONE = PHONES[DEFAULT_PHONE_REGION];
export const PHONE_REGION_COOKIE = "ggr_phone_region";

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/[^\d]/g, "")}`;

const isPhoneRegion = (v: string): v is PhoneRegion =>
  Object.prototype.hasOwnProperty.call(PHONES, v);

/** Region to store for a country; null = gets the main number. */
export function phoneRegionForCountry(country: string): PhoneRegion | null {
  const c = country.trim().toUpperCase();
  return isPhoneRegion(c) && c !== DEFAULT_PHONE_REGION ? c : null;
}

/** Number to show for a stored region (none → main number). */
export function phoneForRegion(region: string | null | undefined): string {
  const c = region?.trim().toUpperCase();
  return c && isPhoneRegion(c) ? PHONES[c] : MAIN_PHONE;
}

export const CONTACT_INFO = {
  // brand, company, address, emails, social links …
  phone: MAIN_PHONE, // the main number; components use useContactPhone() for the visitor's
} as const;
```

**Rule for the whole codebase: never type a phone number or a `tel:` / `wa.me` link by hand.** Use `useContactPhone()` + `phoneHref()` / `whatsappHref()` (or `CONTACT_INFO.phone` on legal pages).

### 4.3 Proxy: setting the phone cookie

Inside the same `setCurrency` function, using the same `country` (so `?country=` testing works for both):

```ts
const phoneRegion = country ? phoneRegionForCountry(country) : null;
const stored = request.cookies.get(PHONE_REGION_COOKIE)?.value;
if (phoneRegion && stored !== phoneRegion) {
  response.cookies.set(PHONE_REGION_COOKIE, phoneRegion, { path: "/", maxAge: ONE_DAY, sameSite: "lax" });
} else if (!phoneRegion && stored) {
  response.cookies.delete(PHONE_REGION_COOKIE);
}
```

### 4.4 Client hook (`app/components/useContactPhone.ts`)

```ts
"use client";
import { useSyncExternalStore } from "react";
import { CONTACT_INFO, PHONE_REGION_COOKIE, phoneForRegion } from "@/contact";

function readPhoneRegion() {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${PHONE_REGION_COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : null;
}

const subscribe = () => () => {};                       // cookie only changes on a page request
const getSnapshot = () => phoneForRegion(readPhoneRegion());
const getServerSnapshot = () => CONTACT_INFO.phone;     // static HTML = main number

export function useContactPhone(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

Usage:

```tsx
const phone = useContactPhone();
<a href={phoneHref(phone)}>{phone}</a>
<a href={whatsappHref(phone)}>WhatsApp</a>
```

Places it is used in staging: navbar, footer, contact page, contact CTA, sticky WhatsApp button, cookie banner, lead enquiry form, pricing FAQ. Server-only places (legal pages, `llms.txt` route) use `CONTACT_INFO.phone`.

---

## 5. Feature 3: Browser-language redirect (EN / NL)

### 5.1 Rules

- English lives at `/…`, Dutch at `/nl/…` (some pages have translated slugs, e.g. `/pricing` ↔ `/nl/prijzen`, `/about` ↔ `/nl/over-ons`).
- **First visit only** (no `NEXT_LOCALE` cookie): if the browser's `Accept-Language` prefers Dutch over English, redirect to the Dutch URL of the same page.
- Visiting any `/nl/…` URL sets `NEXT_LOCALE=nl`. Visiting an EN URL sets `NEXT_LOCALE=en`.
- Once the cookie exists, **never redirect again**. The visitor's choice (via the language switch or by visiting a URL) is respected. This also means a Dutch speaker who clicks "EN" stays on English.
- Language is **not** based on IP. A Dutch IP with an English browser sees English. (Currency and phone are IP-based; language is browser-based.)
- Search engine bots usually send no `Accept-Language` (or English) and no cookies, so they are never redirected and can crawl both versions. Use `hreflang` alternates in metadata so Google links the two.

### 5.2 Config (`app/i18n/config.ts`)

```ts
export const SUPPORTED_LOCALES = ["en", "nl"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";
export type Translation = { en: string; nl: string };
```

### 5.3 Accept-Language parsing

Sort the languages by `q` weight, return the first that is `nl*` or `en*`:

```ts
function parseAcceptLanguage(header: string | null): "en" | "nl" | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    if (tag.startsWith("nl")) return "nl";
    if (tag.startsWith("en")) return "en";
  }
  return null;
}
```

Examples: `nl-NL,nl;q=0.9,en;q=0.8` → `nl`. `en-US,en;q=0.9,nl;q=0.5` → `en`. `de-DE,de` → `null` (stay on English).

### 5.4 The full proxy (`proxy.ts`)

This is the staging proxy minus the staging-only host routing (legal subdomain) and the designs-section redirect. Add those back if production has them.

```ts
import { NextResponse, type NextRequest } from "next/server";
import { localizedHref } from "./app/i18n/locale-href";
import { COUNTRY_OVERRIDE_COOKIE, CURRENCY_COOKIE, currencyForCountry } from "./app/lib/currency";
import { PHONE_REGION_COOKIE, phoneRegionForCountry } from "./contact";

const LOCALE_COOKIE = "NEXT_LOCALE";
const NL_PREFIX = "/nl";
const ONE_YEAR = 60 * 60 * 24 * 365;
const ONE_DAY = 60 * 60 * 24;

// EN pages with no NL version yet: serve the EN page under the /nl URL instead of a 404.
const NL_FALLBACK_TO_EN_EXACT: string[] = ["/dpa"];

// Fixed files: no language handling.
const ROOT_FILES = new Set(["/sitemap.xml", "/robots.txt", "/llms.txt"]);

function route(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  if (ROOT_FILES.has(pathname)) return NextResponse.next();

  const isNl = pathname === NL_PREFIX || pathname.startsWith(`${NL_PREFIX}/`);

  // ---- Dutch URL: mark as NL, remember the choice ----
  if (isNl) {
    const enPath = pathname.slice(NL_PREFIX.length) || "/";
    const headers = new Headers(request.headers);
    headers.set("x-locale", "nl");
    headers.set("x-pathname", pathname);

    const response = NL_FALLBACK_TO_EN_EXACT.includes(enPath)
      ? NextResponse.rewrite(new URL(`${enPath}${search}`, request.url), { request: { headers } })
      : NextResponse.next({ request: { headers } });

    response.cookies.set(LOCALE_COOKIE, "nl", { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return response;
  }

  // ---- English URL ----
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const browserLocale = parseAcceptLanguage(request.headers.get("accept-language"));

  // First visit only: Dutch browser → Dutch page (same page, translated slug, query kept)
  if (!cookieLocale && browserLocale === "nl") {
    const url = request.nextUrl.clone();
    url.pathname = localizedHref(pathname, "nl");
    url.search = search;
    return NextResponse.redirect(url); // 307, temporary: depends on the visitor
  }

  const headers = new Headers(request.headers);
  headers.set("x-locale", "en");
  headers.set("x-pathname", pathname);
  const response = NextResponse.next({ request: { headers } });
  if (cookieLocale !== "en") {
    response.cookies.set(LOCALE_COOKIE, "en", { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
  }
  return response;
}

export function proxy(request: NextRequest) {
  const response = route(request);
  setCurrency(request, response);   // section 3.6 + 4.3; also runs on redirects so cookies are ready
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|_vercel|favicon.ico).*)"],
};

// parseAcceptLanguage: section 5.3
// setCurrency:         sections 3.6 and 4.3
```

Notes:
- The redirect is a **temporary** (307) redirect, never 301/308, because it depends on the visitor.
- The redirect uses the same EN → NL URL mapping as every link (`localizedHref`), so it lands on the final Dutch URL in one hop.
- `x-locale` / `x-pathname` request headers are available to server components via `headers()` if needed, but reading them makes a page dynamic; staging pages take the locale from the URL instead.
- Exclude `/_vercel` (Vercel Analytics) and `api` from the matcher.

### 5.5 EN ↔ NL URL mapping (`app/i18n/locale-href.ts`)

```ts
const NL_SLUG_MAP: Record<string, string> = {
  "/pricing": "/prijzen",
  "/about": "/over-ons",
  "/features": "/functies",
  "/partner-network": "/partnernetwerk",
  "/industry/website-for-electricians": "/branche/website-voor-elektriciens",
  // … one line per page whose slug differs
};
const EN_SLUG_MAP = Object.fromEntries(Object.entries(NL_SLUG_MAP).map(([en, nl]) => [nl, en]));

export function stripLocalePrefix(p: string) {
  if (p === "/nl") return "/";
  return p.startsWith("/nl/") ? p.slice(3) || "/" : p;
}

export function localizedHref(href: string, locale: Locale): string {
  if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) return href;

  // translate the path only; keep ?query and #hash
  const cut = href.search(/[?#]/);
  if (cut > 0) return localizedHref(href.slice(0, cut), locale) + href.slice(cut);

  // (staging also translates blog, offers and designs slugs here)

  if (locale === "en") {
    const stripped = stripLocalePrefix(href);
    return EN_SLUG_MAP[stripped] ?? stripped;
  }
  if (!href.startsWith("/")) return href;
  if (href === "/") return "/nl";
  if (href === "/nl" || href.startsWith("/nl/")) return href;
  return `/nl${NL_SLUG_MAP[href] ?? href}`;
}
```

Use `localizedHref` for every internal link (staging wraps it in a `LocaleLink` component) and for the language switch target. Old NL slugs should 308-redirect to the current ones in `next.config.ts` `redirects()`.

### 5.6 Language context and switch (`app/i18n/LanguageProvider.tsx`)

```tsx
"use client";
function pathLocale(p: string | null): Locale {
  return p === "/nl" || p?.startsWith("/nl/") ? "nl" : "en";
}

// /nl URLs that the proxy serves from an EN page (NL_FALLBACK_TO_EN): hydrate on initialLocale
const NL_REWRITES = new Set(["/nl/dpa"]);

export function LanguageProvider({ initialLocale, children }) {
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<Locale>(() =>
    pathname && !NL_REWRITES.has(pathname) ? pathLocale(pathname) : initialLocale,
  );

  useEffect(() => {
    const next = pathLocale(pathname);
    setLocaleState(next);
    document.documentElement.lang = next;     // CurrencyProvider reads this for number format
  }, [pathname]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    document.documentElement.lang = next;
  }, []);

  const t = useCallback((e: Translation) => e[locale] ?? e.en, [locale]);
  return <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>;
}
```

Language switch in the navbar:

```tsx
const { locale, setLocale } = useLanguage();
const pathname = usePathname();
const target = locale === "nl" ? "en" : "nl";

<Link href={localizedHref(pathname, target)} onClick={() => setLocale(target)}>
  {target.toUpperCase()}
</Link>
```

Writing the cookie on click matters: it is what stops the proxy from redirecting a Dutch-browser visitor back to `/nl` after they chose English.

### 5.7 Metadata / hreflang

Each EN page and its NL twin should declare each other:

```ts
export const metadata = {
  alternates: {
    canonical: "https://www.example.com/pricing",
    languages: {
      en: "https://www.example.com/pricing",
      nl: "https://www.example.com/nl/prijzen",
      "x-default": "https://www.example.com/pricing",
    },
  },
};
```

---

## 6. Testing

### Manual, any environment

Add `?country=XX` to any URL. It sticks for the browser session; `?country=auto` goes back to the real IP.

| URL                 | Expected currency | Expected phone   | Notes                                    |
| ------------------- | ----------------- | ---------------- | ---------------------------------------- |
| `/pricing?country=NL` | € (€69/mo, €690/yr, launch offer) | +31 85 744 4176 |                         |
| `/pricing?country=DE` | €                 | +31 85 744 4176  |                                          |
| `/pricing?country=GB` | £69 / £690, no struck prices, no offer | +31 85 744 4176 |                    |
| `/pricing?country=US` | $75 / $750        | +31 85 744 4176  |                                          |
| `/pricing?country=AE` | $75 / $750        | +971 558554594   |                                          |
| `/pricing?country=IN` | ₹65,000/yr only, **no monthly toggle**, no monthly text | +91 8108270911 |  |
| `/pricing?country=auto` | back to IP      | back to IP       |                                          |

Check on each: pricing cards, page body copy, FAQs, page `<title>`, blog posts mentioning prices, footer/navbar phone, WhatsApp link (`wa.me/<digits>`), `tel:` link. Check the Dutch pages too (`/nl/prijzen?country=GB` → `£57,50` style formatting). Legal pages must still show the NL number.

### Language

| Scenario                                                      | Expected                                |
| ------------------------------------------------------------- | --------------------------------------- |
| Incognito, browser language Dutch, open `/pricing`            | 307 → `/nl/prijzen`, cookie `NEXT_LOCALE=nl` |
| Incognito, browser English, open `/pricing`                   | stays, cookie `NEXT_LOCALE=en`          |
| Dutch browser, then click "EN"                                 | goes to `/pricing`, stays there on reload and on later visits |
| Open `/nl/...` directly with English browser                   | stays on Dutch, cookie becomes `nl`     |
| `/pricing?ref=abc` with Dutch browser, first visit             | → `/nl/prijzen?ref=abc` (query kept)    |

From the command line:

```bash
curl -sI -H "Accept-Language: nl-NL,nl;q=0.9" https://<host>/pricing        # expect 307, location: /nl/prijzen
curl -sI -H "Accept-Language: nl-NL" -H "Cookie: NEXT_LOCALE=en" https://<host>/pricing   # expect 200
curl -sI "https://<host>/pricing?country=IN" | grep -i set-cookie            # ggr_currency=INR, ggr_phone_region=IN
```

In DevTools → Application → Cookies, confirm `ggr_currency`, `ggr_phone_region`, `NEXT_LOCALE`.

---

## 7. Gotchas

- **Hydration:** every client swap must render the EUR / main-number / URL-locale version first and change only after mount (`useEffect`, `useSyncExternalStore` server snapshot). Otherwise React throws hydration mismatch errors.
- **Brief flash:** non-EUR visitors may see euro prices for a split second before the swap. Acceptable trade-off for static pages. If it matters on the pricing page, hide price elements with CSS until `html[data-currency]` is set, but keep EUR visible for EUR visitors (who never get the attribute).
- **Font glyphs:** check that the site font contains `£` and `₹`. In staging, the heading font lacked a good `£`, so a subset of Inter (`public/fonts/inter-latin.woff2`) was added as a fallback face for that glyph in `globals.css`.
- **Proxy runs on redirects too:** `setCurrency` is applied to the redirect response, so cookies are set before the redirected page loads.
- **CDN caching:** the proxy runs before the cache on Vercel, so per-visitor cookies work with static pages. On other hosts make sure the edge function runs on every request and the HTML response is not cached with someone else's `Set-Cookie`.
- **Typed prices / numbers:** any price written as plain `€690` in copy still gets converted by pass 2, but INR visitors will see broken monthly sentences. Always use `EUR_EN` / `EUR_NL` and the phrases.
- **Amounts that must stay in euros** (e.g. contract terms): wrap them in `data-no-currency`.
- **New currency:** add a file in `pricing/`, add the code to `CurrencyCode`, `PRICING`, `currencyForCountry`, `FALLBACK_RATES` and the Frankfurter `symbols` list.
- **New phone country:** one line in `contact/phones.ts`.
- **New language:** extend `SUPPORTED_LOCALES`, `parseAcceptLanguage`, `PriceLocale`, every phrase in `phrases.ts`, `formatMoney`'s locale switch, and add the URL prefix handling in the proxy and `localizedHref`.

---

## 8. Implementation checklist

- [ ] Confirm the hosting platform's country header (section 1)
- [ ] Add `pricing/` (types, four currency files, `view.ts`, `phrases.ts`, `index.ts`)
- [ ] Add `app/lib/currency.ts`, `app/lib/fx-rates.ts`, `app/lib/currency-dom.ts`
- [ ] Add `app/components/CurrencyProvider.tsx` and wire it in `app/layout.tsx`
- [ ] Add the `[data-monthly-only]` CSS rule
- [ ] Replace every typed price in copy with `EUR_EN` / `EUR_NL` tokens and phrases
- [ ] Convert pricing cards to `usePriceView` + `fillPrices`; hide the billing toggle when `!view.hasMonthly`
- [ ] Add `contact/` (phones, index) and `app/components/useContactPhone.ts`
- [ ] Replace every typed phone number / `tel:` / `wa.me` link with the helpers; legal pages use `CONTACT_INFO.phone`
- [ ] Add `app/i18n/config.ts`, `LanguageProvider.tsx`, `locale-href.ts`; language switch writes `NEXT_LOCALE`
- [ ] Add `proxy.ts` (route + setCurrency) with the correct matcher
- [ ] Add `hreflang` alternates to EN/NL page metadata
- [ ] Add the new cookies to the cookie policy
- [ ] Check `£` / `₹` glyphs render in all fonts
- [ ] Run the test tables in section 6 on a preview deployment
