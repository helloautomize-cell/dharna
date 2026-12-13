import type { Guide } from "./types";
const R = "12 December 2026";

export const fibroids: Guide = {
  slug: "/services/fibroids-treatment-delhi/",
  name: "Fibroids and heavy bleeding",
  group: "Gynaecology",
  icon: "fibroid",
  metaTitle: "Fibroids treatment in Dwarka",
  description: "Fibroids, adenomyosis and heavy periods explained: symptoms, ultrasound, medicines, uterus-preserving options and when surgery is needed.",
  reviewed: R,
  inShort: "Fibroids are non-cancerous growths of the womb, and many cause no symptoms. Heavy bleeding, pain, pressure or fertility problems are reasons to treat them. Options range from watching and medicines to uterus-preserving procedures or surgery, depending on your symptoms and pregnancy plans.",
  hero: { eyebrow: "Fibroids and heavy bleeding in Dwarka · a patient guide", h1: "Fibroids found?", accent: "Here is what it means.", lede: "Most fibroids never need an operation. This guide explains what fibroids and adenomyosis are, which tests help, and how the options for treatment compare, from watching to medicines to surgery.", visual: "art", photo: { src: "/images/dr-corridor-arms.jpg", alt: "Dr. Dharna Gupta in a white coat at Venkateshwar Hospital" } },
  facts: [
    { k: "How common", v: "Very", s: "many women have fibroids by their 50s" },
    { k: "Symptoms", v: "Often none", s: "many are found by chance on a scan" },
    { k: "First test", v: "Ultrasound", s: "plus a blood count for anaemia" },
    { k: "Surgery", v: "Not always", s: "treatment depends on symptoms, not size alone" },
  ],
  factsNote: "Figures are general. Your own picture depends on the size, number and position of the fibroids and on your symptoms.",
  intro: {
    title: "What are", accent: "fibroids?",
    paras: [
      "Fibroids are lumps of muscle and fibrous tissue that grow in or on the wall of the womb. They are not cancer, and they almost never become cancer. They range from the size of a pea to the size of a melon, and many women have more than one.",
      "Fibroids are very common, especially from the 30s onwards. They grow under the influence of oestrogen, which is why they can grow in pregnancy and usually shrink after menopause. Many women have fibroids and never know, because they cause no symptoms at all.",
      "Adenomyosis is a different but related condition. Here, the lining of the womb grows into its muscular wall, making the womb bulky and tender. It often causes heavy and painful periods, and it can exist alongside fibroids. Telling the two apart, and finding out which one is causing your symptoms, is the first step in choosing the right treatment.",
    ],
  },
  types: {
    title: "Where the fibroid", accent: "sits matters.",
    items: [
      { h: "Inside the cavity", accent: "Submucosal", p: "Bulges into the space inside the womb. Even a small one can cause heavy bleeding or make it harder to get pregnant.", note: "Often removed through a hysteroscopy, with no cut." },
      { h: "In the wall", accent: "Intramural", p: "Grows within the muscle of the womb. Larger ones can make periods heavier and the womb bigger.", note: "Treated with medicines, or surgery if large or troublesome." },
      { h: "On the outside", accent: "Subserosal", p: "Grows on the outer surface, sometimes on a stalk. Usually does not affect periods, but can press on the bladder or bowel.", note: "Often only watched unless it causes pressure." },
    ],
  },
  explorer: {
    eyebrow: "Treatment options", title: "From watching", accent: "to surgery.", visual: "art", labels: ["When it suits", "What it involves", "Good to know"],
    items: [
      { key: "watch", name: "Watching", art: "leaf", what: "Fibroids that cause no symptoms, or mild symptoms you can live with, especially closer to menopause.", how: "A repeat scan and blood count at intervals agreed with you, usually yearly, and a visit if symptoms change.", after: "Fibroids usually shrink after menopause. Watching is a real choice, not a delay." },
      { key: "medicines", name: "Medicines", art: "cycle", what: "Heavy periods with small or medium fibroids, or adenomyosis.", how: "Non-hormonal tablets taken only on heavy days, a hormonal IUD, the pill or progestogen tablets. Some reduce bleeding by about half or more.", after: "Medicines control symptoms but do not remove fibroids. Larger fibroids respond less well." },
      { key: "hysteroscopic", name: "Hysteroscopic removal", art: "lens", what: "Fibroids that bulge into the cavity of the womb.", how: "A thin camera passes through the cervix and the fibroid is shaved away from inside. There is no cut on the tummy.", after: "Often a day case. Many women return to normal life within a few days." },
      { key: "myomectomy", name: "Myomectomy", art: "scope", what: "Women who want to keep the womb, including those planning a pregnancy.", how: "The fibroids are removed and the womb wall is repaired. Done by keyhole, robot-assisted or open surgery, depending on size, number and position.", after: "New fibroids can grow in later years. A future birth may need a planned caesarean, depending on the repair." },
      { key: "uae", name: "Embolisation", art: "heartbeat", what: "Women who want to avoid surgery and keep the womb, when suitable.", how: "A radiologist blocks the blood supply to the fibroids through a thin tube in the groin or wrist, so they shrink over months.", after: "Usually not the first choice if you want a future pregnancy. Discussed with an interventional radiologist." },
      { key: "hysterectomy", name: "Hysterectomy", art: "robot", what: "Women who have finished having children and want a permanent solution.", how: "The womb is removed, usually by keyhole or robot-assisted surgery, even when the womb is large. The ovaries are kept unless you agree otherwise.", after: "Periods stop for good. Recovery is often two to six weeks depending on the approach." },
    ],
  },
  compare: {
    title: "Keeping the womb", accent: "or not.", intro: "Two operations are often discussed for troublesome fibroids. Here is how they differ in broad terms.", cols: ["Myomectomy", "Hysterectomy"],
    rows: [
      ["Womb", "Kept", "Removed"],
      ["Future pregnancy", "Possible", "Not possible"],
      ["Periods", "Continue, usually lighter", "Stop"],
      ["New fibroids later", "Can grow", "No"],
      ["Recovery", "Two to six weeks", "Two to six weeks"],
    ],
    note: "Both can often be done by keyhole surgery. The right choice depends on your age, plans and the fibroids themselves.",
  },
  journey: {
    title: "Your fibroid care,", accent: "step by step.",
    steps: [
      { when: "First visit", h: "Your story", p: "How heavy your periods are, pain, pressure on the bladder or bowel, tiredness, and your plans for pregnancy." },
      { when: "Same week", h: "Scan and blood test", p: "An ultrasound maps the size, number and position of fibroids. A blood count checks for anaemia." },
      { when: "If needed", h: "A closer look", p: "A hysteroscopy for fibroids inside the cavity, or an MRI when planning surgery on a complex womb." },
      { when: "Follow-up", h: "Choosing together", p: "Options are laid out side by side, including doing nothing for now. You decide with full information." },
      { when: "Ongoing", h: "Review", p: "Symptoms, iron levels and the fibroids are reviewed. The plan changes if your life or symptoms change." },
    ],
  },
  timeline: {
    title: "After a keyhole myomectomy,", accent: "week by week.", unit: "Week", max: 8, start: 0,
    intro: "A general guide to recovery after keyhole fibroid removal. Open surgery takes longer. Your own plan is given before you go home.",
    ticks: ["Day 0", "Week 2", "Week 4", "Week 6", "Week 8"],
    stages: [
      { at: 0, h: "Day of surgery", items: ["Walking the same evening", "Pain relief by the clock", "Shoulder tip pain from the gas is common"] },
      { at: 1, h: "Week 1", items: ["Home after one or two nights", "Short walks several times a day", "Light spotting is normal"] },
      { at: 2, h: "Week 2", items: ["Most daily tasks", "Desk work for some", "Wound check"] },
      { at: 4, h: "Week 4", items: ["Driving once you can brake hard without pain", "Most office work", "Gentle exercise"] },
      { at: 6, h: "Week 6", items: ["Review visit", "Sex when you feel ready", "Lifting heavier things"] },
      { at: 8, h: "Week 8", items: ["Full activity for most women", "Advice on timing a pregnancy", "Iron levels rechecked"] },
    ],
  },
  risks: {
    title: "Risks,", accent: "honestly.",
    leftTitle: "Risks of leaving troublesome fibroids", left: ["Anaemia and tiredness from heavy bleeding", "Pressure on the bladder or bowel", "Some fibroids affect fertility or pregnancy", "Rarely, sudden pain if a fibroid outgrows its blood supply"],
    rightTitle: "Risks of surgery", right: ["Bleeding, sometimes needing a transfusion", "Infection", "Injury to nearby organs, which is uncommon", "With myomectomy, a small chance of needing a hysterectomy if bleeding cannot be controlled"],
    context: "Every option has trade-offs. Benefits and risks depend on individual circumstances, which is why the plan is made with you, not for you.",
  },
  warning: { intro: "Seek care urgently if you have:", items: ["Bleeding that soaks a pad every hour for more than two hours", "Fainting, a racing heart or breathlessness", "Sudden severe pain in the lower tummy", "Heavy bleeding in pregnancy"] },
  faqs: [
    { q: "Do all fibroids need surgery?", a: "No. Most fibroids cause no symptoms and need no treatment. Surgery is considered when fibroids cause heavy bleeding, pain, pressure or fertility problems that medicines do not control." },
    { q: "Are heavy periods normal?", a: "Heavy periods are common, but they are not something you have to put up with. If you change pads every hour or two, pass large clots, or feel tired and breathless, have them checked." },
    { q: "Fibroids or adenomyosis: how do I know?", a: "An ultrasound, sometimes with an MRI, usually tells them apart. Fibroids are separate lumps, while adenomyosis makes the whole womb wall thicker. Some women have both." },
    { q: "Can fibroids be removed without removing the womb?", a: "Yes. A myomectomy removes fibroids and keeps the womb. Fibroids inside the cavity can often be removed through a hysteroscopy with no cut on the tummy." },
    { q: "Can I get pregnant with fibroids?", a: "Many women with fibroids have healthy pregnancies. Fibroids inside the cavity are the type most likely to affect fertility, and removing them may help." },
    { q: "Will my fibroids turn into cancer?", a: "Fibroids are benign and very rarely linked to cancer. A fibroid that grows quickly after menopause is checked more carefully." },
    { q: "Do fibroids come back after treatment?", a: "After a myomectomy, new fibroids can grow in some women over the following years. After a hysterectomy they cannot." },
  ],
  sources: [
    { t: "NICE NG88: Heavy menstrual bleeding, assessment and management", u: "https://www.nice.org.uk/guidance/ng88" },
    { t: "ACOG patient FAQ: Uterine fibroids", u: "https://www.acog.org/womens-health/faqs/uterine-fibroids" },
    { t: "RCOG patient information: Heavy periods", u: "https://www.rcog.org.uk/for-the-public/browse-our-patient-information/" },
  ],
  cta: { h: "Understand your", accent: "options first.", p: "Bring your scan reports. You will leave knowing what your fibroids mean and every option open to you.", topic: "fibroids and heavy periods" },
  approach: [
    "Dr. Gupta starts from one belief: a diagnosis does not automatically mean treatment. Many fibroids only need watching, and she will say so plainly.",
    "When treatment helps, she compares medicines, uterus preserving surgery and hysterectomy side by side. She performs laparoscopic, hysteroscopic and robot-assisted surgery at Venkateshwar Hospital, including for a large uterus and large fibroids, and chooses the approach that suits you rather than one approach for everyone.",
  ],
  deep: {
    title: "Heavy bleeding and", accent: "your iron.",
    paras: [
      "Heavy periods slowly drain the body's iron. Many women only realise how tired they had become once their iron is back to normal. Signs include tiredness, breathlessness on stairs, hair fall, pale skin and feeling cold.",
      "A simple blood count shows whether you are anaemic. Iron tablets, taken on alternate days with vitamin C, are often enough. Severe anaemia may need iron through a drip, especially before surgery.",
      "Treating the iron and the bleeding together makes any later decision about fibroids easier, and makes surgery safer if you need it.",
    ],
  },
  myths: [
    { m: "Fibroids always need an operation.", f: "Most fibroids never need surgery. Treatment depends on your symptoms, not on the fibroid being there." },
    { m: "A big fibroid means the womb must come out.", f: "Even large fibroids can often be removed with the womb kept, when you wish to keep it." },
    { m: "Heavy periods are just part of being a woman.", f: "Heavy bleeding is common, but it is not normal if it affects your life or your iron levels." },
    { m: "Fibroids turn into cancer.", f: "Fibroids are benign. Cancer arising from a fibroid is very rare." },
  ],
};

export const endometriosis: Guide = {
  slug: "/services/endometriosis-treatment-delhi/",
  name: "Endometriosis and pelvic pain",
  group: "Gynaecology",
  icon: "bloom",
  metaTitle: "Endometriosis treatment in Dwarka",
  description: "Endometriosis and severe period pain care in Dwarka: symptoms, diagnosis, medicines, keyhole surgery, fertility and long-term support.",
  reviewed: R,
  inShort: "Endometriosis happens when tissue similar to the womb lining grows outside the womb. It can cause severe period pain, pain during sex, bowel or bladder symptoms and difficulty conceiving. Medicines can control symptoms; keyhole surgery can confirm and treat it when needed.",
  hero: { eyebrow: "Endometriosis care in Delhi · a patient guide", h1: "Period pain that stops your life", accent: "is worth a closer look.", lede: "Endometriosis is common and often missed for years. This guide explains the symptoms, how it is found, and how medicines and keyhole surgery help, including when you want a baby.", visual: "art", photo: { src: "/images/lecture-endometriosis.jpg", alt: "Dr. Dharna Gupta giving a lecture on endometriosis to doctors" } },
  facts: [
    { k: "How common", v: "About 1 in 10", s: "women of reproductive age (WHO)" },
    { k: "Diagnosis", v: "Often late", s: "years of pain before a name is given" },
    { k: "A normal scan", v: "Does not rule it out", s: "small patches do not show" },
    { k: "Treatment", v: "Medicines or surgery", s: "often both, over time" },
  ],
  intro: {
    title: "What is", accent: "endometriosis?",
    paras: [
      "Endometriosis is a condition in which tissue similar to the lining of the womb grows outside the womb. It is most often found on the ovaries, the ligaments behind the womb, and the lining of the pelvis. Less often it involves the bowel or bladder.",
      "This tissue responds to the monthly hormone cycle, which causes inflammation, pain and scarring. On the ovary it can form a cyst filled with old blood, known as an endometrioma or chocolate cyst. Over time, scar tissue can stick organs together.",
      "Endometriosis is a long term condition. It is not caused by anything you did, and it is not just bad period pain. With the right care, most women can control their symptoms, protect their fertility and get back to normal life.",
    ],
  },
  types: {
    title: "Symptoms", accent: "to notice.",
    items: [
      { h: "Painful periods", accent: "Pain", p: "Period pain that stops you working, studying or sleeping, or that painkillers do not control.", note: "The most common symptom." },
      { h: "Pain at other times", accent: "Beyond periods", p: "Pain during or after sex, pain on opening the bowels or passing urine around periods, or pelvic pain most days.", note: "Often not linked to endometriosis until asked." },
      { h: "Trouble conceiving", accent: "Fertility", p: "Some women only find out they have endometriosis when tests are done for fertility.", note: "Many women with endometriosis still conceive." },
    ],
  },
  explorer: {
    eyebrow: "Treatment options", title: "Controlling pain,", accent: "protecting fertility.", visual: "art", labels: ["When it suits", "What it involves", "Good to know"],
    items: [
      { key: "pain", name: "Pain relief", art: "leaf", what: "Everyone, from the start, alongside other treatment.", how: "Anti-inflammatory painkillers taken regularly from the day before a period is due, with heat, gentle exercise and rest.", after: "If painkillers are not enough within a few months, hormonal treatment is added." },
      { key: "hormones", name: "Hormonal treatment", art: "cycle", what: "Most women with suspected or confirmed endometriosis who are not trying to conceive.", how: "The pill taken continuously, progestogen tablets, a hormonal IUD or, for a time, medicines that pause the cycle. These quieten the patches.", after: "Can be started without surgery. Symptoms often return if treatment stops." },
      { key: "surgery", name: "Keyhole surgery", art: "scope", what: "Pain that persists despite medicines, cysts that need removal, or to confirm the diagnosis.", how: "Laparoscopy to see and remove or destroy patches of endometriosis and free scar tissue. Deep disease may need a team approach.", after: "Most go home the same day or next. Hormones afterwards lower the chance of symptoms returning." },
      { key: "cyst", name: "Chocolate cysts", art: "lens", what: "Endometriomas that are large, painful, growing or uncertain on a scan.", how: "The cyst wall is removed carefully by keyhole surgery, protecting as much healthy ovary as possible.", after: "Egg reserve (AMH) is often checked first, especially if you plan a pregnancy." },
      { key: "fertility", name: "Fertility planning", art: "seed", what: "Women with endometriosis who want a baby now or later.", how: "Tests for both partners, then natural trying, surgery, IUI or IVF depending on age, tubes and egg reserve.", after: "The order of treatment matters. Planning early protects your choices." },
    ],
  },
  compare: {
    title: "Medicines", accent: "or surgery first?", intro: "Many women start with medicines. Surgery has a clear role for some. Here is how they compare.", cols: ["Hormonal medicines", "Keyhole surgery"],
    rows: [
      ["Confirms the diagnosis", "No", "Yes"],
      ["Pain relief", "Often good while taken", "Often good, may return"],
      ["Removes cysts and scar tissue", "No", "Yes"],
      ["Can be used while trying to conceive", "No", "Yes"],
      ["Recovery time", "None", "Days to a few weeks"],
    ],
    note: "Many women need both over the years. Benefits and risks depend on individual circumstances.",
  },
  journey: {
    title: "Your endometriosis care,", accent: "step by step.",
    steps: [
      { when: "First visit", h: "Being heard", p: "A careful history of your pain, periods, bowel and bladder symptoms, sex and plans for pregnancy. A pain diary helps." },
      { when: "Same week", h: "Scan", p: "A transvaginal ultrasound looks for cysts and signs of deeper disease. An MRI is used when deep endometriosis is suspected." },
      { when: "Early on", h: "Treatment begins", p: "Pain relief and hormonal treatment can start without waiting for surgery, if suitable." },
      { when: "If needed", h: "Keyhole surgery", p: "When pain persists, a cyst needs removal, or the diagnosis is unclear, laparoscopy is planned and explained in detail." },
      { when: "Long term", h: "Staying well", p: "Regular reviews of pain, treatment and fertility plans. You can message the clinic between visits." },
    ],
  },
  timeline: {
    title: "After keyhole surgery,", accent: "week by week.", unit: "Week", max: 6, start: 0,
    intro: "A general guide to recovery after laparoscopy for endometriosis. Recovery after deep or bowel surgery takes longer.",
    ticks: ["Day 0", "Week 2", "Week 4", "Week 6"],
    stages: [
      { at: 0, h: "Day of surgery", items: ["Home the same day or next", "Shoulder tip pain from the gas is common", "Walking helps"] },
      { at: 1, h: "Week 1", items: ["Rest and short walks", "Regular pain relief", "Light bleeding may happen"] },
      { at: 2, h: "Week 2", items: ["Many return to desk work", "Wound check", "Hormonal treatment started if planned"] },
      { at: 4, h: "Week 4", items: ["Most normal activity", "Exercise building up", "Driving when comfortable"] },
      { at: 6, h: "Week 6", items: ["Review visit with surgery findings", "Long term plan agreed", "Fertility plan if trying"] },
    ],
  },
  risks: {
    title: "Risks,", accent: "honestly.",
    leftTitle: "If endometriosis is left untreated", left: ["Pain can continue or worsen", "Cysts can grow and affect the ovary", "Scar tissue can affect the tubes and fertility", "Work, study and relationships can suffer"],
    rightTitle: "Risks of surgery", right: ["Infection and bleeding", "Injury to bowel, bladder or ureter, which is uncommon and higher with deep disease", "Reduced egg reserve after ovarian cyst surgery", "Symptoms returning in some women over the years"],
    context: "Endometriosis care is a long term plan. The aim is a life where pain no longer decides what you can do.",
  },
  warning: { intro: "Seek care urgently if you have:", items: ["Sudden severe pain in the lower tummy", "Pain with fever or vomiting", "Fainting or feeling very unwell", "Blood in urine or stools with severe pain"] },
  faqs: [
    { q: "Is severe period pain normal?", a: "Some discomfort is common. Pain that stops you going to work or school, or that painkillers do not control, is not normal and deserves a proper assessment." },
    { q: "My scan was normal. Can I still have endometriosis?", a: "Yes. Small patches of endometriosis do not show on an ultrasound. A normal scan does not rule it out, and treatment can still begin based on your symptoms." },
    { q: "What is a chocolate cyst?", a: "It is an endometriosis cyst on the ovary, filled with old dark blood that looks like melted chocolate. Not every chocolate cyst needs surgery." },
    { q: "Do I need surgery to be diagnosed?", a: "Not always. Many women start hormonal treatment based on symptoms and scan findings. Laparoscopy confirms the diagnosis and treats it at the same time when needed." },
    { q: "Can I get pregnant with endometriosis?", a: "Many women with endometriosis conceive naturally. Some need help with surgery, IUI or IVF. Planning early, with your egg reserve in mind, keeps more options open." },
    { q: "Will pregnancy or a hysterectomy cure endometriosis?", a: "Neither is a guaranteed fix. Pregnancy may ease symptoms for a while. Hysterectomy helps some women but does not remove patches elsewhere unless they are treated too. Treatment may help manage symptoms over the long term." },
    { q: "Does endometriosis come back after surgery?", a: "Symptoms return in some women over the following years. Hormonal treatment after surgery lowers this chance." },
  ],
  sources: [
    { t: "NICE NG73: Endometriosis, diagnosis and management", u: "https://www.nice.org.uk/guidance/ng73" },
    { t: "ESHRE guideline: Endometriosis (2022)", u: "https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Endometriosis-guideline" },
    { t: "WHO fact sheet: Endometriosis", u: "https://www.who.int/news-room/fact-sheets/detail/endometriosis" },
  ],
  cta: { h: "Your pain", accent: "is real.", p: "Bring a note of when the pain comes and what you have tried. You will be listened to.", topic: "endometriosis and pelvic pain" },
  approach: [
    "Dr. Gupta believes that a common symptom is not necessarily a normal one. Severe period pain is taken seriously from the first visit, without making you prove it.",
    "She teaches other doctors about diagnosing endometriosis and performs laparoscopic and robot-assisted surgery at Venkateshwar Hospital. Surgery is offered when it adds something, and always with your fertility plans in mind.",
  ],
  deep: {
    title: "Living well", accent: "with endometriosis.",
    paras: [
      "Endometriosis affects more than the pelvis. Poor sleep, tiredness, low mood and worry about the future are common. Talking about these at your visits is part of treatment, not a distraction from it.",
      "Regular movement, heat, good sleep and planning around heavy days help many women. Some find a pelvic physiotherapist useful for long-standing pain. There is no single diet for endometriosis, but a balanced diet with fewer processed foods suits most women.",
      "Keep a simple pain diary on your phone. Patterns over a few months make it easier to judge whether treatment is working and when to change it.",
    ],
  },
  myths: [
    { m: "Painful periods are normal and you should bear them.", f: "Pain that disrupts your life is a reason to see a doctor, not to cope alone." },
    { m: "You are too young to have endometriosis.", f: "Endometriosis can start in the teenage years, soon after periods begin." },
    { m: "Endometriosis means you cannot have a baby.", f: "Many women with endometriosis conceive, some naturally and some with help." },
    { m: "A hysterectomy is the only answer.", f: "Medicines and keyhole surgery help many women, and the womb can usually be kept." },
  ],
};
