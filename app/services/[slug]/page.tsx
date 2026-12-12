import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientBoot } from "@/components/ClientBoot";
import { Header, MobileBar, UtilityBar } from "@/components/Header";
import { Footer } from "@/components/Closing";
import { TreatmentGuide, type RelatedCareLink } from "@/components/TreatmentGuide";
import { guides, guideBySegment } from "@/lib/guides";
import { relatedGuides } from "@/lib/guides/related";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo/meta";
import { guideSchemaNodes, pageGraph } from "@/lib/seo/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug.split("/").filter(Boolean).pop()! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySegment((await params).slug);
  if (!g) return {};
  return pageMeta({
    title: g.metaTitle,
    description: g.description,
    path: g.slug,
    type: "article",
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySegment((await params).slug);
  if (!g) notFound();
  const jsonLd = pageGraph(...guideSchemaNodes(g));
  const related: RelatedCareLink[] = relatedGuides(g).map((guide) => {
    const service = services.find((item) => item.slug === guide.slug);
    return {
      slug: guide.slug,
      name: guide.name,
      line: service?.line ?? guide.description,
      icon: service?.icon ?? "notes",
      tint: service?.tint ?? "teal",
    };
  });
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot />
      <UtilityBar />
      <Header home="/" />
      <main id="main"><TreatmentGuide g={g} related={related} /></main>
      <Footer />
      <MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
