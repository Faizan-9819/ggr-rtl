"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

// Global singleton so modals can stop/start lenis without a context
let _lenis: Lenis | null = null;

export function lenisStop() {
  _lenis?.stop();
}
export function lenisStart() {
  _lenis?.start();
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      syncTouch: false,
    });

    _lenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      _lenis = null;
    };
  }, []);

  return <>{children}</>;
}
