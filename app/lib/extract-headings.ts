export type Heading = { id: string; text: string; level: number };

export function extractHeadings(html: string): {
  headings: Heading[];
  contentWithIds: string;
} {
  const headings: Heading[] = [];
  const slugCount: Record<string, number> = {};

  const contentWithIds = html.replace(
    /<h2([^>]*)>(.*?)<\/h2>/gi,
    (_, attrs: string, inner: string) => {
      const text = inner.replace(/<[^>]*>/g, "").trim();
      const base = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      slugCount[base] = (slugCount[base] ?? 0) + 1;
      const id = slugCount[base] > 1 ? `${base}-${slugCount[base]}` : base;
      headings.push({ id, text, level: 2 });
      return `<h2${attrs} id="${id}">${inner}</h2>`;
    },
  );

  return { headings, contentWithIds };
}
