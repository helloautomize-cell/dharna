import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { PageShell } from "@/components/PageShell";
import { FaqPage } from "@/components/FaqPage";
import { allFaqs, faqCats } from "@/lib/faq";
import { breadcrumbNode, faqNode, pageGraph } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "Patient questions and answers",
  description: "Plain answers about appointments, first visits, fertility, pregnancy, periods, fibroids, endometriosis, surgery and menopause in Dwarka.",
  path: "/faq/",
  markdown: true,
});

const url = "/faq/";
const description = "Plain answers about appointments, first visits, fertility, pregnancy, periods, fibroids, endometriosis, surgery and menopause in Dwarka.";
const jsonLd = pageGraph(
  faqNode(url, allFaqs, { primary: true, name: "Patient questions and answers", description }),
  breadcrumbNode(url, [{ name: "Questions", url }]),
);

export default function Page() {
  return (
    <PageShell jsonLd={jsonLd}>
      <FaqPage items={allFaqs} cats={faqCats} />
    </PageShell>
  );
}
