// Blog data model. Posts are not written yet: the hub shows planned topics, and
// /blog/example-post-blueprint/ shows the structure every post follows (up to about 3,000 words).
// To publish a post: add an object of type Post to `posts`, write its sections, set draft: false.
import type { IconName } from "./content";

export type Block =
  | { t: "p"; text: string }
  | { t: "list"; items: string[] }
  | { t: "callout"; tone: "note" | "warn" | "tip"; title: string; text: string }
  | { t: "figure"; src?: string; alt: string; caption: string }
  | { t: "table"; head: string[]; rows: string[][] };
export type Section = { id: string; h2: string; words: number; purpose: string; blocks: Block[]; h3?: string[] };
export type Post = {
  slug: string; // /blog/<slug>/
  title: string; // 60 characters max for SEO title
  dek: string; // one-line summary under the title
  description: string; // meta description, 155 characters max
  category: string;
  icon: IconName;
  published: string; // ISO date; keep original dates when migrating old posts
  updated?: string;
  readMins: number;
  inBrief: string[]; // 3 to 5 short answer-first points
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: { services: string[]; posts?: string[] };
  video?: { youtubeId: string; title: string };
  draft?: boolean;
};

export const blogCats: { k: string; icon: IconName }[] = [
  { k: "Periods and PCOS", icon: "cycle" },
  { k: "Fertility", icon: "seed" },
  { k: "Pregnancy", icon: "bump" },
  { k: "Surgery explained", icon: "scope" },
  { k: "Midlife and menopause", icon: "moon" },
  { k: "Screening", icon: "steth" },
];

// Planned topics shown on the blog hub until real posts are published.
export const plannedTopics: { title: string; cat: string; mins: number; art?: string }[] = [
  { title: "Heavy periods: when to see a doctor, and what the tests show", cat: "Periods and PCOS", mins: 11 },
  { title: "PCOS and weight: what actually helps, in plain words", cat: "Periods and PCOS", mins: 12 },
  { title: "Fibroids found on a scan: do they always need treatment?", cat: "Surgery explained", mins: 13, art: "fibroid" },
  { title: "Endometriosis: why diagnosis takes years, and how to shorten it", cat: "Periods and PCOS", mins: 12, art: "bloom" },
  { title: "Your first fertility tests: a checklist for both partners", cat: "Fertility", mins: 10, art: "calendar" },
  { title: "Thyroid in pregnancy: what your TSH number means", cat: "Pregnancy", mins: 9 },
  { title: "Gestational diabetes: the glucose test and what comes next", cat: "Pregnancy", mins: 11 },
  { title: "Keyhole, robot-assisted or open surgery: how the choice is made", cat: "Surgery explained", mins: 12, art: "robot" },
  { title: "Hot flushes and sleep: menopause care options explained", cat: "Midlife and menopause", mins: 11 },
  { title: "The HPV vaccine in India: who, when and how many doses", cat: "Screening", mins: 8, art: "shield" },
  { title: "Pap smear and HPV test: what is checked and how often", cat: "Screening", mins: 9 },
  { title: "Bones after 45: calcium, vitamin D and a simple plan", cat: "Midlife and menopause", mins: 9 },
];

// The blueprint: section skeleton with word budgets adding up to about 3,000 words.
export const blueprint: Post = {
  slug: "example-post-blueprint",
  title: "Example: [Condition]: symptoms, tests and treatment options",
  dek: "One sentence that tells a worried reader what she will understand by the end of this article.",
  description: "Meta description, 155 characters max: what the condition is, the key question this post answers, and that it is reviewed by Dr. Dharna Gupta.",
  category: "Periods and PCOS",
  icon: "notes",
  published: "2027-01-15",
  updated: "2027-01-15",
  readMins: 14,
  inBrief: [
    "Answer-first point 1: what it is, in one short sentence.",
    "Point 2: the most common symptom, and when it is not normal.",
    "Point 3: the main test, and what it shows.",
    "Point 4: treatment options in one line, not only surgery.",
    "Point 5: when to see a doctor soon.",
  ],
  sections: [
    { id: "what", h2: "What is [condition]?", words: 300, purpose: "Define it in plain words. Explain every medical term the first time. One simple diagram.", h3: [], blocks: [{ t: "figure", alt: "Labelled illustration of the body part involved", caption: "Illustration caption, 1 line" }] },
    { id: "symptoms", h2: "Symptoms to watch for", words: 350, purpose: "A scannable list, then a short paragraph on what is common but not normal.", h3: ["Common symptoms", "Symptoms that need a doctor soon"], blocks: [{ t: "list", items: ["Symptom", "Symptom", "Symptom"] }, { t: "callout", tone: "warn", title: "See a doctor urgently if", text: "Red-flag symptoms, with 108 / 112 for emergencies." }] },
    { id: "causes", h2: "Why it happens", words: 300, purpose: "Known causes and risk factors. Say plainly what is not known. No blame.", h3: ["Risk factors", "Myths"], blocks: [] },
    { id: "tests", h2: "How it is diagnosed", words: 400, purpose: "The visit, the examination (with consent and a chaperone), and each test: what it is, how it feels, what it shows.", h3: ["At the consultation", "Scans", "Blood tests"], blocks: [{ t: "table", head: ["Test", "What it shows", "How long it takes"], rows: [["Test 1", "Finding", "Time"], ["Test 2", "Finding", "Time"]] }] },
    { id: "options", h2: "Treatment options", words: 650, purpose: "Every option fairly: watching, lifestyle, medicines (no brand names), procedures, surgery. Who each suits, benefits and downsides.", h3: ["Watchful waiting", "Medicines", "Procedures", "Surgery: keyhole, robot-assisted or open"], blocks: [{ t: "table", head: ["Option", "Who it may suit", "Things to know"], rows: [["Option", "Suits", "Notes"]] }, { t: "callout", tone: "note", title: "Dr. Gupta's note", text: "A short, factual line in her voice, approved by her in writing." }] },
    { id: "fertility", h2: "Pregnancy and fertility", words: 250, purpose: "How the condition and its treatment affect plans for a baby. Honest, no promises.", h3: [], blocks: [] },
    { id: "living", h2: "Living with it day to day", words: 300, purpose: "Practical self-care, food, work, exercise, mood. When to come back for review.", h3: [], blocks: [{ t: "callout", tone: "tip", title: "Try this", text: "One practical, safe tip." }] },
    { id: "questions", h2: "Questions to ask your doctor", words: 150, purpose: "A short printable list the reader can bring to her visit.", h3: [], blocks: [{ t: "list", items: ["Question", "Question", "Question"] }] },
  ],
  faqs: [
    { q: "FAQ 1: a real patient question (40 to 80 word answer)", a: "Answer." },
    { q: "FAQ 2", a: "Answer." },
    { q: "FAQ 3", a: "Answer." },
    { q: "FAQ 4", a: "Answer." },
    { q: "FAQ 5", a: "Answer." },
  ],
  sources: [
    { label: "Guideline body, title, year", url: "https://www.nice.org.uk/" },
    { label: "Indian source (FOGSI, ICMR or MoHFW), title, year", url: "https://www.icmr.gov.in/" },
    { label: "Systematic review, journal, year", url: "https://www.cochranelibrary.com/" },
  ],
  related: { services: ["/services/pcos-management/", "/services/fibroids-treatment-delhi/", "/services/endometriosis-treatment-delhi/"] },
  video: { youtubeId: "", title: "Optional: Dr. Gupta explains [topic] (from her YouTube channel)" },
  draft: true,
};

export const posts: Post[] = []; // real posts go here
