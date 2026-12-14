import { slugify } from "./ids";

export type AnswerBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "keyPoints"; items: string[] }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type AnswerSection = {
  id: string;
  title: string;
  blocks: AnswerBlock[];
};

export type ParsedAnswer = {
  quickAnswer: string;
  keyPoints: string[];
  sections: AnswerSection[];
  faqs: { q: string; a: string }[];
  consult: string;
  related: { label: string; href: string }[];
  references: string[];
  disclaimer: string;
};

function isTableLine(line: string): boolean {
  return line.trim().startsWith("|") && line.trim().endsWith("|");
}

function tableCells(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isTableDivider(line: string): boolean {
  return tableCells(line).every((cell) => /^:?-{3,}:?$/.test(cell));
}

function startsBlock(line: string): boolean {
  const value = line.trim();
  return !value || /^#{1,3}\s/.test(value) || value.startsWith(">") || isTableLine(value) || /^-\s+/.test(value) || /^\d+\.\s+/.test(value);
}

export function parseAnswerBlocks(markdown: string): AnswerBlock[] {
  const lines = markdown.trim().split(/\r?\n/);
  const blocks: AnswerBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length as 1 | 2 | 3, text: heading[2].trim() });
      i += 1;
      continue;
    }

    if (line.startsWith(">")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        const inner = lines[i].trim().replace(/^>\s?/, "").trim();
        if (inner.startsWith("- ")) items.push(inner.slice(2).trim());
        i += 1;
      }
      blocks.push({ type: "keyPoints", items });
      continue;
    }

    if (isTableLine(line)) {
      const rows: string[][] = [];
      while (i < lines.length && isTableLine(lines[i])) {
        if (!isTableDivider(lines[i])) rows.push(tableCells(lines[i]));
        i += 1;
      }
      const [head = [], ...body] = rows;
      blocks.push({ type: "table", head, rows: body });
      continue;
    }

    if (/^-\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line);
      const items: string[] = [];
      const pattern = ordered ? /^\d+\.\s+/ : /^-\s+/;
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(pattern, "").trim());
        i += 1;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const parts = [line];
    i += 1;
    while (i < lines.length && !startsBlock(lines[i])) {
      parts.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: "paragraph", text: parts.join(" ") });
  }

  return blocks;
}

function linkParts(item: string): { label: string; href: string } {
  const match = item.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  return match ? { label: match[1], href: match[2] } : { label: item, href: "#" };
}

function paragraphs(section?: AnswerSection): string[] {
  return section?.blocks.filter((block): block is Extract<AnswerBlock, { type: "paragraph" }> => block.type === "paragraph").map((block) => block.text) ?? [];
}

function firstList(section?: AnswerSection): string[] {
  return section?.blocks.find((block): block is Extract<AnswerBlock, { type: "list" }> => block.type === "list")?.items ?? [];
}

export function parseAnswerArticle(markdown: string): ParsedAnswer {
  const blocks = parseAnswerBlocks(markdown);
  const sections: AnswerSection[] = [];
  let quickAnswer = "";
  let keyPoints: string[] = [];
  let current: AnswerSection | undefined;
  let inQuickAnswer = false;

  for (const block of blocks) {
    if (block.type === "heading" && block.level === 1) continue;
    if (block.type === "heading" && block.level === 2) {
      inQuickAnswer = block.text.toLowerCase() === "quick answer";
      if (!inQuickAnswer) {
        current = { id: slugify(block.text), title: block.text, blocks: [] };
        sections.push(current);
      }
      continue;
    }
    if (inQuickAnswer) {
      if (block.type === "paragraph" && !quickAnswer) quickAnswer = block.text;
      if (block.type === "keyPoints") keyPoints = block.items;
      continue;
    }
    current?.blocks.push(block);
  }

  const byTitle = (title: string) => sections.find((section) => section.title.toLowerCase() === title.toLowerCase());
  const faqSection = byTitle("FAQs");
  const faqs: { q: string; a: string }[] = [];
  let openFaq: { q: string; a: string[] } | undefined;
  for (const block of faqSection?.blocks ?? []) {
    if (block.type === "heading" && block.level === 3) {
      if (openFaq) faqs.push({ q: openFaq.q, a: openFaq.a.join(" ") });
      openFaq = { q: block.text, a: [] };
    } else if (block.type === "paragraph" && openFaq) {
      openFaq.a.push(block.text);
    }
  }
  if (openFaq) faqs.push({ q: openFaq.q, a: openFaq.a.join(" ") });

  const referenceSection = byTitle("References");
  const referenceParagraphs = paragraphs(referenceSection);
  const mainSections = sections.filter((section) => !["faqs", "consult dr. dharna gupta", "related reading", "references"].includes(section.title.toLowerCase()));

  return {
    quickAnswer,
    keyPoints,
    sections: mainSections,
    faqs,
    consult: paragraphs(byTitle("Consult Dr. Dharna Gupta")).join(" "),
    related: firstList(byTitle("Related reading")).map(linkParts),
    references: firstList(referenceSection),
    disclaimer: referenceParagraphs.find((text) => text.startsWith("This page offers")) ?? referenceParagraphs[0] ?? "",
  };
}
