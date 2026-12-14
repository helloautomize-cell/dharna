import { answerBySlug, answers } from "@/lib/answers";
import { answerMarkdown } from "@/lib/llm/markdown";
import { abs, SITE_URL } from "@/lib/seo/url";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return answers.map((answer) => ({ slug: answer.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const answer = answerBySlug((await params).slug);
  if (!answer) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const canonicalPath = `/answers/${answer.slug}/`;
  return new Response(answerMarkdown(answer), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      Link: `<${abs(canonicalPath)}>; rel="canonical", <${SITE_URL}/llms.txt>; rel="describedby"`,
    },
  });
}
