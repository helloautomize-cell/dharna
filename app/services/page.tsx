import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicesHub } from "@/components/ServicesHub";
import { guides, navGroups } from "@/lib/guides";
import { pageMeta } from "@/lib/seo/meta";
import { breadcrumbNode, IDS, itemListNode, pageGraph, webpageNode } from "@/lib/seo/schema";

const url = "/services/";
const title = "Areas of care in Dwarka";
const description = "Browse 16 plain-language guides from Dr. Dharna Gupta on fertility, pregnancy, gynaecology, keyhole surgery, robotic surgery and menopause care in Dwarka.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: url,
  markdown: true,
});

const servicesList = itemListNode({
  url,
  name: "Areas of care",
  items: navGroups.flatMap((group) => guides.filter((guide) => guide.group === group)).map((guide) => ({ name: guide.name, url: guide.slug, description: guide.description })),
});

const jsonLd = pageGraph(
  webpageNode({
    url,
    name: title,
    description,
    type: "CollectionPage",
    extra: {
      about: [{ "@id": IDS.clinic }, { "@id": IDS.doctor }],
      mainEntity: { "@id": servicesList["@id"] },
    },
  }),
  servicesList,
  breadcrumbNode(url, [{ name: "Areas of care", url }]),
);

export default function Page() {
  return (
    <PageShell jsonLd={jsonLd}>
      <ServicesHub />
    </PageShell>
  );
}
