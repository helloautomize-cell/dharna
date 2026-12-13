// Shared shape for every treatment guide page. Copy rules: plain English, no dashes, no outcome or success claims.
export type Fact = { k: string; v: string; s: string };
export type ExplorerItem = { key: string; name: string; art?: string; what: string; how: string; after: string };
export type Guide = {
  slug: string;
  name: string; // short name, used in nav and breadcrumbs
  group: "Fertility" | "Pregnancy" | "Surgery" | "Gynaecology" | "Midlife";
  icon: string; // Icon + careArt key
  metaTitle: string;
  description: string;
  reviewed: string;
  inShort: string;
  hero: { eyebrow: string; h1: string; accent: string; lede: string; visual: "ports" | "art"; photo?: { src: string; alt: string } };
  facts: Fact[];
  factsNote?: string;
  intro: { title: string; accent: string; paras: string[] };
  types?: { title: string; accent: string; items: { h: string; accent: string; p: string; note: string }[] };
  explorer: { eyebrow: string; title: string; accent: string; visual?: "womb" | "art"; caption?: string; labels: [string, string, string]; items: ExplorerItem[] };
  compare?: { title: string; accent: string; intro: string; cols: [string, string]; rows: [string, string, string][]; note?: string };
  journey: { title: string; accent: string; steps: { when: string; h: string; p: string }[] };
  timeline: { title: string; accent: string; intro: string; unit: string; max: number; start: number; ticks: string[]; stages: { at: number; h: string; items: string[] }[] };
  risks: { title: string; accent: string; leftTitle: string; left: string[]; rightTitle: string; right: string[]; stat?: { big: string; text: string; dots?: number }; context?: string };
  warning: { intro: string; items: string[] };
  faqs: { q: string; a: string }[];
  sources: { t: string; u: string }[];
  cta: { h: string; accent: string; p: string; topic: string };
  legal?: string;
  approach?: string[];
  deep?: { title: string; accent: string; paras: string[] };
  myths?: { m: string; f: string }[];
};
