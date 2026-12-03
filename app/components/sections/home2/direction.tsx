"use client";

import { createContext, useContext, type ReactNode } from "react";

/* Text direction of the homepage sections. /ar renders them right-to-left
   (Arabic-style layout); every other page that mounts them stays "ltr".
   Layout flips through `dir` and logical Tailwind classes (ms/me, ps/pe,
   start/end, text-start); this context is only for the JS that needs to
   know — Embla's `direction` option and the Audience strip's drag maths. */
export type Direction = "ltr" | "rtl";

const DirectionContext = createContext<Direction>("ltr");

export function DirectionProvider({
  value,
  children,
}: {
  value: Direction;
  children: ReactNode;
}) {
  return (
    <DirectionContext.Provider value={value}>
      {children}
    </DirectionContext.Provider>
  );
}

export function useDirection(): Direction {
  return useContext(DirectionContext);
}
