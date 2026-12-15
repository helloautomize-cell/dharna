import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { AnswerArticle } from "@/components/AnswerArticle";
import { answerBySlug, answers } from "@/lib/answers";
import { pageMeta } from "@/lib/seo/meta";
import { answerSchemaNodes, pageGraph } from "@/lib/seo/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return answers.map((answer) => ({ slug: answer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const answer = answerBySlug((await params).slug);
  if (!answer) return {};
  return pageMeta({
    title: answer.metaTitle,
    description: answer.description,
    path: `/answers/${answer.slug}/`,
    type: "article",
    markdown: true,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const answer = answerBySlug((await params).slug);
  if (!answer) notFound();
  const jsonLd = answer.schemaJson ? JSON.parse(answer.schemaJson) as object : pageGraph(...answerSchemaNodes(answer));
  return (
    <PageShell jsonLd={jsonLd}>
      <AnswerArticle article={answer} />
    </PageShell>
  );
}
