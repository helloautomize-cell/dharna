import { concerns, services } from "@/lib/content";
import { answers } from "@/lib/answers";
import { FinderClient, type SearchItem } from "./FinderClient";

// Extra words patients actually type, so search finds the right situation.
const concernWords: Record<string, string> = {
  conceive: "trying baby conceive conceiving infertility fertility ivf iui ovulation sperm egg not getting pregnant",
  pregnant: "pregnant pregnancy positive test missed period first scan early pregnancy",
  highrisk: "high risk sugar diabetes gdm blood pressure bp twins thyroid rh negative low placenta previous caesarean",
  periods: "periods irregular painful heavy bleeding pcos pcod cramps acne cycle delayed period",
  surgery: "surgery operation laparoscopy keyhole robotic hysterectomy fibroid cyst second opinion",
  loss: "miscarriage pregnancy loss abortion bleeding in pregnancy recurrent loss",
  menopause: "menopause hot flushes perimenopause midlife sleep bones mood night sweats",
  checkup: "check up checkup pap smear hpv vaccine screening breast routine annual",
};

const pages: SearchItem[] = [
  { kind: "Page", label: "Clinic timings and address", sub: "Visit us: hours, map, parking and the metro", href: "/contact/", icon: "pin", words: "timings hours time open address location map directions parking metro dwarka sector 22 clinic contact phone" },
  { kind: "Page", label: "Your first visit", sub: "What to bring and what happens in the room", href: "/first-visit/", icon: "notes", words: "first visit what to bring reports documents examination nervous new patient" },
  { kind: "Page", label: "About Dr. Dharna Gupta", sub: "Training, qualifications and where she works", href: "/about-us/", icon: "steth", words: "doctor about qualifications experience degrees dharna gupta venkateshwar hospital" },
  { kind: "Page", label: "All questions and answers", sub: "Search every answer on the site", href: "/faq/", icon: "chat", words: "faq questions answers help" },
];

export function Finder() {
  const index: SearchItem[] = [
    ...concerns.map((c) => ({ kind: "Situation" as const, label: c.label.charAt(0).toUpperCase() + c.label.slice(1), sub: c.first, id: c.id, words: `${c.label} ${c.topic} ${concernWords[c.id] ?? ""}` })),
    ...services.map((s) => ({ kind: "Treatment" as const, label: s.title, sub: s.line, href: s.slug, icon: s.icon, words: `${s.title} ${s.group} ${s.line}` })),
    ...answers.map((a) => ({ kind: "Answer" as const, label: a.title, sub: `${a.readMins} min read`, href: `/answers/${a.slug}/`, icon: a.icon, words: `${a.title} ${a.keyword} ${a.topic} ${a.category}` })),
    ...pages,
  ];
  return <FinderClient concerns={concerns} index={index} />;
}
