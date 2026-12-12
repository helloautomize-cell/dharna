import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { ClientBoot } from "@/components/ClientBoot";
import { Header, MobileBar, UtilityBar } from "@/components/Header";
import { Footer } from "@/components/Closing";
import { VisitPage } from "@/components/VisitPage";
import { visitFaqs, moreVisitFaqs } from "@/lib/visit";
import { breadcrumbNode, faqNode, IDS, pageGraph, webpageNode } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "Visit Women Care Clinic, Dwarka",
  description: "Address, opening hours, phone, WhatsApp, metro and car directions for Women Care Clinic, Sector 22, Dwarka, and Venkateshwar Hospital.",
  path: "/contact/",
  markdown: true,
});

const url = "/contact/";
const description = "Address, opening hours, phone, WhatsApp, metro and car directions for Women Care Clinic, Sector 22, Dwarka, and Venkateshwar Hospital.";
const jsonLd = pageGraph(
  webpageNode({
    url,
    name: "Visit Women Care Clinic, Dwarka",
    description,
    type: "ContactPage",
    extra: {
      about: [{ "@id": IDS.clinic }, { "@id": IDS.hospital }],
      mainEntity: { "@id": IDS.clinic },
    },
  }),
  faqNode(url, [...visitFaqs, ...moreVisitFaqs]),
  breadcrumbNode(url, [{ name: "Visit us", url }]),
);

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot /><UtilityBar /><Header home="/" />
      <main id="main"><VisitPage /></main>
      <Footer /><MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
