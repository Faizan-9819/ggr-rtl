"use client";

import { ReactNode, useCallback } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";

let _lenis: LenisRef["lenis"] | null = null;

export function lenisStop() {
  _lenis?.stop();
}

export function lenisStart() {
  _lenis?.start();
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
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        lerp: 0.1,
      }}
    >
      {children}
    </ReactLenis>
  );
}
