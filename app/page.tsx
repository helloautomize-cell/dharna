import type { Metadata } from "next";
import { ClientBoot } from "@/components/ClientBoot";
import { Header, MobileBar, UtilityBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Finder } from "@/components/Finder";
import { Bento } from "@/components/Bento";
import { ConsultStory } from "@/components/ConsultStory";
import { Chapters } from "@/components/Chapters";
import { Services } from "@/components/Services";
import { Surgery } from "@/components/Surgery";
import { DoctorStory } from "@/components/DoctorStory";
import { Clinic } from "@/components/Clinic";
import { FirstVisit, Faq, Cta, Visit, Footer } from "@/components/Closing";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo/meta";
import { faqNode, IDS, pageGraph, webpageNode } from "@/lib/seo/schema";

export const metadata: Metadata = pageMeta({
  title: "Dr. Dharna Gupta | Gynaecologist in Dwarka, Delhi",
  description: "Women Care Clinic, Sector 22, Dwarka. Fertility, pregnancy, high-risk pregnancy, laparoscopic and robotic gynaecological surgery, PCOS and menopause care.",
  path: "/",
});

const homeDescription = "Women Care Clinic, Sector 22, Dwarka. Fertility, pregnancy, high-risk pregnancy, laparoscopic and robotic gynaecological surgery, PCOS and menopause care.";
const jsonLd = pageGraph(
  webpageNode({
    url: "/",
    name: "Dr. Dharna Gupta | Gynaecologist in Dwarka, Delhi",
    description: homeDescription,
    breadcrumb: false,
    extra: {
      about: [{ "@id": IDS.doctor }, { "@id": IDS.clinic }],
      mainEntity: { "@id": IDS.clinic },
    },
  }),
  faqNode("/", faqs),
);

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <ClientBoot />
      <UtilityBar />
      <Header />
      <main id="main">
        <Hero />
        <Finder />
        <Bento />
        <ConsultStory />
        <Chapters />
        <Services />
        <Surgery />
        <DoctorStory />
        <Clinic />
        <FirstVisit />
        <Faq />
        <Cta />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
