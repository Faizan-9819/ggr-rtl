"use client";

import { ReactNode, useCallback } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";

// Global pointer so modals can stop/start scroll without a context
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
    <ReactLenis ref={setRef} root>
      {children}
    </ReactLenis>
  );
}
