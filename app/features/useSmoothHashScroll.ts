"use client";
import { useEffect } from "react";
import { lenisScrollTo } from "../components/LenisProvider";

/**
 * Clicking a link to one of the Features page's own sections — the hero's jump
 * pills, or any other link that points back at this page with a `#hash` —
 * glides to the section instead of jumping to it.
 *
 * Only that click is smooth, and nothing stays switched on after it. A global
 * `scroll-behavior: smooth` would also animate every route change (Next 16 no
 * longer resets it during navigation) and fight Lenis, which owns the page
 * scroll; so this one scroll runs through Lenis, and the listener lives only
 * while the page is mounted. Lenis measures an element target against html's
 * `scroll-padding-top`, so a section lands clear of the navbar exactly where a
 * native jump would have put it.
 *
 * The click is caught in the capture phase and default-prevented before React
 * dispatches it, which is what stops `next/link` (it bails on a prevented
 * click) from navigating as well. The rest is what a native jump does: the
 * hash goes onto the history, and focus moves to the section so Tab carries on
 * from there.
 */

const MIN_DURATION = 0.6; // s
const MAX_DURATION = 1.2; // s
const PX_PER_SECOND = 2000;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Sections aren't focusable, so they are made so for as long as they hold it. */
function focusSection(section: HTMLElement) {
  if (!section.hasAttribute("tabindex")) {
    section.setAttribute("tabindex", "-1");
    section.addEventListener(
      "blur",
      () => section.removeAttribute("tabindex"),
      { once: true },
    );
  }
  section.focus({ preventScroll: true });
}

export function useSmoothHashScroll() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      // Modified and middle clicks keep their new-tab / new-window meaning.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      // `link.href` is resolved, so a bare `#website` and a full
      // `/features#website` (or `/nl/functies#website`) both land here.
      const url = new URL(link.href);
      if (
        !url.hash ||
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      ) {
        return;
      }

      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      if (url.hash !== window.location.hash) {
        window.history.pushState(null, "", url.hash);
      }

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const distance = Math.abs(section.getBoundingClientRect().top);
      lenisScrollTo(
        section,
        reduced
          ? { immediate: true }
          : {
              duration: Math.min(
                MAX_DURATION,
                Math.max(MIN_DURATION, distance / PX_PER_SECOND),
              ),
              easing: easeInOutCubic,
            },
      );
      focusSection(section);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}
