import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { ClientBoot } from "@/components/ClientBoot";
import { Header, MobileBar, UtilityBar } from "@/components/Header";
import { Cta, Footer } from "@/components/Closing";
import { FirstVisitPage } from "@/components/FirstVisitPage";
import { firstVisitFaqs, steps } from "@/lib/visit";
import { STATIC_CONTENT_REVIEWED } from "@/lib/seo/dates";
import { breadcrumbNode, faqNode, firstVisitTopic, howToNode, medicalWebpageNode, pageGraph } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "First gynaecologist visit in Dwarka",
  description: "What to bring, what happens in the room, how examinations are explained, and which questions to ask at your first gynaecologist visit in Dwarka.",
  path: "/first-visit/",
  markdown: true,
});

const url = "/first-visit/";
const description = "What to bring, what happens in the room, how examinations are explained, and which questions to ask at your first gynaecologist visit in Dwarka.";
const topic = firstVisitTopic(url);
const jsonLd = pageGraph(
  medicalWebpageNode({
    url,
    name: "First gynaecologist visit in Dwarka",
    headline: "Your first visit",
    description,
    topics: [topic],
    lastReviewed: STATIC_CONTENT_REVIEWED,
    dateModified: STATIC_CONTENT_REVIEWED,
  }),
  topic,
  howToNode({
    url,
    name: "What happens at your first visit",
    description: "The usual sequence of a first gynaecology consultation at Women Care Clinic.",
    steps: steps.map((step) => ({ h: step.h, accent: step.accent, p: step.p })),
  }),
  faqNode(url, firstVisitFaqs),
  breadcrumbNode(url, [{ name: "Your first visit", url }]),
);

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot /><UtilityBar /><Header home="/" />
      <main id="main"><FirstVisitPage /><Cta /></main>
      <Footer /><MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
