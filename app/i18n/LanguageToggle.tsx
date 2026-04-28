"use client";
import clsx from "clsx";
import { useLanguage } from "./LanguageProvider";
import type { Locale } from "./config";

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "nl", label: "NL" },
];

export default function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={clsx(
        "inline-flex items-center rounded-[8px] border border-black/10 bg-white p-[2px]",
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const active = opt.code === locale;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={opt.code === "en" ? "English" : "Nederlands"}
            className={clsx(
              "px-[10px] py-[5px] rounded-[6px] font-sans font-semibold text-[12px] leading-none transition-colors cursor-pointer",
              active
                ? "bg-[var(--color-violet-42)] text-white"
                : "text-[var(--color-haiti)] hover:text-[var(--color-violet-42)]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
