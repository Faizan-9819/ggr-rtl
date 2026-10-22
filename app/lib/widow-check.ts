/**
 * Widow checker — loaded by WidowGuard only when the URL has `?widows`.
 *
 * A widow is a block of text whose last line holds a single word. Every text
 * block on the page is measured as it is laid out right now, word by word, so
 * resizing the window checks another width. Forced breaks (<br>, or a line
 * that is its own block) are left alone — only a word the browser wrapped
 * there by itself counts. A button or other inline box sharing the last line
 * counts as company, so "Privacybeleid · [Voorkeuren beheren]" is fine.
 *
 * `fixable: false` marks a widow WidowGuard can't solve: the last two words
 * together are wider than the line (a long compound in a big heading on a
 * phone). Those need a copy or size change.
 */

export type Widow = {
  /** The word left alone on the last line. */
  word: string;
  /** The block's text, trimmed to 120 characters. */
  text: string;
  /** Nearest section heading, to find it on the page. */
  section: string;
  /** False when the last two words can't share a line at this width. */
  fixable: boolean;
  element: HTMLElement;
};

/* `rect` is where the item starts, `end` where it ends — they differ when a
   word breaks at its own hyphen ("'s-" / "Gravenhage"). */
type Item = { word: string | null; rect: DOMRect; end: DOMRect; width: number };

const SKIP = "script, style, noscript, svg, template, textarea";
/* A token with a letter or digit is a word. A dash, dot or "&" between the
   last two words still keeps the last one company ("Maintenance" / "&
   updates" is fine), but a trailing arrow or asterisk doesn't count — the
   word before it is what must not stand alone. */
const WORD = /[\p{L}\p{N}]/u;

/** The element whose line boxes a node sits in: its nearest non-inline
    ancestor. */
function lineContainer(node: Node): HTMLElement | null {
  let el = node.parentElement;
  while (el && getComputedStyle(el).display === "inline") el = el.parentElement;
  return el;
}

function sectionLabel(el: HTMLElement): string {
  const section = el.closest("section, header, footer, nav, aside, [role=dialog]");
  if (!section) return "";
  const heading = section.querySelector("h1, h2, h3");
  const name = heading?.textContent?.trim().replace(/\s+/g, " ").slice(0, 60);
  return name || section.getAttribute("aria-label") || section.tagName.toLowerCase();
}

export function findWidows(root: HTMLElement = document.body): Widow[] {
  // Every word, and every inline box (button, inline-block), in document
  // order, grouped under the block it wraps in.
  const lines = new Map<HTMLElement, Item[]>();
  const add = (container: HTMLElement, item: Item) => {
    const list = lines.get(container) ?? [];
    list.push(item);
    lines.set(container, list);
  };
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
  );
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node instanceof Element) {
      if (node.matches(SKIP)) continue;
      const display = getComputedStyle(node).display;
      if (!display.startsWith("inline-") && node.tagName !== "IMG") continue;
      const container = lineContainer(node);
      const rect = node.getBoundingClientRect();
      if (container && rect.width > 0)
        add(container, { word: null, rect, end: rect, width: rect.width });
      continue;
    }
    const text = node as Text;
    if (!text.data.trim() || text.parentElement?.closest(SKIP)) continue;
    // Text inside an inline box belongs to that box, already counted above.
    const container = lineContainer(text);
    if (!container || !container.checkVisibility()) continue;
    const ws = getComputedStyle(container).whiteSpace;
    if (ws === "nowrap" || ws === "pre") continue;

    for (const match of text.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(text, match.index);
      range.setEnd(text, match.index + match[0].length);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0);
      if (rects.length)
        add(container, {
          word: match[0],
          rect: rects[0],
          end: rects[rects.length - 1],
          width: rects.reduce((sum, r) => sum + r.width, 0),
        });
    }
  }

  const widows: Widow[] = [];
  for (const [element, items] of lines) {
    // Skip a trailing arrow or asterisk to reach the last real word.
    let at = items.length - 1;
    while (at > 0 && items[at].word !== null && !WORD.test(items[at].word!)) at--;
    if (at < 1) continue;
    const last = items[at];
    const prev = items[at - 1];
    if (!last.word) continue; // ends on a button or image, not a word
    // The last word broke at its own hyphen, so its tail sits alone on the
    // last line ("stap-voor-" / "stap"). Gluing can't prevent that.
    const brokeItself = last.end.top > last.rect.bottom - last.rect.height / 2;
    // Otherwise it's a widow only if it starts a line below where the word
    // before it ends.
    const ownLine = last.rect.top >= prev.end.bottom - prev.end.height / 2;
    if (!brokeItself && !ownLine) continue;

    // A break the markup forced (<br>, or a block boundary) is intended.
    const text = element.innerText.trim();
    const wordAt = text.lastIndexOf(last.word);
    if (wordAt > 0 && /\n\s*$/.test(text.slice(0, wordAt))) continue;

    const style = getComputedStyle(element);
    const available =
      element.clientWidth -
      parseFloat(style.paddingLeft) -
      parseFloat(style.paddingRight);
    const pair = prev.width + last.width + parseFloat(style.fontSize) * 0.3;

    widows.push({
      word: last.word,
      text: text.replace(/\s+/g, " ").slice(0, 120),
      section: sectionLabel(element),
      fixable: !brokeItself && pair <= available,
      element,
    });
  }
  return widows;
}

/** Outlines every widow in red (orange when it can't be fixed by wrapping)
    and lists them in the console. */
export function runWidowCheck() {
  const marked = new Set<HTMLElement>();
  const check = () => {
    marked.forEach((el) => (el.style.outline = ""));
    marked.clear();
    const widows = findWidows();
    for (const { element, fixable } of widows) {
      element.style.outline = `2px dashed ${fixable ? "#e5484d" : "#f5a524"}`;
      marked.add(element);
    }
    console.info(`[widows] ${widows.length} at ${window.innerWidth}px`);
    if (widows.length)
      console.table(
        widows.map(({ word, section, fixable, text }) => ({
          word,
          section,
          fixable,
          text,
        })),
      );
    return widows;
  };

  // `__findWidows()` returns plain data, so a test runner can read it.
  Object.assign(window, {
    __findWidows: () =>
      findWidows().map(({ word, section, fixable, text }) => ({
        word,
        section,
        fixable,
        text,
      })),
  });

  check();
  let timer: number | undefined;
  window.addEventListener("resize", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(check, 300);
  });
}
