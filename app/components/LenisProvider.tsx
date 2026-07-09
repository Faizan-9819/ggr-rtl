"use client";

import { ReactNode, useCallback, useEffect } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { frame, cancelFrame, type FrameData } from "motion/react";

let _lenis: LenisRef["lenis"] | null = null;

export function lenisStop() {
  _lenis?.stop();
}

export function lenisStart() {
  _lenis?.start();
}

// Drive Framer Motion's scroll-linked animations (useScroll/useTransform) off
// Lenis's own raf tick instead of the browser's native scroll event, so
// smooth-scroll and scroll-linked transforms never fall out of sync.
function FrameSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const instance = lenis;

    function update(data: FrameData) {
      instance.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [lenis]);

  return null;
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const setRef = useCallback((node: LenisRef | null) => {
    _lenis = node?.lenis ?? null;
  }, []);

  return (
    <ReactLenis
      ref={setRef}
      root
      options={{
        autoRaf: false,
      }}
    >
      <FrameSync />
      {children}
    </ReactLenis>
  );
}
