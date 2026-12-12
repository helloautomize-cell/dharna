import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { PageShell } from "@/components/PageShell";
import { LegalPage } from "@/components/LegalPage";
import { legalDocs } from "@/lib/legal";
import { legalPageGraph } from "@/lib/seo/schema";

const doc = legalDocs[5];
export const metadata: Metadata = pageMeta({
  title: doc.title,
  description: doc.metaDescription,
  path: doc.slug,
});

export default function Page() {
  return (
    <PageShell jsonLd={legalPageGraph(doc)}>
      <LegalPage doc={doc} />
    </PageShell>
  );
}
