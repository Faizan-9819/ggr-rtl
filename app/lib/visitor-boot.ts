/* What makes the visitor's prices and phone number correct from the very
   first paint, with no flash of the euro / Dutch-number version.

   1. proxy.ts sets the ggr_currency / ggr_phone_region cookies on the HTML
      response itself, so they are readable as soon as the page starts parsing.
   2. BOOT_SCRIPT runs in <head>, before any of <body> is parsed or painted,
      and copies them onto <html data-currency="GBP" data-phone-region="IN">.
   3. Our price and phone elements are rendered once per currency / region
      (<ByCurrency>, <PriceText>, <PhoneNumber> in app/components/Regional.tsx)
      and VARIANT_CSS shows only the one matching <html>. The server HTML and
      the client render are identical, so nothing swaps after hydration and
      there is no hydration mismatch. Without a cookie (or without JS) the
      EUR / main-number variant shows.
   4. Euro amounts in other copy (blog posts…) are rewritten by the converter
      after hydration. Until then BOOT_SCRIPT hides them with a CSS Custom
      Highlight (text made transparent, no DOM change, so hydration is
      unaffected): a wrong price is never visible. */

import { CURRENCY_CODES, PRICING } from "@/pricing";
import { DEFAULT_PHONE_REGION, PHONE_REGION_COOKIE, PHONE_REGIONS } from "@/contact";
import { CURRENCY_COOKIE } from "./currency";
import { CURRENCY_SKIP_SELECTOR } from "./currency-dom";

export const PENDING_HIGHLIGHT = "ggr-currency-pending";

/* `display: contents` keeps the variant wrappers out of layout: their
   children sit in the parent's flex / grid exactly as if unwrapped. */
export const VARIANT_CSS = [
  "[data-cur],[data-ph]{display:contents}",
  `html:not([data-currency]) [data-cur]:not([data-cur="EUR"]){display:none!important}`,
  ...CURRENCY_CODES.map(
    (c) => `html[data-currency="${c}"] [data-cur]:not([data-cur="${c}"]){display:none!important}`,
  ),
  `html:not([data-phone-region]) [data-ph]:not([data-ph="${DEFAULT_PHONE_REGION}"]){display:none!important}`,
  ...PHONE_REGIONS.map(
    (r) => `html[data-phone-region="${r}"] [data-ph]:not([data-ph="${r}"]){display:none!important}`,
  ),
  /* Currencies billed yearly only (INR): hide what only makes sense with
     monthly billing — the monthly/annual switch, a "monthly vs yearly" FAQ.
     Inline with the rest so it applies at first paint with the boot script. */
  "html[data-no-monthly] [data-monthly-only]{display:none!important}",
  `::highlight(${PENDING_HIGHLIGHT}){color:transparent;text-decoration-color:transparent}`,
].join("\n");

const NO_MONTHLY = CURRENCY_CODES.filter((c) => !PRICING[c].monthly);

/* Plain ES5 on purpose: it runs before any bundle, in every browser. Any
   failure leaves the page on the EUR / main-number defaults. */
export const BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,C=${JSON.stringify(CURRENCY_CODES)},N=${JSON.stringify(NO_MONTHLY)},R=${JSON.stringify(PHONE_REGIONS)};
function k(n){var m=document.cookie.match(new RegExp("(?:^|;\\\\s*)"+n+"=([^;]+)"));return m?decodeURIComponent(m[1]):null}
var c=k(${JSON.stringify(CURRENCY_COOKIE)});if(C.indexOf(c)<0)c=null;
if(c){d.setAttribute("data-currency",c);if(N.indexOf(c)>-1)d.setAttribute("data-no-monthly","")}
var p=k(${JSON.stringify(PHONE_REGION_COOKIE)});if(R.indexOf(p)>0)d.setAttribute("data-phone-region",p);
if(!c||c==="EUR"||!(window.CSS&&CSS.highlights&&window.Highlight))return;
var h=new Highlight(),s=${JSON.stringify(CURRENCY_SKIP_SELECTOR)};CSS.highlights.set(${JSON.stringify(PENDING_HIGHLIGHT)},h);
function m(t){var e=t.parentNode;if(!e||e.nodeType!==1||t.data.indexOf("\\u20ac")<0||e.closest(s))return;var r=document.createRange();
if(/\\u20ac\\s*$/.test(t.data)&&e.parentNode)r.selectNode(e);else r.selectNode(t);h.add(r)}
function w(n){if(n.nodeType===3)return m(n);if(n.nodeType!==1)return;var x=document.createTreeWalker(n,4),t;while((t=x.nextNode()))m(t)}
var o=new MutationObserver(function(l){for(var i=0;i<l.length;i++){var r=l[i];if(r.type==="characterData")m(r.target);else for(var j=0;j<r.addedNodes.length;j++)w(r.addedNodes[j])}});
o.observe(d,{childList:true,subtree:true,characterData:true});
function f(){o.disconnect();CSS.highlights.delete(${JSON.stringify(PENDING_HIGHLIGHT)});window.__ggrCurrencyReady=null}
window.__ggrCurrencyReady=f;setTimeout(f,6000)
}catch(e){}})();`;
