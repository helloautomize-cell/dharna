import { pageMarkdown, type MarkdownPageKey } from "@/lib/llm/markdown";
import { abs, SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";
export const dynamicParams = false;

const pages = ["first-visit", "contact", "faq", "services", "answers"] as const satisfies readonly MarkdownPageKey[];
const canonicalPaths: Record<MarkdownPageKey, string> = {
  "first-visit": "/first-visit/",
  contact: "/contact/",
  faq: "/faq/",
  services: "/services/",
  answers: "/answers/",
};

export function generateStaticParams() {
  return pages.map((page) => ({ page }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ page: string }> }) {
  const key = (await params).page as MarkdownPageKey;
  if (!pages.includes(key)) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const markdown = pageMarkdown(key);
  if (!markdown) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      Link: `<${abs(canonicalPaths[key])}>; rel="canonical", <${SITE_URL}/llms.txt>; rel="describedby"`,
    },
  });
}
