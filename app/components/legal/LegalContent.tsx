import type { ReactNode } from "react";
import { legalSectionId } from "./LegalDocument";

/* Building blocks shared by the long-form legal pages (Terms and Conditions,
   Data Processing Agreement): the same headings, lists, tables and links. */

export const LINK_CLASS =
  "font-medium text-[#5b2dce] underline underline-offset-[4px] transition-colors hover:text-[#0a0516]";

export function LegalHero({ title }: { title: string }) {
  return (
    <section className="relative mx-3.5 overflow-hidden rounded-[13px] bg-[#0a0516] pt-[72px] pb-[56px] md:pt-[96px] md:pb-[80px]">
      <div className="fix relative flex flex-col items-center gap-3 text-center">
        <h1 className="font-bricolage text-[clamp(40px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.045em] text-white">
          {title}
        </h1>
      </div>
    </section>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2
        id={legalSectionId(title)}
        className="pt-2 font-bricolage text-[26px] leading-[1.2] font-semibold tracking-[-0.03em] text-[#0a0516]">
        {title}
      </h2>
      <div className="flex flex-col gap-3 font-sans text-[16px] leading-[1.7] text-[#625a70]">
        {children}
      </div>
    </section>
  );
}

export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-[#5b2dce]">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return <p className="font-semibold text-[#0a0516]">{children}</p>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[#0a0516]">{children}</strong>;
}

export function Table({
  head,
  rows,
  minWidth = 520,
}: {
  head: string[];
  rows: ReactNode[][];
  /** Below this width the table scrolls sideways instead of squashing. */
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-[10px] border border-[#e6e1ee]">
      <table
        style={{ minWidth }}
        className="w-full border-collapse text-left text-[15px] leading-[1.6]"
      >
        <thead className="bg-[#f5f2fa] text-[#0a0516]">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-[#e6e1ee] align-top">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`px-4 py-3 ${i === 0 ? "font-medium text-[#0a0516]" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Mail({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className={LINK_CLASS}>
      {email}
    </a>
  );
}
