import type { Metadata } from "next";
import { markdownPathFor } from "./markdown-path";

/** Rendered page titles receive this suffix through the root layout title template. */
const SUFFIX = " | Dr. Dharna Gupta";
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 160;

export function isPreviewBuild(): boolean {
  return process.env.PREVIEW_EXPORT === "1" || process.env.VERCEL_ENV === "preview";
}

/**
 * Pick a title that fits TITLE_MAX once rendered:
 * 1. use `base` as a plain title so the layout appends the doctor-name suffix;
 * 2. if the suffix overflows, use `base` absolutely;
 * 3. use the first fallback that fits absolutely.
 */
export function seoTitle(base: string, ...fallbacks: (string | undefined)[]): string | { absolute: string } {
  if (base.length + SUFFIX.length <= TITLE_MAX) return base;
  if (base.length <= TITLE_MAX) return { absolute: base };
  for (const fallback of fallbacks) {
    if (fallback && fallback.length <= TITLE_MAX) return { absolute: fallback };
  }
  return { absolute: base };
}

export function renderedTitle(title: string | { absolute: string }): string {
  return typeof title === "string" ? `${title}${SUFFIX}` : title.absolute;
}

/** Strip lightweight markup clutter and collapse whitespace for metadata text. */
export function cleanText(value: string): string {
  return value
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Fit copy to DESC_MIN-DESC_MAX where possible: trim at the last sentence boundary,
 * otherwise at a word boundary. Short trust-page copy is left short unless a tail is supplied.
 */
export function fitDescription(text: string, tail?: string): string {
  let out = cleanText(text).replace(/…\s*$/, "").trim();
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  if (out.length > DESC_MAX) {
    const cut = out.slice(0, DESC_MAX);
    const sentence = cut.match(/[\s\S]*[.!?](?=\s|$)/);
    out =
      sentence && sentence[0].trim().length >= DESC_MIN
        ? sentence[0].trim()
        : `${out.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "").trim()}…`;
  }
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  return out;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  fallbackTitle?: string;
  markdown?: boolean | string;
};

/** Page-level metadata with canonical URL plus matching Open Graph and Twitter fields. */
export function pageMeta({ title, description, path, type = "website", fallbackTitle, markdown }: PageMetaInput): Metadata {
  const titleMeta = seoTitle(title, fallbackTitle);
  const fullTitle = renderedTitle(titleMeta);
  const desc = fitDescription(description);
  const isService = path.startsWith("/services/") && path !== "/services/";
  const ogImage = isService ? `${path}opengraph-image/` : "/opengraph-image/";
  const twitterImage = isService ? `${path}twitter-image/` : "/twitter-image/";
  const markdownPath = typeof markdown === "string" ? markdown : markdown === true || (markdown === undefined && isService) ? markdownPathFor(path) : undefined;
  return {
    title: titleMeta,
    description: desc,
    alternates: {
      canonical: path,
      ...(markdownPath ? { types: { "text/markdown": markdownPath } } : {}),
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path,
      type,
      siteName: "Women Care Clinic",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, type: "image/png", alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [twitterImage],
    },
    ...(isPreviewBuild() ? { robots: { index: false, follow: false } } : {}),
  };
}
