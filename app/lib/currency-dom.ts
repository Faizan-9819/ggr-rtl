/* Rewrites euro amounts in text into another currency.

   `convertText` works on a plain string and is shared by the server render
   (<PriceText>, which renders every currency up front) and the browser.
   `createConverter` applies it to the live page for everything that isn't
   rendered that way (blog posts, page titles…).

   Three passes over a string:
   1. Phrases: every EUR phrase from pricing/phrases.ts (both languages) is
      swapped for the same phrase in the target currency, longest first. This
      is how an INR visitor's "€69 per month or €690 per year" becomes
      "₹65,000 per year", and how launch-offer sentences disappear outside EUR.
   2. Our figures: a lone amount equal to one of our EUR figures (€690,
      €57.50, €2,484) becomes the matching figure in the target currency.
   3. Other amounts: converted at the day's rate and rounded to a clean
      figure (niceRound: ₹1,016 → ₹1,000).
   Then a lone "€" left over just gets the new symbol. */

import {
  PRICING,
  figureSwaps,
  formatMoney,
  phraseSwaps,
  type CurrencyCode,
  type PriceLocale,
} from "@/pricing";

export type ConvertTarget = {
  code: CurrencyCode;
  /** EUR → target exchange rate, for amounts that are not our prices. */
  rate: number;
  /** Number formatting: `€2,484` (en) vs `€2.484` (nl). */
  locale: PriceLocale;
};

const NUMBER = String.raw`\d+(?:[.,]\d+)*`;
/* "€490", "€ 290", "€40.83", "€1.500", "€5k", and ranges: "€20–45",
   "€20 - 45", "€500–€2.500", "€20 to 45", "€20 tot 45". */
const AMOUNT = new RegExp(
  String.raw`€\s?(${NUMBER})(k\b)?(?:(\s?[–—-]\s?|\s(?:to|tot)\s)(€\s?)?(${NUMBER})(k\b)?)?`,
  "g",
);

/** A final group of 3 digits is a thousands separator; 1–2 digits are decimals. */
export function parseAmount(text: string): number {
  const groups = text.split(/[.,]/);
  if (groups.length === 1) return Number(text);
  const last = groups[groups.length - 1];
  if (last.length === 3) return Number(groups.join(""));
  return Number(`${groups.slice(0, -1).join("")}.${last}`);
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const phraseMatchers = new Map<string, { re: RegExp; map: Map<string, string> } | null>();

function phraseMatcher(code: CurrencyCode, locale: PriceLocale) {
  const key = `${code}:${locale}`;
  if (phraseMatchers.has(key)) return phraseMatchers.get(key)!;
  const pairs = phraseSwaps(code, locale);
  const matcher = pairs.length
    ? {
        re: new RegExp(pairs.map(([eur]) => escapeRegExp(eur)).join("|"), "g"),
        map: new Map(pairs),
      }
    : null;
  phraseMatchers.set(key, matcher);
  return matcher;
}

/** Formats a converted amount; `withSymbol: false` for the far end of "€20–45". */
function money(amount: number, target: ConvertTarget, withSymbol = true): string {
  const pricing = PRICING[target.code];
  const text = formatMoney(amount, pricing, target.locale);
  return withSymbol ? text : text.slice(pricing.symbol.length);
}

/** "5k" style: one decimal kept ("£4.2k"), dropped when whole ("£5k"). */
function thousands(amountInK: number, target: ConvertTarget, withSymbol: boolean): string {
  const pricing = PRICING[target.code];
  const rounded = Math.round(amountInK * 10) / 10;
  let digits = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  if (target.locale === "nl") digits = digits.replace(".", ",");
  return `${withSymbol ? pricing.symbol : ""}${digits}k`;
}

/**
 * A market price converted at the day's rate reads as an estimate, so it is
 * rounded to a clean figure: two significant digits in steps of 5 (steps of
 * 1 when the number starts with a 1). ₹1,016 → ₹1,000, ₹2,541 → ₹2,500,
 * ₹3,04,919 → ₹3,00,000, £1,260 → £1,300, £42 → £40. Our own prices never
 * come through here; they come from pricing/*.ts.
 */
export function niceRound(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return Math.round(value);
  if (value < 10) return Math.max(1, Math.round(value));
  const power = 10 ** Math.floor(Math.log10(value));
  const step = value / power < 2 ? power / 10 : power / 2;
  return Math.round(value / step) * step;
}

function atRate(value: number, isK: boolean, target: ConvertTarget, withSymbol: boolean): string {
  if (isK) return thousands(niceRound(value * 1000 * target.rate) / 1000, target, withSymbol);
  return money(niceRound(value * target.rate), target, withSymbol);
}

/** One string, EUR → target. Returns the input untouched for EUR. */
export function convertText(text: string, target: ConvertTarget): string {
  if (target.code === "EUR" || !text.includes("€")) return text;

  // 1. Phrases.
  let out = text;
  const matcher = phraseMatcher(target.code, target.locale);
  if (matcher) out = out.replace(matcher.re, (m) => matcher.map.get(m) ?? m);
  if (!out.includes("€")) return out;

  // 2 + 3. Amounts.
  const figures = figureSwaps(target.code);
  out = out.replace(
    AMOUNT,
    (_m, first: string, firstK?: string, sep?: string, secondSymbol?: string, second?: string, secondK?: string) => {
      const a = parseAmount(first);
      if (second !== undefined && sep !== undefined) {
        const b = parseAmount(second);
        return `${atRate(a, !!firstK, target, true)}${sep}${atRate(b, !!secondK, target, !!secondSymbol)}`;
      }
      if (!firstK) {
        const ours = figures.get(Math.round(a * 100));
        if (ours !== undefined && ours !== null) return money(ours, target);
      }
      return atRate(a, !!firstK, target, true);
    },
  );

  // A lone "€" (an input label, say) just gets the new symbol.
  return out.replace(/€/g, PRICING[target.code].symbol);
}

/* ---------- the live page ---------- */

/** Never converted: code samples, form fields, amounts that must stay in
    euros (`data-no-currency`), and the per-currency variants <PriceText> /
    <ByCurrency> already rendered (`data-cur`). */
export const CURRENCY_SKIP_SELECTOR =
  'script,style,noscript,textarea,code,pre,input,select,option,[contenteditable]:not([contenteditable="false"]),[data-no-currency],[data-cur]';

const ATTRIBUTES = ["aria-label", "title", "alt", "placeholder"] as const;
const ATTRIBUTE_SELECTOR = ATTRIBUTES.map((a) => `[${a}]`).join(",");

export type PageConverter = {
  /** Converts every text node and attribute under `node` (or the node itself). */
  convertTree(node: Node): void;
  /** Converts only the element's own attributes. */
  convertAttributes(element: Element): void;
};

export function createConverter(
  code: CurrencyCode,
  rate: number,
  getLocale: () => PriceLocale,
): PageConverter {
  const target = (): ConvertTarget => ({ code, rate, locale: getLocale() });
  const skipped = (el: Element | null) => !el || el.closest(CURRENCY_SKIP_SELECTOR) !== null;

  function convertTextNode(node: Text) {
    const data = node.data;
    /* JSX like `€{price}` renders two text nodes ("€", "490"), with a
       comment between them in server HTML. Read them as one. Only the
       values change, never the nodes, so React's references stay valid. */
    if (/€\s*$/.test(data)) {
      let next = node.nextSibling;
      while (next && next.nodeType === Node.COMMENT_NODE) next = next.nextSibling;
      if (next && next.nodeType === Node.TEXT_NODE && /^\d/.test((next as Text).data)) {
        const joined = data + (next as Text).data;
        const converted = convertText(joined, target());
        if (converted !== joined) {
          node.data = converted;
          (next as Text).data = "";
        }
        return;
      }
    }
    if (!data.includes("€")) return;
    const converted = convertText(data, target());
    if (converted !== data) node.data = converted;
  }

  function convertAttributes(el: Element) {
    for (const name of ATTRIBUTES) {
      const value = el.getAttribute(name);
      if (!value || !value.includes("€")) continue;
      const converted = convertText(value, target());
      if (converted !== value) el.setAttribute(name, converted);
    }
  }

  function convertTree(root: Node) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!skipped(root.parentElement)) convertTextNode(root as Text);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const el = root as Element;
    if (skipped(el)) return;

    convertAttributes(el);
    el.querySelectorAll(ATTRIBUTE_SELECTOR).forEach((child) => {
      if (!skipped(child)) convertAttributes(child);
    });

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        skipped(n.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes: Text[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n as Text);
    nodes.forEach(convertTextNode);
  }

  return { convertTree, convertAttributes };
}
