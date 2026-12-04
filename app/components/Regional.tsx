"use client";

import type React from "react";
import { Fragment, type AnchorHTMLAttributes, type ReactNode } from "react";
import {
  CURRENCY_CODES,
  viewFor,
  type PriceLocale,
  type PriceView,
} from "@/pricing";
import {
  MAIN_PHONE,
  PHONES,
  PHONE_REGIONS,
  phoneHref,
  whatsappHref,
  type PhoneRegion,
} from "@/contact";
import { useLanguage } from "../i18n/LanguageProvider";
import { convertText } from "../lib/currency-dom";
import { useCurrency } from "./CurrencyProvider";

/* Everything here renders one copy per currency (or phone region), each in
   a `data-cur` / `data-ph` wrapper. VARIANT_CSS (app/lib/visitor-boot.ts)
   shows only the copy matching <html data-currency> / <html
   data-phone-region>, which the <head> boot script sets before the first
   paint — so the visitor's price is the first thing they see, and server
   HTML and client render match exactly.

   The wrappers are `display: contents`: what they hold lays out as if it sat
   directly in the parent. Use `as="div"` when the content is block-level. */

type Wrapper = "span" | "div";

/* The /ar homepage shows prices in Arabic-Indic digits (٤٩٠ for 490), with
   Arabic decimal and thousands separators between digits. Display only: the
   currency, the amounts and how they are picked are unchanged. */
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
export function toArabicDigits(text: string): string {
  return text
    .replace(/(?<=\d)\.(?=\d)/g, "٫")
    .replace(/(?<=\d),(?=\d)/g, "٬")
    .replace(/\d/g, (d) => AR_DIGITS[Number(d)]);
}

/** The view with every figure in Arabic digits (currency, flags untouched). */
function arabicView(view: PriceView): PriceView {
  const out = { ...view };
  for (const [key, value] of Object.entries(view)) {
    if (typeof value === "string" && key !== "currency" && key !== "locale") {
      (out as Record<string, unknown>)[key] = toArabicDigits(value);
    }
  }
  return out;
}

/** Arabic digits for a rendered price when it is plain text. */
function arabicNode(node: ReactNode): ReactNode {
  return typeof node === "string" ? toArabicDigits(node) : node;
}

/**
 * Renders `render(view)` once per currency. Return `null` from `render` for
 * a currency that should show nothing (a launch-offer line outside EUR).
 */
export function ByCurrency({
  render,
  as: Tag = "span",
  locale,
}: {
  render: (view: PriceView) => ReactNode;
  as?: Wrapper;
  /** Defaults to the page language. */
  locale?: PriceLocale;
}) {
  const { locale: pageLocale, contentLocale } = useLanguage();
  const lang = locale ?? pageLocale;
  const ar = contentLocale === "ar";
  return (
    <>
      {CURRENCY_CODES.map((code) => (
        <Tag
          key={code}
          data-cur={code}
          // Search snippets quote the EUR copy only.
          data-nosnippet={code === "EUR" ? undefined : ""}
        >
          {ar
            ? arabicNode(render(arabicView(viewFor(code, lang))))
            : render(viewFor(code, lang))}
        </Tag>
      ))}
    </>
  );
}

/**
 * Copy written in euros (with EUR_EN / EUR_NL tokens and phrases), shown in
 * the visitor's currency. Text without a € renders as is.
 */
export function PriceText({
  value,
  as,
  locale,
}: {
  value: string;
  as?: Wrapper;
  locale?: PriceLocale;
}) {
  const { locale: pageLocale } = useLanguage();
  const { rates } = useCurrency();
  const lang = locale ?? pageLocale;
  if (!value.includes("€")) return <>{value}</>;
  return (
    <ByCurrency
      as={as}
      locale={lang}
      render={(view) =>
        view.currency === "EUR"
          ? value
          : convertText(value, { code: view.currency, rate: rates[view.currency], locale: lang })
      }
    />
  );
}

type HtmlTag =
  | "p" | "span" | "div" | "li" | "td" | "th" | "dd" | "dt" | "strong" | "em" | "b"
  | "small" | "label" | "a" | "button" | "blockquote" | "figcaption" | "caption"
  | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

/**
 * An element whose content is an HTML string (the blog's
 * `dangerouslySetInnerHTML` copy), with euro amounts shown in the visitor's
 * currency. Without a € in `html` it renders exactly the element it
 * replaces; with one, the element holds one converted copy per currency.
 */
export function PriceHtml({
  as: Tag = "span",
  html,
  locale,
  ...props
}: { as?: HtmlTag; html: string; locale?: PriceLocale } & Omit<
  React.AllHTMLAttributes<HTMLElement>,
  "as" | "children" | "dangerouslySetInnerHTML"
>) {
  const { locale: pageLocale } = useLanguage();
  const { rates } = useCurrency();
  const lang = locale ?? pageLocale;
  const El = Tag as React.ElementType;
  if (!html || !html.includes("€")) {
    return <El {...props} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <El {...props}>
      {CURRENCY_CODES.map((code) => (
        <span
          key={code}
          data-cur={code}
          data-nosnippet={code === "EUR" ? undefined : ""}
          dangerouslySetInnerHTML={{
            __html:
              code === "EUR"
                ? html
                : convertText(html, { code, rate: rates[code], locale: lang }),
          }}
        />
      ))}
    </El>
  );
}

/** Renders `render(phone)` once per phone region. */
export function ByPhoneRegion({
  render,
  as: Tag = "span",
}: {
  render: (phone: string, region: PhoneRegion) => ReactNode;
  as?: Wrapper;
}) {
  return (
    <>
      {PHONE_REGIONS.map((region) => (
        <Tag key={region} data-ph={region}>
          {render(PHONES[region], region)}
        </Tag>
      ))}
    </>
  );
}

/** The visitor's phone number as text. */
export function PhoneNumber() {
  return <ByPhoneRegion render={(phone) => phone} />;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
  /** Link content; defaults to the number itself. */
  children?: ReactNode | ((phone: string) => ReactNode);
};

function content(children: LinkProps["children"], phone: string): ReactNode {
  if (typeof children === "function") return children(phone);
  return children ?? phone;
}

/** A tel: link to the visitor's number. */
export function PhoneLink({ children, ...props }: LinkProps) {
  return (
    <ByPhoneRegion
      render={(phone) => (
        <a {...props} href={phoneHref(phone)}>
          {content(children, phone)}
        </a>
      )}
    />
  );
}

/** A WhatsApp link to the visitor's number (opens in a new tab). */
export function WhatsAppLink({ children, ...props }: LinkProps) {
  return (
    <ByPhoneRegion
      render={(phone) => (
        <a target="_blank" rel="noopener noreferrer" {...props} href={whatsappHref(phone)}>
          {content(children, phone)}
        </a>
      )}
    />
  );
}

/**
 * Copy that may quote prices (in euros) and the main phone number: both are
 * shown as the visitor's.
 */
export function RegionalText({ value, locale }: { value: string; locale?: PriceLocale }) {
  if (!value.includes(MAIN_PHONE)) return <PriceText value={value} locale={locale} />;
  const parts = value.split(MAIN_PHONE);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <PhoneNumber />}
          <PriceText value={part} locale={locale} />
        </Fragment>
      ))}
    </>
  );
}
