import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AnswersHub } from "@/components/AnswersHub";
import { answers } from "@/lib/answers";
import { pageMeta } from "@/lib/seo/meta";
import { breadcrumbNode, itemListNode, pageGraph, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";

const url = "/answers/";
const absoluteUrl = abs(url);
const description = "Plain-language fertility answer pages reviewed by Dr. Dharna Gupta, covering when to seek help, tests, unexplained infertility, IUI, IVF and treatment costs.";

export const metadata: Metadata = pageMeta({
  title: "Fertility answers",
  description,
  path: url,
  markdown: true,
});

const jsonLd = pageGraph(
  webpageNode({
    url,
    name: "Fertility answers",
    description,
    type: "CollectionPage",
    extra: { mainEntity: { "@id": `${absoluteUrl}#itemlist` } },
  }),
  itemListNode({
    url,
    name: "Fertility answer pages",
    items: answers.map((answer) => ({ name: answer.title, url: `/answers/${answer.slug}/`, description: answer.description })),
  }),
  breadcrumbNode(url, [{ name: "Answers", url }]),
);

export default function Page() {
  return (
    <PageShell jsonLd={jsonLd}>
      <AnswersHub />
    </PageShell>
  );
}
