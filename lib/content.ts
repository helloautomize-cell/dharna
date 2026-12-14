export type IconName =
  | "seed" | "bloom" | "fibroid" | "bump" | "heartbeat" | "cradle" | "mother" | "leaf" | "cycle"
  | "scope" | "lens" | "robot" | "shield" | "moon" | "calendar" | "chat" | "steth"
  | "notes" | "path" | "clock" | "pin" | "phone" | "whatsapp" | "arrow" | "plus" | "check" | "sparkle" | "hands" | "play" | "rupee";

export type Service = {
  slug: string;
  group: "Fertility" | "Pregnancy" | "Surgery" | "Gynaecology" | "Midlife";
  title: string;
  accent: string; // one italic word from the title
  line: string;
  icon: IconName;
  tint: "teal" | "rose" | "sand";
};

// Guide links keep the old site's URLs so search rankings carry over.
export const services: Service[] = [
  { slug: "/services/infertility-treatment-in-delhi/", group: "Fertility", title: "Fertility care", accent: "Fertility", line: "Tests for both partners, ovulation tracking, IUI, and IVF when it is truly needed.", icon: "seed", tint: "rose" },
  { slug: "/services/preconceptional-counselling/", group: "Fertility", title: "Planning a pregnancy", accent: "Planning", line: "A check-up and a plan before you try, so your body is ready.", icon: "calendar", tint: "teal" },
  { slug: "/services/antenatal-checkup-care/", group: "Pregnancy", title: "Pregnancy check-ups", accent: "Pregnancy", line: "Regular visits, scans and tests, explained at every step.", icon: "bump", tint: "sand" },
  { slug: "/services/high-risk-pregnancy-specialist-in-dwarka/", group: "Pregnancy", title: "High-risk pregnancy", accent: "High-risk", line: "Closer care for diabetes, blood pressure, twins, low placenta and Rh-negative mothers.", icon: "heartbeat", tint: "rose" },
  { slug: "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/", group: "Pregnancy", title: "Labour pain relief", accent: "Labour", line: "Epidural pain relief in labour, discussed with you well before the day.", icon: "cradle", tint: "teal" },
  { slug: "/services/postnatal-care/", group: "Pregnancy", title: "After the birth", accent: "After", line: "Healing, feeding, sleep and mood in the weeks after your baby arrives.", icon: "mother", tint: "sand" },
  { slug: "/services/care-of-pregnancy-loss/", group: "Pregnancy", title: "Care after a loss", accent: "loss", line: "Gentle medical care, answers, and support for the next step, when you are ready.", icon: "leaf", tint: "rose" },
  { slug: "/services/pcos-management/", group: "Gynaecology", title: "PCOS and periods", accent: "PCOS", line: "Irregular, heavy or painful periods, acne and weight changes, looked at together.", icon: "cycle", tint: "teal" },
  { slug: "/services/fibroids-treatment-delhi/", group: "Gynaecology", title: "Fibroids and heavy bleeding", accent: "Fibroids", line: "Heavy or long periods, a swollen belly or pressure, with every option explained, not only surgery.", icon: "fibroid", tint: "rose" },
  { slug: "/services/endometriosis-treatment-delhi/", group: "Gynaecology", title: "Endometriosis and pelvic pain", accent: "Endometriosis", line: "Period pain that stops your life is worth a proper look. Medicines first, surgery when it helps.", icon: "bloom", tint: "teal" },
  { slug: "/services/laparoscopic-surgery-delhi/", group: "Surgery", title: "Laparoscopic surgery", accent: "Laparoscopic", line: "Keyhole surgery for fibroids, cysts, endometriosis and hysterectomy.", icon: "scope", tint: "sand" },
  { slug: "/services/hysteroscopic-surgery-delhi/", group: "Surgery", title: "Hysteroscopy", accent: "Hysteroscopy", line: "A thin camera to look inside the womb and treat polyps or a septum, with no cut.", icon: "lens", tint: "rose" },
  { slug: "/services/robotic-surgery-delhi/", group: "Surgery", title: "Robot-assisted surgery", accent: "Robotic", line: "Steady, precise instruments for complex operations, guided by the surgeon.", icon: "robot", tint: "teal" },
  { slug: "/services/family-planning-services/", group: "Gynaecology", title: "Family planning", accent: "Family", line: "Contraception choices explained, from pills to IUDs, so you pick what suits you.", icon: "shield", tint: "sand" },
  { slug: "/services/womens-health-specialist-in-dwarka-delhi/", group: "Midlife", title: "Menopause and midlife", accent: "Menopause", line: "Hot flushes, sleep, bones and mood, with a Credentialed IMS Menopause Practitioner.", icon: "moon", tint: "rose" },
  { slug: "/services/preventive-healthcare/", group: "Gynaecology", title: "Screening and check-ups", accent: "Screening", line: "Pap smear, HPV vaccine, breast checks and a yearly women's health review.", icon: "steth", tint: "teal" },
];

export type Concern = {
  id: string;
  label: string;
  first: string;
  steps: string[];
  links: { label: string; href: string }[];
  topic: string;
};

export const concerns: Concern[] = [
  {
    id: "conceive",
    label: "we are trying for a baby",
    first: "Your first visit starts with both partners' history and a few basic tests.",
    steps: ["History for both partners", "Ultrasound and hormone tests", "A plan: timing, medicines, IUI or IVF if needed"],
    links: [{ label: "Fertility care", href: "/services/infertility-treatment-in-delhi/" }, { label: "Planning a pregnancy", href: "/services/preconceptional-counselling/" }],
    topic: "fertility care",
  },
  {
    id: "pregnant",
    label: "I have just found out I'm pregnant",
    first: "Book your first check-up between 6 and 8 weeks, or sooner if you have pain or bleeding.",
    steps: ["Confirm the pregnancy and dates", "First scan and blood tests", "A visit plan for the months ahead"],
    links: [{ label: "Pregnancy check-ups", href: "/services/antenatal-checkup-care/" }, { label: "Labour pain relief", href: "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/" }],
    topic: "pregnancy care",
  },
  {
    id: "highrisk",
    label: "my pregnancy needs extra care",
    first: "Sugar, blood pressure, twins or a past difficult pregnancy all mean closer watching, not more worry.",
    steps: ["Review of reports and history", "More frequent checks and scans", "Delivery planned at Venkateshwar Hospital"],
    links: [{ label: "High-risk pregnancy", href: "/services/high-risk-pregnancy-specialist-in-dwarka/" }],
    topic: "high-risk pregnancy care",
  },
  {
    id: "periods",
    label: "my periods are irregular or painful",
    first: "Most period problems have a clear cause. A scan and a few blood tests usually find it.",
    steps: ["Your cycle history", "Examination and ultrasound", "Treatment for the cause, not only the pain"],
    links: [{ label: "PCOS and periods", href: "/services/pcos-management/" }, { label: "Screening", href: "/services/preventive-healthcare/" }],
    topic: "period problems",
  },
  {
    id: "surgery",
    label: "I've been told I need surgery",
    first: "Bring your scans. Dr. Gupta will explain whether surgery is needed, and which kind.",
    steps: ["Second look at your reports", "Options with and without surgery", "Keyhole or robotic approach where suitable"],
    links: [{ label: "Laparoscopy", href: "/services/laparoscopic-surgery-delhi/" }, { label: "Hysteroscopy", href: "/services/hysteroscopic-surgery-delhi/" }, { label: "Robotic surgery", href: "/services/robotic-surgery-delhi/" }],
    topic: "gynaecological surgery",
  },
  {
    id: "loss",
    label: "I have had a pregnancy loss",
    first: "You do not need to explain more than you want to. Care starts with your body, and with time.",
    steps: ["Medical care now", "Tests if losses have repeated", "A plan for the next pregnancy, when you are ready"],
    links: [{ label: "Care after a loss", href: "/services/care-of-pregnancy-loss/" }],
    topic: "care after pregnancy loss",
  },
  {
    id: "menopause",
    label: "I think I'm going through menopause",
    first: "Hot flushes, poor sleep and mood changes are common and treatable.",
    steps: ["Symptoms and health history", "Bone, heart and hormone checks", "Options with and without hormones"],
    links: [{ label: "Menopause and midlife", href: "/services/womens-health-specialist-in-dwarka-delhi/" }],
    topic: "menopause care",
  },
  {
    id: "checkup",
    label: "I just want a check-up",
    first: "A yearly visit catches problems early. Bring any old reports.",
    steps: ["Pap smear and breast check", "Blood tests by age", "HPV vaccine advice"],
    links: [{ label: "Screening and check-ups", href: "/services/preventive-healthcare/" }, { label: "Family planning", href: "/services/family-planning-services/" }],
    topic: "a women's health check-up",
  },
];

export type Chapter = {
  id: string;
  tab: string;
  eyebrow: string;
  heading: string;
  accent: string;
  body: string;
  pills: { text: string; x: number; y: number; ax: number; ay: number }[]; // pill and anchor, % of the illustration
  links: { label: string; href: string }[];
};

export const chapters: Chapter[] = [
  {
    id: "cycles", tab: "Cycles", eyebrow: "Chapter 01 · Periods and hormones",
    heading: "The monthly", accent: "rhythm.",
    body: "Each month the ovaries ripen an egg and the womb builds a lining. When periods are late, heavy or painful, something in this rhythm needs attention. PCOS, fibroids and thyroid changes are the common reasons.",
    pills: [{ text: "Ovary", x: 0, y: 66, ax: 24, ay: 50 }, { text: "Womb lining", x: 64, y: 64, ax: 50, ay: 48 }, { text: "Fallopian tube", x: 62, y: 8, ax: 75, ay: 31 }],
    links: [{ label: "PCOS and periods", href: "/services/pcos-management/" }, { label: "Screening", href: "/services/preventive-healthcare/" }],
  },
  {
    id: "conceiving", tab: "Conceiving", eyebrow: "Chapter 02 · Fertility",
    heading: "Where it", accent: "begins.",
    body: "Pregnancy needs a healthy egg, open tubes, healthy sperm and a ready womb. Tests look at each one in turn. Many couples need only timing and simple medicines. Some need IUI or IVF.",
    pills: [{ text: "Growing follicle", x: 0, y: 26, ax: 24, ay: 50 }, { text: "Egg travels down the tube", x: 50, y: 6, ax: 78, ay: 30 }, { text: "Ovary", x: 8, y: 84, ax: 37, ay: 70 }],
    links: [{ label: "Fertility care", href: "/services/infertility-treatment-in-delhi/" }, { label: "Planning a pregnancy", href: "/services/preconceptional-counselling/" }],
  },
  {
    id: "pregnancy", tab: "Pregnancy", eyebrow: "Chapter 03 · Nine months",
    heading: "Forty weeks,", accent: "watched.",
    body: "Each trimester has its own checks: dating scan and early tests, the anomaly scan around 18 to 20 weeks, then growth, sugar and blood pressure towards the end. High-risk mothers are seen more often.",
    pills: [{ text: "Placenta", x: 70, y: 6, ax: 70, ay: 27 }, { text: "Amniotic fluid", x: 0, y: 76, ax: 27, ay: 60 }, { text: "Baby's heartbeat", x: 62, y: 84, ax: 55.5, ay: 62.5 }],
    links: [{ label: "Pregnancy check-ups", href: "/services/antenatal-checkup-care/" }, { label: "High-risk pregnancy", href: "/services/high-risk-pregnancy-specialist-in-dwarka/" }],
  },
  {
    id: "birth", tab: "Birth", eyebrow: "Chapter 04 · Delivery",
    heading: "The day you", accent: "meet.",
    body: "Normal delivery, with epidural pain relief if you choose it, or a caesarean when it is safer. The plan is talked through in the last weeks, so the day holds fewer surprises. Deliveries take place at Venkateshwar Hospital.",
    pills: [{ text: "First hold", x: 70, y: 34, ax: 62, ay: 59 }, { text: "Pain relief, if you choose", x: 0, y: 88, ax: 36, ay: 76 }],
    links: [{ label: "Labour pain relief", href: "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/" }],
  },
  {
    id: "after", tab: "After birth", eyebrow: "Chapter 05 · The fourth trimester",
    heading: "Care for the", accent: "mother.",
    body: "The weeks after birth are about healing, feeding, sleep and mood. A check at six weeks looks at your stitches, bleeding, blood pressure and contraception.",
    pills: [{ text: "Healing", x: 58, y: 4, ax: 50, ay: 17 }, { text: "Feeding", x: 0, y: 88, ax: 17.5, ay: 73 }, { text: "Sleep and mood", x: 62, y: 88, ax: 82.5, ay: 73 }],
    links: [{ label: "After the birth", href: "/services/postnatal-care/" }, { label: "Family planning", href: "/services/family-planning-services/" }],
  },
  {
    id: "midlife", tab: "Midlife", eyebrow: "Chapter 06 · Menopause",
    heading: "A new", accent: "season.",
    body: "Periods slow and stop, usually between 45 and 55. Hot flushes, sleep, joints, bones and mood can all change. Dr. Gupta holds a certificate in menopause and midlife health (CIMP).",
    pills: [{ text: "Periods slow and stop", x: 54, y: 2, ax: 50, ay: 13 }, { text: "Options with or without hormones", x: 54, y: 56, ax: 50, ay: 50 }, { text: "Bone health", x: 0, y: 90, ax: 40, ay: 87 }],
    links: [{ label: "Menopause and midlife", href: "/services/womens-health-specialist-in-dwarka-delhi/" }],
  },
];

// From the training timeline on her current website.
export const path = [
  { year: "2004", place: "Meerut", title: "MBBS", line: "LLRM Medical College" },
  { year: "2009", place: "Gorakhpur", title: "DGO", line: "BRD Medical College" },
  { year: "2014", place: "Puducherry", title: "DNB, Obstetrics and Gynaecology", line: "Rajiv Gandhi Govt. Women and Children's Hospital" },
  { year: "2014", place: "New Delhi", title: "Senior Resident", line: "Sardar Vallabh Bhai Patel Hospital" },
  { year: "2015", place: "Delhi", title: "Consultant", line: "Artemis Hospital, Dwarka" },
  { year: "2016", place: "Delhi", title: "Consultant", line: "Aakash Healthcare, Dwarka" },
  { year: "2017", place: "Dwarka", title: "Founded Women Care Clinic", line: "Evening OPD in Sector 22" },
  { year: "2017", place: "New Delhi", title: "Minimal access surgery", line: "Certificate course, AIIMS" },
  { year: "2018", place: "India", title: "FMAS", line: "Fellowship in Minimal Access Surgery" },
  { year: "2022", place: "India", title: "FICOG", line: "Fellowship, Indian College of Obstetricians and Gynaecologists" },
  { year: "2023", place: "Dwarka", title: "Associate Director", line: "Obstetrics and Gynaecology, Venkateshwar Hospital" },
  { year: "2023", place: "Training", title: "Robot-assisted surgery", line: "Hands-on robotic training" },
  { year: "2024", place: "Ahmedabad, Mumbai", title: "Laparoscopy training", line: "Further surgical training" },
];

export const faqs = [
  { q: "Where does Dr. Gupta see patients?", a: "Evening consultations are at Women Care Clinic, Manish Global Mall, Sector 22, Dwarka. At Venkateshwar Hospital, Sector 18A, she is listed for walk-in OPD on Tuesday, 9 am to 4 pm, with hospital appointments Monday to Saturday. Surgery and deliveries are also at Venkateshwar Hospital." },
  { q: "How do I book an appointment?", a: "Tap Book on WhatsApp. A message opens with your request already written. Press Send, and the clinic team will confirm a time by WhatsApp or phone. You can also call the clinic." },
  { q: "What should I bring to my first visit?", a: "Any old reports, scans and prescriptions, a list of medicines you take, and the date your last period started. For fertility visits, bring both partners' reports if you have them." },
  { q: "Can my husband or a family member come in with me?", a: "Yes. You are welcome to bring someone. If you would like a part of the consultation alone, just say so." },
  { q: "Do you offer IUI and IVF?", a: "Fertility care starts with tests for both partners. IUI and IVF-ICSI are offered when tests show they are needed. Dr. Gupta will explain why a step is suggested before anything begins." },
  { q: "What should I do in an emergency?", a: "If you are pregnant and have heavy bleeding, severe pain, fits, or your baby stops moving, do not wait for an appointment. Call 108 or 112, or go to the emergency department of Venkateshwar Hospital, Sector 18A, Dwarka." },
];
