import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo/meta";
import { ClientBoot } from "@/components/ClientBoot";
import { Header, MobileBar, UtilityBar } from "@/components/Header";
import { Cta, Footer } from "@/components/Closing";
import { AboutPage } from "@/components/AboutPage";
import { aboutFaqs } from "@/lib/doctor";
import { breadcrumbNode, faqNode, IDS, pageGraph, webpageNode } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "About Dr. Dharna Gupta | Gynaecologist in Dwarka",
  description: "Dr. Dharna Gupta, MBBS, DGO, DNB, MNAMS, FMAS, FICOG, CIMP, is Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital, Dwarka.",
  path: "/about-us/",
});

const url = "/about-us/";
const description = "Dr. Dharna Gupta, MBBS, DGO, DNB, MNAMS, FMAS, FICOG, CIMP, is Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital, Dwarka.";
const jsonLd = pageGraph(
  webpageNode({
    url,
    name: "About Dr. Dharna Gupta",
    description,
    type: "ProfilePage",
    extra: {
      mainEntity: { "@id": IDS.doctor },
      about: { "@id": IDS.doctor },
    },
  }),
  faqNode(url, aboutFaqs),
  breadcrumbNode(url, [{ name: "About Dr. Gupta", url }]),
);

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot />
      <UtilityBar />
      <Header home="/" />
      <main id="main">
        <AboutPage />
        <Cta />
      </main>
      <Footer />
      <MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
