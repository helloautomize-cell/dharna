import type { Guide } from "./types";

const R = "11 December 2026";

export const fertility: Guide = {
  slug: "/services/infertility-treatment-in-delhi/",
  name: "Fertility care",
  group: "Fertility",
  icon: "seed",
  metaTitle: "Infertility treatment in Dwarka",
  description: "Infertility evaluation and treatment in Dwarka: tests for both partners, ovulation support, IUI and IVF planning, explained by Dr. Dharna Gupta.",
  reviewed: R,
  hero: { eyebrow: "Fertility · a patient guide", h1: "Trying for a baby,", accent: "with a clear plan.", lede: "When it is worth seeing a specialist, which tests make sense for both of you, and how treatment usually moves from the simple to the specialised. Written for couples in Dwarka and across Delhi.", visual: "art", photo: { src: "/images/clinic-consult-room.jpg", alt: "A quiet room at Women Care Clinic, Dwarka" } },
  facts: [
    { k: "See a doctor after", v: "1 year", s: "of trying, if you are under 35" },
    { k: "Sooner if", v: "35 or older", s: "or there is a known problem" },
    { k: "Tests involve", v: "Both partners", s: "from the very first visit" },
    { k: "First steps", v: "Often simple", s: "timing, ovulation, lifestyle" },
  ],
  factsNote: "General guidance from NICE fertility guidance. Your own plan depends on your history.",
  intro: {
    title: "What does", accent: "infertility mean?",
    paras: [
      "Doctors usually describe infertility as not becoming pregnant after a year of regular unprotected sex. It is common. Many couples who come to the clinic simply need the right tests and some well timed advice, and a smaller number need treatment such as medicines, IUI or IVF.",
      "Waiting a full year is not always wise. If the woman is 35 or older, has irregular or very painful periods, has had pelvic infection or surgery, or either partner has a known health problem, it is sensible to come earlier. NICE guidance suggests specialist assessment straight away when the woman is 36 or older.",
      "Fertility is a shared matter, so tests are planned for both partners from the start. Dr. Dharna Gupta explains every result, what it means for your chances, and what the next sensible step is, without hurrying you towards treatment you may not need. All assisted reproduction in India follows the ART (Regulation) Act, 2021, and Dr. Gupta will explain what that means for you if IVF is ever discussed.",
    ],
  },
  types: {
    title: "Three", accent: "common causes.",
    items: [
      { h: "Ovulation", accent: "Eggs", p: "If eggs are not released regularly, for example with PCOS or thyroid problems, pregnancy is harder. Ovulation can often be helped with tablets, monitored by scans.", note: "Checked with a blood test and scans." },
      { h: "Tubes and womb", accent: "The pathway", p: "Blocked or damaged tubes, endometriosis, fibroids or polyps can get in the way of the egg and sperm meeting or of implantation.", note: "Checked with an HSG, scan or laparoscopy." },
      { h: "Sperm", accent: "Partner", p: "About a third of the time, the main cause is in the male partner. A simple semen analysis is one of the first and most useful tests.", note: "Checked with a semen analysis." },
    ],
  },
  explorer: {
    eyebrow: "Treatments", title: "From simple steps to", accent: "specialised care.", visual: "art", labels: ["What it is", "Who it may suit", "What to expect"],
    items: [
      { key: "timing", name: "Timing and lifestyle", art: "calendar", what: "Learning your fertile days, usually the few days before and on the day of ovulation, and having sex every two to three days through the cycle.", how: "Couples who have been trying for less than a year, with normal tests, or where the woman is younger and periods are regular.", after: "Advice on weight, smoking, alcohol and folic acid. Often a few months of trying before anything else is considered." },
      { key: "ovulation", name: "Ovulation support", art: "cycle", what: "Tablets such as letrozole help the ovaries release an egg. Follicle scans show when an egg is ready so timing is accurate.", how: "Women who do not ovulate regularly, most often because of PCOS.", after: "Usually a few cycles, with scans to watch the response and to lower the chance of twins." },
      { key: "iui", name: "IUI", art: "seed", what: "Intrauterine insemination places washed sperm inside the womb close to the time of ovulation. It takes a few minutes and feels similar to a smear test.", how: "Couples with mild sperm problems, unexplained infertility, or difficulty with intercourse, when at least one tube is open.", after: "You go home straight away. A pregnancy test is done about two weeks later." },
      { key: "surgery", name: "Keyhole surgery", art: "scope", what: "Laparoscopy or hysteroscopy can treat endometriosis, remove polyps or fibroids, and check whether the tubes are open.", how: "Women with signs of endometriosis, polyps, fibroids or blocked tubes on scans or tests.", after: "Usually a day case. Trying naturally or with IUI may follow, depending on what is found." },
      { key: "ivf", name: "IVF", art: "heartbeat", what: "Eggs are collected after hormone injections, fertilised in a laboratory, and an embryo is placed in the womb.", how: "Blocked tubes, more severe sperm problems, older age, or when simpler treatments have not worked.", after: "Dr. Gupta explains the process, costs and legal requirements in detail before any decision, and plans it with you." },
    ],
  },
  journey: {
    title: "Your fertility visit,", accent: "step by step.",
    steps: [
      { when: "First visit", h: "Your story, together", p: "Both partners are welcome. Dr. Gupta asks about cycles, past pregnancies, surgery, infections and lifestyle, and examines you gently. Bring any old reports so nothing is repeated without reason." },
      { when: "Days 2 to 5", h: "Blood tests and a scan", p: "Hormone tests early in the cycle, thyroid and prolactin checks, and a pelvic scan to look at the womb and count the small follicles in the ovaries." },
      { when: "Same week", h: "Semen analysis", p: "A simple, private test for the male partner, done after two to five days without ejaculation. It is one of the most useful tests of all." },
      { when: "After day 7", h: "Checking the tubes", p: "If needed, an HSG or a sonography test shows whether the tubes are open. Sometimes this is done during a laparoscopy instead." },
      { when: "Follow-up", h: "A plan you understand", p: "Results are explained in plain words, with the options, how long each usually takes, and what happens if it does not work. You decide what feels right." },
    ],
  },
  timeline: {
    title: "One cycle,", accent: "day by day.", unit: "Cycle day", max: 28, start: 2,
    intro: "Drag through a typical 28 day cycle to see when tests and treatment usually happen. Your own cycle may be shorter or longer, and the plan is adjusted to it.",
    ticks: ["Day 1", "Day 7", "Day 14", "Day 21", "Day 28"],
    stages: [
      { at: 0, h: "Period starts", items: ["Call the clinic on day 1 if a scan or tablets are planned", "Note the date in your phone", "Rest if you need to"] },
      { at: 2, h: "Days 2 to 5", items: ["Hormone blood tests", "Baseline scan", "Ovulation tablets start, if prescribed"] },
      { at: 8, h: "Days 8 to 12", items: ["Follicle scans to watch the egg grow", "Tubal test, if planned, before ovulation", "Keep up normal routines"] },
      { at: 13, h: "Fertile window", items: ["Ovulation usually around day 14", "Sex every day or two, or IUI if planned", "A trigger injection is sometimes used"] },
      { at: 17, h: "Days 15 to 27", items: ["The two week wait", "A progesterone test around day 21 can confirm ovulation", "Carry on with folic acid"] },
      { at: 28, h: "Day 28", items: ["Pregnancy test if your period has not come", "If it comes, we plan the next cycle", "Questions on WhatsApp are welcome"] },
    ],
  },
  risks: {
    title: "What to", accent: "keep in mind.",
    leftTitle: "Common and manageable", left: ["Feeling anxious or low during treatment, which is normal and worth talking about", "Mild bloating or tender breasts with ovulation tablets", "Cramps for a few hours after an IUI or tubal test", "Several cycles may be needed before pregnancy, even when everything is normal"],
    rightTitle: "Less common, but important", right: ["Twins or more, a higher risk with ovulation medicines, which is why scans are used", "Ovarian hyperstimulation, mainly with injections for IVF, which causes swelling and pain", "Infection after a tubal test or procedure, which is uncommon", "Ectopic pregnancy, slightly more likely with tubal disease, so an early scan is advised"],
    context: "No doctor can promise a pregnancy, and this clinic does not quote success rates. Dr. Gupta will talk through your own chances honestly, based on your age and your results.",
  },
  warning: { intro: "During fertility treatment, contact the clinic straight away if you notice:", items: ["Severe tummy pain or swelling", "Breathlessness or passing very little urine during IVF stimulation", "Heavy bleeding or one sided pain with a positive pregnancy test", "Fever after a procedure"] },
  faqs: [
    { q: "How long should we try before seeing a doctor?", a: "If you are under 35 with regular periods, after about a year of regular unprotected sex. If you are 35 or over, or have irregular periods, endometriosis, previous pelvic surgery or a known problem in either partner, come sooner." },
    { q: "Does my husband need to be tested too?", a: "Yes. A semen analysis is simple, painless and one of the most important first tests. A male factor is found in a large share of couples." },
    { q: "Is IUI the same as IVF?", a: "No. In IUI, sperm is placed inside the womb and fertilisation happens naturally in the body. In IVF, eggs are collected and fertilised in a laboratory, and an embryo is placed in the womb." },
    { q: "Can PCOS affect fertility?", a: "PCOS can make ovulation irregular, which makes pregnancy harder. Many women with PCOS conceive with lifestyle changes and ovulation tablets, monitored by scans." },
    { q: "Will treatment hurt?", a: "Most tests involve a blood test, an ultrasound and sometimes a tubal test, which can cause period like cramps for a short time. Pain relief is offered whenever it helps." },
    { q: "Can you tell us our chance of success?", a: "Dr. Gupta will discuss your own situation honestly, but the clinic does not advertise success rates. Chances depend on age, the cause and the treatment chosen." },
  ],
  sources: [
    { t: "NICE NG257: Fertility problems, assessment and treatment", u: "https://www.nice.org.uk/guidance/NG257/chapter/defining-infertility-and-initial-assessment" },
    { t: "HFEA: information for heterosexual couples", u: "https://www.hfea.gov.uk/i-am/heterosexual-couples/" },
    { t: "Assisted Reproductive Technology (Regulation) Act, 2021", u: "https://PRSINDIA.org/files/bills_acts/acts_parliament/2021/The Assisted Reproductive Technology (Regulation) Act, 2021.pdf" },
  ],
  cta: { h: "Start with", accent: "the right tests.", p: "Come together, bring any old reports, and leave with a plan you both understand.", topic: "fertility care" },
};

export const planning: Guide = {
  slug: "/services/preconceptional-counselling/",
  name: "Planning a pregnancy",
  group: "Fertility",
  icon: "calendar",
  metaTitle: "Pre-pregnancy check-up in Dwarka",
  description: "A pre-pregnancy check-up in Dwarka covering folic acid, tests, vaccines, medicines and health conditions before you try for a baby.",
  reviewed: R,
  hero: { eyebrow: "Before pregnancy · a patient guide", h1: "Getting ready", accent: "before you try.", lede: "A check-up a few months before trying can make pregnancy safer and simpler. Here is what it covers, from folic acid and vaccines to medicines and long term conditions.", visual: "art", photo: { src: "/images/clinic-exam-room.jpg", alt: "Examination room at Women Care Clinic" } },
  facts: [
    { k: "Ideal timing", v: "3 months", s: "before you start trying" },
    { k: "Folic acid", v: "Every day", s: "from before conception to 12 weeks" },
    { k: "Visit length", v: "About 30 min", s: "with time for questions" },
    { k: "Bring", v: "Your reports", s: "and a list of your medicines" },
  ],
  intro: {
    title: "What is a", accent: "pre-pregnancy check?",
    paras: [
      "A pre-pregnancy, or preconception, visit is a calm conversation and a few simple tests before you start trying for a baby. The aim is to find anything that is easier to sort out before pregnancy than during it, such as low iron, thyroid problems, missing vaccines or medicines that are not safe for a developing baby.",
      "The most important step for almost everyone is folic acid, a B vitamin that lowers the chance of spine and brain problems in the baby. It works best when it is started before conception, because the baby's spine forms in the first weeks, often before a pregnancy test turns positive.",
      "For women with diabetes, high blood pressure, thyroid disease, epilepsy, previous pregnancy complications or a family history of genetic conditions, this visit matters even more. Dr. Dharna Gupta will review your health, adjust medicines where needed, and make a plan with your other doctors so that you start pregnancy in the best possible shape.",
    ],
  },
  types: {
    title: "Who benefits", accent: "most.",
    items: [
      { h: "Everyone planning", accent: "Routine", p: "A short check, folic acid, blood group and a few blood tests, plus advice on weight, diet, sleep and stopping smoking or alcohol.", note: "One visit is usually enough." },
      { h: "Long term conditions", accent: "Extra care", p: "Diabetes, high blood pressure, thyroid disease, epilepsy or heart conditions need medicines and targets reviewed well before pregnancy.", note: "Planned with your physician." },
      { h: "Past complications", accent: "Lessons learned", p: "A previous miscarriage, preterm birth, pre-eclampsia or caesarean shapes how the next pregnancy is planned and watched.", note: "Earlier and closer care next time." },
    ],
  },
  explorer: {
    eyebrow: "What is checked", title: "Six things to", accent: "get right first.", visual: "art", labels: ["Why it matters", "What we do", "What you can do"],
    items: [
      { key: "folic", name: "Folic acid", art: "calendar", what: "Folic acid lowers the chance of neural tube problems, such as spina bifida, in the baby.", how: "Most women are advised a daily tablet from at least a month, ideally three months, before trying. A higher dose is advised for some women, for example with diabetes, epilepsy medicines or a previous affected pregnancy.", after: "Take it every day and keep going until at least 12 weeks of pregnancy." },
      { key: "blood", name: "Blood tests", art: "steth", what: "Anaemia, thyroid problems and high blood sugar are common and can affect both mother and baby.", how: "Haemoglobin, blood group, thyroid, sugar, and tests for infections such as hepatitis B, HIV and syphilis, with your consent. Thalassaemia screening if it has not been done.", after: "Bring old reports so nothing is repeated without need." },
      { key: "vaccines", name: "Vaccines", art: "shield", what: "Rubella and chickenpox during pregnancy can harm the baby, and these vaccines cannot be given once you are pregnant.", how: "Immunity is checked if your history is unclear, and vaccines are offered with advice to wait before trying, usually one month.", after: "Keep a record of your vaccines for your pregnancy file." },
      { key: "meds", name: "Medicines", art: "shield", what: "Some medicines for blood pressure, epilepsy, acne or mood are not safe in pregnancy, while stopping others suddenly can be harmful.", how: "Every medicine is reviewed, including supplements and ayurvedic remedies, and safer options are planned with your other doctors.", after: "Do not stop a regular medicine on your own. Ask first." },
      { key: "weight", name: "Weight and lifestyle", art: "leaf", what: "A healthy weight, no smoking and no alcohol make pregnancy safer and can make it easier to conceive.", how: "Practical, realistic advice on food, activity and sleep, and help to stop smoking if needed.", after: "Small, steady changes count. You do not need to be perfect." },
      { key: "conditions", name: "Long term conditions", art: "heartbeat", what: "Well controlled diabetes, blood pressure and thyroid disease before pregnancy lower the risk of complications.", how: "Targets are agreed and medicines adjusted, often with your physician, so you start pregnancy stable.", after: "Keep regular checks and tell us as soon as your test is positive." },
    ],
  },
  journey: {
    title: "Your planning visit,", accent: "step by step.",
    steps: [
      { when: "Before", h: "Gather your history", p: "Note your period dates, past pregnancies, surgeries and every medicine you take. Bring vaccine cards and old reports if you have them." },
      { when: "The visit", h: "A conversation first", p: "Dr. Gupta asks about your health, your partner's health and your family history, and answers your questions about timing and fertility." },
      { when: "Same day", h: "Tests if needed", p: "Blood tests and sometimes a pelvic scan, chosen for your situation rather than a fixed package." },
      { when: "One week", h: "Results and a plan", p: "Results are explained, folic acid is started, vaccines are arranged, and medicines are changed if necessary." },
      { when: "When positive", h: "Tell us early", p: "Once your test is positive, book an early visit so pregnancy care begins on time." },
    ],
  },
  timeline: {
    title: "Three months,", accent: "week by week.", unit: "Week", max: 12, start: 0,
    intro: "Drag through the three months before trying to see a simple countdown. If you are already trying, it is not too late to start.",
    ticks: ["Now", "Week 4", "Week 8", "Week 12"],
    stages: [
      { at: 0, h: "Today", items: ["Book a pre-pregnancy visit", "Start folic acid", "Stop smoking and alcohol"] },
      { at: 2, h: "Weeks 1 to 3", items: ["Blood tests done", "Medicines reviewed", "Vaccines given if needed"] },
      { at: 4, h: "Week 4", items: ["Wait about a month after rubella vaccine before trying", "Long term conditions brought under control", "Gentle exercise most days"] },
      { at: 8, h: "Weeks 5 to 8", items: ["Track your cycle", "Keep folic acid going", "Dental check if due"] },
      { at: 12, h: "Ready", items: ["Start trying", "Keep taking folic acid until 12 weeks of pregnancy", "Book a visit when your test is positive"] },
    ],
  },
  risks: {
    title: "Good to", accent: "know.",
    leftTitle: "Things that are easy to fix", left: ["Low iron or vitamin levels, treated with supplements", "Thyroid levels that need a small change in dose", "Missing rubella immunity, sorted with one vaccine", "Gum disease, treated by a dentist before pregnancy"],
    rightTitle: "Things worth planning carefully", right: ["Diabetes with high sugar levels at conception, linked to birth defects and miscarriage", "Blood pressure medicines that must be switched before pregnancy", "Epilepsy medicines that need specialist review, never stopped suddenly", "A family history of genetic conditions, which may need counselling"],
  },
  warning: { intro: "While planning or in early pregnancy, contact us soon if you have:", items: ["Severe one sided tummy pain with a positive test", "Heavy bleeding or fainting", "Very high sugar or blood pressure readings at home", "A rash illness or contact with chickenpox or rubella"] },
  faqs: [
    { q: "When should I start folic acid?", a: "Ideally three months before you start trying, and at least one month before. Continue until 12 weeks of pregnancy. Some women need a higher dose, which Dr. Gupta will advise." },
    { q: "Do I need a check-up if I am healthy?", a: "It is not essential, but it is useful. Many problems, such as low iron or thyroid changes, have no symptoms, and vaccines must be given before pregnancy." },
    { q: "Should my partner come too?", a: "Yes, if possible. His health, family history and habits such as smoking matter, and it helps to plan together." },
    { q: "I have diabetes. Can I get pregnant safely?", a: "Yes, with planning. Good sugar control before conception and a higher dose of folic acid lower the risks. Your medicines and targets are planned with you and your physician." },
    { q: "How long after stopping the pill can I try?", a: "You can try straight away. Fertility returns quickly after the pill. Some women find it helpful to have one natural period first to date the pregnancy." },
    { q: "Is a scan needed before pregnancy?", a: "Not always. A scan is useful if you have irregular or painful periods, heavy bleeding, or a history that suggests fibroids, cysts or polyps." },
  ],
  sources: [
    { t: "NHS: Health checks to have before pregnancy", u: "https://www.nhs.uk/pregnancy/trying-for-a-baby/planning-your-pregnancy/" },
    { t: "FOGSI preconception care guideline", u: "https://www.fogsi.org/wp-content/uploads/2016/09/FOGSI-PCCR-Guideline-Booklet-Orange.pdf" },
    { t: "AAFP: Recommendations for preconception counseling and care", u: "https://www.aafp.org/pubs/afp/issues/2013/1015/p499.html" },
  ],
  cta: { h: "Plan ahead,", accent: "worry less.", p: "One visit before you try can make the months ahead calmer and safer.", topic: "a pre-pregnancy check-up" },
};

export const antenatal: Guide = {
  slug: "/services/antenatal-checkup-care/",
  name: "Pregnancy check-ups",
  group: "Pregnancy",
  icon: "bump",
  metaTitle: "Pregnancy check-ups in Dwarka",
  description: "Pregnancy check-ups in Dwarka: visit schedules, scans, tests, supplements, warning signs and delivery planning with Dr. Dharna Gupta.",
  reviewed: R,
  hero: { eyebrow: "Pregnancy · a patient guide", h1: "Nine months,", accent: "one calm plan.", lede: "Every visit, scan and test in a healthy pregnancy, what each one is for, and the signs that mean you should call straight away.", visual: "art", photo: { src: "/images/clinic-waiting.jpg", alt: "Waiting area at Women Care Clinic" } },
  facts: [
    { k: "First visit", v: "6 to 10 weeks", s: "or as soon as your test is positive" },
    { k: "Key scans", v: "3 to 4", s: "dating, 11 to 14 weeks, anomaly, growth" },
    { k: "Visits", v: "Monthly", s: "then every 2 weeks, then weekly" },
    { k: "Delivery at", v: "Venkateshwar", s: "Hospital, Dwarka" },
  ],
  intro: {
    title: "What is", accent: "antenatal care?",
    paras: [
      "Antenatal care is the regular check-up you have during pregnancy. Each visit is short, but together they make sure you and your baby are growing well, that problems such as anaemia, high blood pressure or diabetes are found early, and that you know what to expect at every stage.",
      "Most visits include your blood pressure, weight, a urine test and a check of the baby's growth and heartbeat. At certain weeks, blood tests and ultrasound scans are added. Supplements such as folic acid, iron and calcium are started at the right time.",
      "Dr. Dharna Gupta sees you at the clinic in Sector 22 and plans your delivery at Venkateshwar Hospital, Dwarka, where she is Associate Director of Obstetrics and Gynaecology. The same doctor follows you from the first scan to the birth and the check-up afterwards.",
    ],
  },
  types: {
    title: "Three", accent: "trimesters.",
    items: [
      { h: "Weeks 1 to 13", accent: "First trimester", p: "Confirming the pregnancy, dating scan, first blood tests, folic acid, and managing nausea and tiredness.", note: "Screening scan at 11 to 14 weeks." },
      { h: "Weeks 14 to 27", accent: "Second trimester", p: "Usually the most comfortable time. Detailed anomaly scan, iron and calcium, and a sugar test.", note: "Anomaly scan at 18 to 22 weeks." },
      { h: "Weeks 28 to 40", accent: "Third trimester", p: "More frequent visits, growth scans if needed, baby's movements, and planning the birth.", note: "Weekly visits from about 36 weeks." },
    ],
  },
  explorer: {
    eyebrow: "Scans and tests", title: "What each", accent: "test is for.", visual: "art", labels: ["What it is", "When", "What it tells us"],
    items: [
      { key: "dating", name: "Dating scan", art: "bump", what: "An early ultrasound to confirm the pregnancy is in the womb, see the heartbeat and count the babies.", how: "Usually between 6 and 10 weeks.", after: "Your due date, and whether it is one baby or more." },
      { key: "nt", name: "11 to 14 week scan", art: "bump", what: "A scan that measures the fluid at the back of the baby's neck (nuchal translucency), often combined with a blood test.", how: "Between 11 and 14 weeks.", after: "The chance of some chromosomal conditions. It is a screening test, and further tests are discussed only if needed." },
      { key: "anomaly", name: "Anomaly scan", art: "bump", what: "A detailed scan of the baby's organs, limbs, placenta and fluid.", how: "Between 18 and 22 weeks.", after: "Whether the baby is developing normally and where the placenta lies." },
      { key: "blood", name: "Blood tests", art: "steth", what: "Haemoglobin, blood group, thyroid, sugar, and infections such as hepatitis B, HIV and syphilis.", how: "At the first visit, repeated in later trimesters.", after: "Anaemia, Rh negative blood group, thyroid problems and infections that can be treated." },
      { key: "sugar", name: "Sugar test", art: "steth", what: "A glucose test to look for gestational diabetes.", how: "Often at the first visit and again between 24 and 28 weeks.", after: "Whether diet changes or medicines are needed to keep sugar in range." },
      { key: "growth", name: "Growth scan", art: "bump", what: "A scan to check the baby's size, the fluid around the baby and blood flow.", how: "In the third trimester, when needed.", after: "Whether the baby is growing well and helps plan the timing of birth." },
    ],
  },
  journey: {
    title: "Your pregnancy,", accent: "visit by visit.",
    steps: [
      { when: "6 to 10 weeks", h: "Confirming the pregnancy", p: "A full history, examination, dating scan and first blood tests. Folic acid is continued and nausea advice given." },
      { when: "11 to 14 weeks", h: "Screening", p: "The 11 to 14 week scan and blood tests, explained so you can decide what screening you want." },
      { when: "18 to 22 weeks", h: "The detailed scan", p: "The anomaly scan, iron and calcium started, and a tetanus vaccine (Td) given as advised." },
      { when: "24 to 34 weeks", h: "Sugar and growth", p: "Sugar test, blood count, and checks of blood pressure and growth. Visits become more frequent." },
      { when: "36 weeks on", h: "Planning the birth", p: "Baby's position, birth preferences, pain relief including epidural, and what to bring to the hospital." },
    ],
  },
  timeline: {
    title: "Your pregnancy,", accent: "week by week.", unit: "Week", max: 40, start: 8,
    intro: "Drag through the forty weeks to see what is usually happening and which checks are due. Your own schedule may differ if extra care is needed.",
    ticks: ["Week 4", "12", "20", "28", "36", "40"],
    stages: [
      { at: 0, h: "Weeks 4 to 7", items: ["Positive test, book your first visit", "Folic acid every day", "Nausea and tiredness are common"] },
      { at: 8, h: "Weeks 8 to 13", items: ["Dating scan and first blood tests", "11 to 14 week screening scan", "Avoid raw meat, unpasteurised milk and alcohol"] },
      { at: 14, h: "Weeks 14 to 22", items: ["Energy often returns", "Anomaly scan at 18 to 22 weeks", "Iron and calcium tablets start"] },
      { at: 23, h: "Weeks 23 to 28", items: ["Sugar test between 24 and 28 weeks", "Feel the baby move every day", "Rh negative mothers may be offered anti-D"] },
      { at: 29, h: "Weeks 29 to 36", items: ["Visits every two weeks", "Watch for swelling, headache or reduced movements", "Start planning the birth"] },
      { at: 37, h: "Weeks 37 to 40", items: ["Weekly visits", "Hospital bag ready", "Labour can start any day now"] },
    ],
  },
  risks: {
    title: "Common worries,", accent: "honestly.",
    leftTitle: "Common and usually harmless", left: ["Nausea and vomiting in the first trimester", "Heartburn, constipation and back ache", "Swollen feet at the end of the day", "Tiredness and broken sleep"],
    rightTitle: "Less common, but need care", right: ["High blood pressure or pre-eclampsia", "Gestational diabetes", "Anaemia that does not improve with tablets", "Bleeding, early labour or reduced baby movements"],
    context: "Most pregnancies are healthy. Regular visits are how the few problems that do arise are found early, when they are easiest to manage.",
  },
  warning: { intro: "During pregnancy, call the clinic or go to hospital straight away if you have:", items: ["Bleeding from the vagina", "Your baby moving less than usual after 28 weeks", "A severe headache, blurred vision or swelling of the face and hands", "Leaking fluid from the vagina", "Fever, severe vomiting or burning when passing urine", "Breathlessness at rest or chest pain"] },
  faqs: [
    { q: "When should I book my first visit?", a: "As soon as your pregnancy test is positive. The first scan is usually done between 6 and 10 weeks." },
    { q: "How many scans will I need?", a: "In a healthy pregnancy, usually a dating scan, an 11 to 14 week scan, an anomaly scan at 18 to 22 weeks, and growth scans later if needed. More are offered only when there is a reason." },
    { q: "Which supplements should I take?", a: "Folic acid in early pregnancy, then iron and calcium from the second trimester, at the doses advised for you. Other supplements are added only if tests show a need." },
    { q: "Can I continue to work and exercise?", a: "Usually yes. Walking, yoga for pregnancy and swimming are good for most women. Dr. Gupta will tell you if anything in your pregnancy needs you to slow down." },
    { q: "Will you tell us if it is a boy or a girl?", a: "No. Telling the sex of the baby is illegal in India under the PC&PNDT Act, and the clinic strictly follows the law." },
    { q: "Where will I deliver?", a: "At Venkateshwar Hospital, Dwarka, where Dr. Gupta is Associate Director of Obstetrics and Gynaecology. Your birth plan, including pain relief, is discussed in the third trimester." },
  ],
  sources: [
    { t: "ICMR Standard Treatment Workflow: Antenatal management of normal pregnancy", u: "https://www.icmr.gov.in/icmrobject/uploads/STWs/1771568619_ante-natalmanagementofnormalpregnancy-7.pdf" },
    { t: "Pradhan Mantri Surakshit Matritva Abhiyan guidelines", u: "https://nhm.gov.in/images/pdf/programmes/maternal-health/guidelines/Pradhan_Mantri_Surakshit_Matritva_Abhiyan.pdf" },
    { t: "NHS: Health checks to have before and during pregnancy", u: "https://www.nhs.uk/pregnancy/trying-for-a-baby/planning-your-pregnancy/" },
  ],
  cta: { h: "Book your", accent: "first scan.", p: "Bring your positive test and any reports. We will take it from there, one visit at a time.", topic: "pregnancy check-ups" },
  legal: "Sex determination of the foetus is prohibited by law under the PC&PNDT Act, 1994. It is not done at this clinic.",
};

export const highRisk: Guide = {
  slug: "/services/high-risk-pregnancy-specialist-in-dwarka/",
  name: "High-risk pregnancy",
  group: "Pregnancy",
  icon: "heartbeat",
  metaTitle: "High-risk pregnancy care in Dwarka",
  description: "High-risk pregnancy care in Dwarka for diabetes, blood pressure, twins, low placenta, Rh negative pregnancy and previous complications.",
  reviewed: R,
  hero: { eyebrow: "Pregnancy · a patient guide", h1: "Closer care,", accent: "not more worry.", lede: "A high-risk label means a pregnancy needs a few extra checks, not that something will go wrong. Here is what makes a pregnancy higher risk and how care changes.", visual: "art", photo: { src: "/images/team-obgyn.jpg", alt: "Dr. Dharna Gupta with the obstetrics and gynaecology team at Venkateshwar Hospital" } },
  facts: [
    { k: "Visits", v: "More often", s: "tailored to your condition" },
    { k: "Scans", v: "Extra growth", s: "and blood flow checks" },
    { k: "Team", v: "Joined up", s: "with physicians and paediatricians" },
    { k: "Birth at", v: "Venkateshwar", s: "with neonatal care on site" },
  ],
  intro: {
    title: "What makes a pregnancy", accent: "high risk?",
    paras: [
      "A pregnancy is called high risk when the mother or baby has a higher than usual chance of a complication. This can be because of a condition that started before pregnancy, such as diabetes, high blood pressure or thyroid disease, or something that develops during it, such as pre-eclampsia, gestational diabetes or a low lying placenta.",
      "Twins, an Rh negative blood group, a previous caesarean, preterm birth, miscarriage or stillbirth, and age over 35 can also mean closer care is wise. Most women in these groups go on to have healthy babies. The extra visits and scans are there to find changes early and act in time.",
      "Dr. Dharna Gupta looks after high-risk pregnancies at the clinic and at Venkateshwar Hospital, Dwarka, which has an intensive care unit and newborn care. Where needed, she works with physicians, endocrinologists and paediatricians so that your care feels like one plan, not many.",
    ],
  },
  explorer: {
    eyebrow: "Conditions", title: "Common reasons for", accent: "closer care.", visual: "art", labels: ["What it is", "How care changes", "What you can do"],
    items: [
      { key: "bp", name: "High blood pressure", art: "heartbeat", what: "Blood pressure that was high before pregnancy, or rises after 20 weeks. Pre-eclampsia is high blood pressure with signs that organs are affected.", how: "Regular blood pressure and urine checks, blood tests and growth scans. Women at higher risk are often advised low dose aspirin from about 12 weeks to lower the chance of pre-eclampsia.", after: "Check your blood pressure at home if advised and report headaches, vision changes or swelling straight away." },
      { key: "gdm", name: "Diabetes", art: "steth", what: "Diabetes that existed before pregnancy or gestational diabetes that develops during it, usually found on a sugar test.", how: "Diet advice, sugar monitoring, and tablets or insulin if needed. Extra scans to check the baby's growth and fluid.", after: "Check your sugar as advised, walk after meals, and bring your readings to each visit." },
      { key: "twins", name: "Twins", art: "bump", what: "Carrying two or more babies. Risks of anaemia, high blood pressure and early birth are higher.", how: "Scans every few weeks, depending on whether the babies share a placenta, and a plan for the timing and mode of birth.", after: "Rest when you can, eat well, and take iron and calcium as advised." },
      { key: "placenta", name: "Low placenta", art: "bump", what: "Placenta praevia, when the placenta lies low and covers or nears the opening of the womb.", how: "A repeat scan later in pregnancy, as the placenta often moves up. If it stays low, a planned caesarean is advised.", after: "Avoid sex if advised and come in at once if there is any bleeding." },
      { key: "rh", name: "Rh negative", art: "shield", what: "An Rh negative mother can make antibodies against an Rh positive baby's blood.", how: "Antibody tests, and anti-D injections at about 28 weeks and after birth or any bleeding, as advised.", after: "Tell any doctor you see that you are Rh negative." },
      { key: "previous", name: "Previous complications", art: "leaf", what: "A previous caesarean, preterm birth, miscarriage or stillbirth.", how: "Earlier visits, cervical length scans when relevant, and an individual birth plan.", after: "Book early, bring past records, and ask every question you have." },
    ],
  },
  journey: {
    title: "Your care,", accent: "step by step.",
    steps: [
      { when: "Early", h: "A careful first visit", p: "Your history, previous pregnancies and current health are reviewed in detail, with past records if you have them." },
      { when: "First trimester", h: "A plan for you", p: "Medicines are reviewed, aspirin is started if advised, and the schedule of visits and scans is agreed." },
      { when: "Throughout", h: "Closer monitoring", p: "More frequent checks of blood pressure, sugar, growth and fluid, with results explained at each visit." },
      { when: "Third trimester", h: "Timing the birth", p: "The safest time and way to deliver is discussed openly, including induction or a planned caesarean if needed." },
      { when: "After birth", h: "Follow-up", p: "Blood pressure and sugar are rechecked after delivery, and future health and pregnancies are discussed." },
    ],
  },
  timeline: {
    title: "Extra checks,", accent: "week by week.", unit: "Week", max: 40, start: 12,
    intro: "Drag through the pregnancy to see the extra checks that are commonly added. Your own schedule depends on your condition.",
    ticks: ["Week 6", "12", "20", "28", "36", "40"],
    stages: [
      { at: 0, h: "Early weeks", items: ["Early dating scan", "Medicines reviewed", "Baseline blood tests and urine"] },
      { at: 12, h: "Around 12 weeks", items: ["Low dose aspirin started if advised", "11 to 14 week screening scan", "Sugar test if at risk"] },
      { at: 18, h: "18 to 24 weeks", items: ["Detailed anomaly scan", "Cervical length scan if needed", "Blood pressure at every visit"] },
      { at: 25, h: "24 to 28 weeks", items: ["Sugar test", "Anti-D at about 28 weeks if Rh negative", "Growth scan if needed"] },
      { at: 29, h: "28 to 36 weeks", items: ["Growth and blood flow scans", "Kick counts, know your baby's pattern", "Birth plan discussed"] },
      { at: 37, h: "37 weeks on", items: ["Timing of birth agreed", "Hospital bag ready", "Paediatric team informed if needed"] },
    ],
  },
  risks: {
    title: "What to", accent: "watch for.",
    leftTitle: "What extra care aims to prevent", left: ["Blood pressure rising unnoticed", "Sugar levels that affect the baby's growth", "Anaemia in late pregnancy", "Being surprised by an early labour"],
    rightTitle: "Complications we watch for", right: ["Pre-eclampsia, which can be serious if not treated", "A baby growing too small or too large", "Bleeding from a low placenta", "Preterm birth, especially with twins"],
    context: "Being high risk is about watching more closely. With regular checks, most women in these groups have healthy pregnancies and healthy babies.",
  },
  warning: { intro: "In a high-risk pregnancy, go to hospital straight away if you have:", items: ["Severe headache, blurred vision or flashing lights", "Pain under the ribs on the right side", "Sudden swelling of the face, hands or feet", "Any vaginal bleeding", "Your baby moving less than usual", "Very high or very low sugar readings"] },
  faqs: [
    { q: "Does high risk mean something will go wrong?", a: "No. It means there is a higher chance of a complication than average, so care is closer. Most women in high-risk groups have healthy babies." },
    { q: "Why have I been advised aspirin?", a: "Low dose aspirin, usually started around 12 weeks, lowers the chance of pre-eclampsia in women at higher risk. Take it exactly as advised and do not stop it without asking." },
    { q: "Will I need a caesarean?", a: "Not always. Many women with high-risk pregnancies have a vaginal birth. The way and timing of birth are decided with you, based on what is safest for you and the baby." },
    { q: "I had pre-eclampsia before. Will it happen again?", a: "The chance is higher than for other women, but it often does not recur. Early aspirin, home blood pressure checks and closer visits help." },
    { q: "Can I check my blood pressure or sugar at home?", a: "Yes, and it is often helpful. You will be shown how and what readings to report." },
    { q: "Where will I deliver?", a: "At Venkateshwar Hospital, Dwarka, which has an intensive care unit and newborn care." },
  ],
  sources: [
    { t: "Guy's and St Thomas': Low dose aspirin to prevent pre-eclampsia", u: "https://guysandstthomas.nhs.uk/health-information/low-dose-aspirin-in-pregnancy-to-prevent-pre-eclampsia" },
    { t: "ICMR Standard Treatment Workflow: Antenatal management", u: "https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952342_obg_antenatal_management.pdf" },
    { t: "MSD Manual: Risk factors for pregnancy complications", u: "https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/risk-factors-for-pregnancy-complications" },
  ],
  cta: { h: "Book early,", accent: "plan together.", p: "Bring your past records. The earlier care starts, the more there is to do in good time.", topic: "a high-risk pregnancy" },
  legal: "Sex determination of the foetus is prohibited by law under the PC&PNDT Act, 1994. It is not done at this clinic.",
};
