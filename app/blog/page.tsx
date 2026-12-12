import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { PageShell } from "@/components/PageShell";
import { BlogHub } from "@/components/BlogHub";
import { abs } from "@/lib/seo/url";
import { breadcrumbNode, IDS, pageGraph, webpageNode } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "Health notes",
  description: "Plain-language women's health articles on periods, PCOS, fertility, pregnancy, fibroids, endometriosis, surgery and menopause.",
  path: "/blog/",
});

const url = "/blog/";
const absoluteUrl = abs(url);
const description = "Plain-language women's health articles on periods, PCOS, fertility, pregnancy, fibroids, endometriosis, surgery and menopause.";
const jsonLd = pageGraph(
  webpageNode({
    url,
    name: "Health notes",
    description,
    type: "CollectionPage",
    extra: { mainEntity: { "@id": `${absoluteUrl}#blog` } },
  }),
  {
    "@type": "Blog",
    "@id": `${absoluteUrl}#blog`,
    name: "Health notes",
    url: absoluteUrl,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${absoluteUrl}#webpage` },
    publisher: { "@id": IDS.organization },
    editor: { "@id": IDS.doctor },
  },
  breadcrumbNode(url, [{ name: "Health notes", url }]),
);

export default function Page() {
  return (
    <PageShell jsonLd={jsonLd}>
      <BlogHub />
    </PageShell>
  );
}
