"use client";

import { useState, type ReactNode } from "react";

export type BlogAccordionItem = {
  key: string;
  header: ReactNode;
  content: ReactNode;
  /** Overrides the default trigger button className for this item. */
  headerClassName?: string;
};

export type BlogAccordionProps = {
  items: BlogAccordionItem[];
  /**
   * Controlled open index. When omitted, the accordion manages its own
   * single-open state internally (uncontrolled), defaulting to none open.
   */
  openIndex?: number | null;
  /** Called when a trigger is clicked, with the next open index (or null to close). */
  onOpenIndexChange?: (index: number | null) => void;
  /** Wrapper className — defaults to the shared card look used across the site. */
  className?: string;
};

const DEFAULT_HEADER_CLASS =
  "flex w-full cursor-pointer items-center justify-between gap-5 px-7 py-6 text-left font-poppins text-lg font-semibold text-[var(--color-haiti)]";

export default function BlogAccordion({
  items,
  openIndex: controlledOpenIndex,
  onOpenIndexChange,
  className = "mt-7 overflow-hidden rounded-2xl border border-[var(--color-violet-92)] bg-[var(--color-blog-panel)]",
}: BlogAccordionProps) {
  const [uncontrolledOpenIndex, setUncontrolledOpenIndex] = useState<number | null>(null);
  const isControlled = controlledOpenIndex !== undefined;
  const openIndex = isControlled ? controlledOpenIndex : uncontrolledOpenIndex;

  const toggle = (index: number) => {
    const next = openIndex === index ? null : index;
    if (!isControlled) setUncontrolledOpenIndex(next);
    onOpenIndexChange?.(next);
  };

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.key} className={i < items.length - 1 ? "border-b border-[var(--color-violet-92)]" : ""}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              className={item.headerClassName ?? DEFAULT_HEADER_CLASS}
            >
              {item.header}
              <span
                className={
                  "flex-none font-light text-[22px] leading-none text-[var(--color-dolphin)] transition-transform duration-200 " +
                  (isOpen ? "rotate-45" : "")
                }
              >
                +
              </span>
            </button>
            <div
              className="blog-accordion-panel grid"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden">{item.content}</div>
            </div>
          </div>
        );
      })}
      <style jsx>{`
        .blog-accordion-panel {
          transition: grid-template-rows 0.25s ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .blog-accordion-panel {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
