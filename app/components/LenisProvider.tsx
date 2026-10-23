"use client";

import {
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  type PointerEvent,
} from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useSmoothHashScroll } from "./useSmoothHashScroll";

let _lenis: LenisRef["lenis"] | null = null;

export function lenisStop() {
  _lenis?.stop();
}

export function lenisStart() {
  _lenis?.start();
}

/* While the mouse is over an embedded page (the live-preview iframes), a new
 * wheel scroll belongs to the embed and the page stays put.
 *
 * A scroll that started outside the frame is the page's, though, and it gets
 * its full distance even when the frame slides under the cursor partway
 * through: the page's momentum is left alone, and the rest of that gesture
 * (which the browser keeps delivering here, latched to where it began) still
 * moves the page. Only a gesture that *begins* over the frame is swallowed.
 * A gesture is a run of wheel events with no gap longer than GESTURE_GAP.
 *
 * `lenisStop()` isn't used for this: it sets overflow:hidden on <html>, which
 * hides the scrollbar and shifts the layout every time the cursor crosses the
 * frame. */
const GESTURE_GAP = 150; // ms

let _wheelHeld = false;
let _gestureHeld = false;
let _lastWheelAt = -Infinity;

/* Shift + wheel scrolls sideways, but Windows reports it as a vertical wheel
 * with Shift held, so Lenis would take it for a page scroll. Over something
 * that can scroll sideways (a wide legal or blog table) Lenis stands aside and
 * the browser scrolls it natively. */
function scrollsSideways(event: Event) {
  return event.composedPath().some((node) => {
    if (!(node instanceof HTMLElement) || node.scrollWidth <= node.clientWidth)
      return false;
    const { overflowX } = getComputedStyle(node);
    return overflowX === "auto" || overflowX === "scroll";
  });
}

function holdVirtualScroll({ event }: { event: WheelEvent | TouchEvent }) {
  if (event.type !== "wheel") return true;
  if ((event as WheelEvent).shiftKey && scrollsSideways(event)) return false;
  if (event.timeStamp - _lastWheelAt > GESTURE_GAP) _gestureHeld = _wheelHeld;
  _lastWheelAt = event.timeStamp;
  if (!_gestureHeld) return true;
  if (event.cancelable) event.preventDefault();
  return false;
}

function setWheelHeld(held: boolean) {
  _wheelHeld = held;
  if (!held) _gestureHeld = false;
}

/** Pointer handlers for a wrapper around an embedded page: while a mouse is
 * over it, wheel scrolling goes to the embed only. Touch is left alone —
 * a finger on an iframe already scrolls the iframe natively. */
export function useLenisWheelHold() {
  useEffect(() => () => setWheelHeld(false), []);
  return {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") setWheelHeld(true);
    },
    onPointerLeave: () => setWheelHeld(false),
  };
}

/** Scroll the page by `delta` px through Lenis — used to hand on a wheel
 * scroll an embedded preview has run out of room for. */
export function lenisScrollBy(delta: number) {
  if (_lenis) {
    _lenis.scrollTo(_lenis.targetScroll + delta);
  } else {
    window.scrollBy(0, delta);
  }
}

/** Smooth-scroll to a target through Lenis so it doesn't fight the library's
 * own scroll loop (native scrollIntoView/scrollTo jerks while Lenis is active). */
export function lenisScrollTo(
  target: string | number | HTMLElement | null | undefined,
  options?: {
    offset?: number;
    duration?: number;
    immediate?: boolean;
    easing?: (t: number) => number;
  },
) {
  if (target === null || target === undefined) return;
  if (_lenis) {
    // Lenis hears about a native scroll (scrollbar, keyboard, find-in-page)
    // only from the next scroll event; until then an element target would be
    // measured against its old position and the glide would head the wrong
    // way. Sync it to the real position first.
    if (
      !_lenis.isScrolling &&
      Math.abs(_lenis.animatedScroll - window.scrollY) > 1
    ) {
      _lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    }
    _lenis.scrollTo(target, options);
  } else if (typeof target !== "string" && typeof target !== "number") {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const setRef = useCallback((node: LenisRef | null) => {
    _lenis = node?.lenis ?? null;
  }, []);

  // Every link to a #section on the current page glides there, site-wide.
  useSmoothHashScroll();

  useEffect(() => {
    let rafId: number;
    function update(time: number) {
      _lenis?.raf(time);
      rafId = requestAnimationFrame(update);
    }
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Lenis keeps its own scroll position across client-side navigations, so a
  // new route would otherwise open wherever the previous page was scrolled to.
  // Jump to the top on every route change — except back/forward (let the
  // browser restore the old position) and links to a #hash.
  const pathname = usePathname();
  const isPopRef = useRef(false);
  const firstRef = useRef(true);

  useEffect(() => {
    const onPop = () => {
      isPopRef.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    if (isPopRef.current) {
      isPopRef.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo(0, 0);
    _lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return (
    <ReactLenis
      ref={setRef}
      root
      options={{
        autoRaf: false, // Drive manually for maximum frame rate accuracy
        virtualScroll: holdVirtualScroll,
      }}
    >
      {children}
    </ReactLenis>
  );
}

