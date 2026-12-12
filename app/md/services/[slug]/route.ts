import { guideBySegment, guides } from "@/lib/guides";
import { guideMarkdown } from "@/lib/llm/markdown";
import { abs, SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug.split("/").filter(Boolean).pop()! }));
}

function markdownResponse(markdown: string, canonicalPath: string) {
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      Link: `<${abs(canonicalPath)}>; rel="canonical", <${SITE_URL}/llms.txt>; rel="describedby"`,
    },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySegment((await params).slug);
  if (!guide) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return markdownResponse(guideMarkdown(guide), guide.slug);
}
