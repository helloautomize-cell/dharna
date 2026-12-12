import { faqs as homeFaqs, type IconName } from "./content";
import { aboutFaqs } from "./doctor";
import { firstVisitFaqs, visitFaqs, moreVisitFaqs } from "./visit";
import { guides } from "./guides";

export type FaqItem = { q: string; a: string; cat: string; from?: { title: string; slug: string } };
export const faqCats: { k: string; icon: IconName; line: string }[] = [
  { k: "Booking and visits", icon: "calendar", line: "Appointments, timings, what to bring, getting here" },
  { k: "About Dr. Gupta", icon: "steth", line: "Training, qualifications and where she works" },
  { k: "Fertility", icon: "seed", line: "Tests, IUI, IVF and planning a pregnancy" },
  { k: "Pregnancy", icon: "bump", line: "Check-ups, high-risk care, birth and after" },
  { k: "Gynaecology", icon: "cycle", line: "Periods, PCOS, fibroids, endometriosis, contraception" },
  { k: "Surgery", icon: "scope", line: "Keyhole, hysteroscopic and robot-assisted surgery" },
  { k: "Midlife", icon: "moon", line: "Menopause, bones, sleep and mood" },
];

const seen = new Set<string>();
const add = (list: { q: string; a: string }[], cat: string, from?: FaqItem["from"]) =>
  list.flatMap((f) => {
    const key = f.q.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ ...f, cat, from }];
  });

export const allFaqs: FaqItem[] = [
  ...add([...homeFaqs, ...firstVisitFaqs, ...visitFaqs, ...moreVisitFaqs], "Booking and visits"),
  ...add(aboutFaqs, "About Dr. Gupta", { title: "About Dr. Gupta", slug: "/about-us/" }),
  ...guides.flatMap((g) => add(g.faqs, g.group, { title: g.name, slug: g.slug })),
];
