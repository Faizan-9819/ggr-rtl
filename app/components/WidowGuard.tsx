"use client";

import { useEffect } from "react";

/**
 * Keeps every block of text from ending on a lone word (a widow): the last
 * word always takes the word before it down to the next line.
 *
 * globals.css also sets `text-wrap-style: pretty`, but browsers only treat it
 * as a hint — Chrome still leaves "Less to think / about." — so this does the
 * real work. For every block it joins the last two words with a non-breaking
 * space (with any arrow, dash or "&" after or between them), as long as they
 * fit on one line at the current width. Where they don't (a long Dutch
 * compound in a big heading on a narrow phone) the gap stays a normal space,
 * so nothing ever overflows. It re-checks on resize,
 * once the web fonts are in, and wherever the content changes (language
 * switch, tabs, menus), and only writes when a gap has to change, so it
 * settles instead of looping.
 *
 * Add `?widows` to any URL to also run the checker (lib/widow-check): it
 * outlines every widow still on the page in red and lists them in the
 * console. It is only fetched when asked for, so visitors never load it.
 */

const NBSP = " ";
const SKIP = "script, style, noscript, svg, template, textarea, pre, code, [contenteditable]";

type Pos = { node: Text; index: number };
/** The gaps to set, each to a non-breaking or a normal space. */
type Plan = { gap: Pos; glue: boolean }[];

/* A token with a letter or digit is a word; an arrow, asterisk, dash, dot
   or "&" is not — it rides along with the words around it. */
const WORD = /[\p{L}\p{N}]/u;

/* The gaps this guard glued, so it only ever turns its own non-breaking
   spaces back — never one the copy put there (FeatureReveal's word spans,
   an address line). */
const ours = new WeakMap<Text, Set<number>>();

/** The element whose line boxes a text node sits in: its nearest non-inline
    ancestor. */
function lineContainer(node: Node): HTMLElement | null {
  let el = node.parentElement;
  while (el && getComputedStyle(el).display === "inline") el = el.parentElement;
  return el;
}

/** The text nodes that wrap inside `container` itself, in order. A node that
    is only a space counts too: between two spans (`<span>Je vragen</span>{" "}
    <span>beantwoord.</span>`) it is the gap between the last two words. */
function ownTextNodes(container: HTMLElement): Text[] {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.data || node.parentElement?.closest(SKIP)) continue;
    if (lineContainer(node) === container) nodes.push(node);
  }
  return nodes;
}

function brBetween(a: Text, b: Text): boolean {
  const range = document.createRange();
  range.setStartAfter(a);
  range.setEndBefore(b);
  return !!range.cloneContents().querySelector("br");
}

function width(range: Range): number {
  const rects = range.getClientRects();
  let total = 0;
  for (const rect of rects) total += rect.width;
  return total;
}

/**
 * The end of `container`'s text as tokens, last first, back to and including
 * the second-to-last word — so any arrow, asterisk or separator after or
 * between the last two words comes along. `gaps[i]` is the space before
 * `tokens[i]`. Stops at a forced break (<br>): what follows it is meant to
 * stand on its own line. Null when there aren't two words to keep together,
 * or a gap is a run of several spaces.
 */
function tail(container: HTMLElement) {
  const nodes = ownTextNodes(container);
  const tokens: { start: Pos; end: Pos; word: boolean }[] = [];
  const gaps: Pos[] = [];
  let end: Pos | null = null; // end of the token being read (exclusive)
  let start: Pos | null = null;
  let text = "";
  let gap: Pos[] = [];
  let words = 0;

  const close = () => {
    if (!end || !start) return false;
    tokens.push({ start, end, word: WORD.test(text) });
    if (WORD.test(text)) words++;
    end = start = null;
    text = "";
    return words === 2;
  };

  scan: for (let i = nodes.length - 1; i >= 0; i--) {
    const node = nodes[i];
    if (i < nodes.length - 1 && brBetween(node, nodes[i + 1])) break;
    for (let j = node.data.length - 1; j >= 0; j--) {
      const ch = node.data[j];
      if (/\s/.test(ch)) {
        if (end && close()) break scan;
        if (tokens.length) gap.push({ node, index: j });
      } else {
        if (!end) {
          if (tokens.length) {
            if (gap.length !== 1) return null;
            gaps.push(gap[0]);
          }
          gap = [];
          end = { node, index: j + 1 };
        }
        start = { node, index: j };
        text = ch + text;
      }
    }
  }
  if (words < 2 && !close()) return null;
  return { tokens, gaps };
}

function rangeWidth(from: Pos, to: Pos): number {
  const range = document.createRange();
  range.setStart(from.node, from.index);
  range.setEnd(to.node, to.index);
  return width(range);
}

/**
 * Decides which of the last gaps should be non-breaking: all of them when the
 * last two words (and anything between or after them) fit on one line, else
 * just the final one if that pair fits ("Voorbereiding" / "& intake"), else
 * none, so nothing overflows. Reads layout only, and measures the words
 * themselves rather than the current wrap, so every pass reaches the same
 * answer. Returns only the gaps that have to change.
 */
function plan(container: HTMLElement): Plan | null {
  const style = getComputedStyle(container);
  if (style.whiteSpace === "nowrap" || style.whiteSpace === "pre") return null;
  const available =
    container.clientWidth -
    parseFloat(style.paddingLeft) -
    parseFloat(style.paddingRight);
  if (available <= 0) return null;

  const found = tail(container);
  if (!found) return null;
  const { tokens, gaps } = found;
  const widths = tokens.map((t) => rangeWidth(t.start, t.end));
  if (widths.some((w) => w === 0)) return null; // not laid out (hidden)
  const space = parseFloat(style.fontSize) * 0.3;
  const span = (n: number) =>
    widths.slice(0, n + 1).reduce((a, b) => a + b, 0) + n * space;

  // How many gaps, counted from the end, to glue.
  const glueCount =
    span(gaps.length) <= available - 1
      ? gaps.length
      : span(1) <= available - 1
        ? 1
        : 0;

  const changes: Plan = [];
  gaps.forEach((gap, i) => {
    const glue = i < glueCount;
    const glued = gap.node.data[gap.index] === NBSP;
    if (glue && !glued) changes.push({ gap, glue });
    else if (!glue && glued && ours.get(gap.node)?.has(gap.index))
      changes.push({ gap, glue });
  });
  return changes.length ? changes : null;
}

function apply(changes: Plan) {
  for (const { gap, glue } of changes) {
    const { node, index } = gap;
    node.data =
      node.data.slice(0, index) + (glue ? NBSP : " ") + node.data.slice(index + 1);
    const mine = ours.get(node) ?? new Set<number>();
    if (glue) mine.add(index);
    else mine.delete(index);
    ours.set(node, mine);
  }
}

/** Every line container under `root`. */
function containersIn(root: Node, into: Set<HTMLElement>) {
  if (root.nodeType === Node.TEXT_NODE) {
    const c = lineContainer(root);
    if (c) into.add(c);
    return;
  }
  if (!(root instanceof Element) || root.closest(SKIP)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.data.trim()) continue;
    const c = lineContainer(node);
    if (c) into.add(c);
  }
  const own = lineContainer(root);
  if (own) into.add(own);
}

export default function WidowGuard() {
  useEffect(() => {
    let observer: MutationObserver | null = null;
    const sync = (containers: Iterable<HTMLElement>) => {
      // All reads first, then all writes, so the page lays out once.
      const plans: Plan[] = [];
      for (const c of containers) {
        if (!c.isConnected) continue;
        const p = plan(c);
        if (p) plans.push(p);
      }
      plans.forEach(apply);
      observer?.takeRecords(); // our own edits are not news
    };
    const syncAll = () => {
      const all = new Set<HTMLElement>();
      containersIn(document.body, all);
      sync(all);
    };

    let pending = new Set<HTMLElement>();
    let mutationTimer: number | undefined;
    observer = new MutationObserver((records) => {
      for (const record of records) {
        containersIn(record.target, pending);
        record.addedNodes.forEach((n) => containersIn(n, pending));
      }
      window.clearTimeout(mutationTimer);
      mutationTimer = window.setTimeout(() => {
        const batch = pending;
        pending = new Set();
        sync(batch);
      }, 120);
    });

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncAll, 150);
    };

    const start = window.setTimeout(() => {
      syncAll();
      observer?.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      document.fonts?.ready.then(syncAll);
      if (new URLSearchParams(window.location.search).has("widows"))
        import("../lib/widow-check").then(({ runWidowCheck }) =>
          runWidowCheck(),
        );
    }, 0);
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(mutationTimer);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, []);

  return null;
}
