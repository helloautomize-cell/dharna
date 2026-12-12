// About Dr. Dharna Gupta. Facts from the doctor's brand and content brief (Dec 2026) and the old site.
// Copy rules (NMC 2026 + brief): no superlatives, no "expert"/"specialist" titles, no counts or success rates,
// no patient stories. "Areas of special focus", not specialities. No em or en dashes.

export const credentials = [
  { k: "MBBS", full: "Bachelor of Medicine, Bachelor of Surgery", what: "The basic medical degree every doctor in India holds.", where: "LLRM Medical College, Meerut" },
  { k: "DGO", full: "Diploma in Obstetrics and Gynaecology", what: "Postgraduate training focused on pregnancy, birth and women's health.", where: "BRD Medical College, Gorakhpur" },
  { k: "DNB", full: "Diplomate of National Board, Obstetrics and Gynaecology", what: "A postgraduate qualification awarded after a national board exam.", where: "Rajiv Gandhi Govt. Women and Children's Hospital, Puducherry" },
  { k: "MNAMS", full: "Member, National Academy of Medical Sciences", what: "Membership of the national academy, open to doctors who hold the DNB.", where: "National Academy of Medical Sciences, India" },
  { k: "FMAS", full: "Fellowship in Minimal Access Surgery", what: "Training in keyhole (laparoscopic) surgery techniques.", where: "Fellowship course" },
  { k: "FICOG", full: "Fellow, Indian College of Obstetricians and Gynaecologists", what: "A fellowship of the academic college of FOGSI.", where: "ICOG" },
  { k: "CIMP", full: "Credentialed IMS Menopause Practitioner", what: "A credential in menopause and midlife care from the Indian Menopause Society.", where: "Indian Menopause Society" },
] as const;

export type Stop = { key: string; year: string; place: string; h: string; accent: string; p: string; chips: string[] };
export const road: Stop[] = [
  { key: "meerut", year: "2004", place: "Meerut", h: "A first", accent: "white coat.", p: "She studied medicine at Lala Lajpat Rai Memorial Medical College, Meerut, and registered with the Delhi Medical Council in 2005.", chips: ["MBBS", "DMC Reg. No. 22969"] },
  { key: "gorakhpur", year: "2009", place: "Gorakhpur", h: "Choosing", accent: "women's health.", p: "She chose obstetrics and gynaecology, and trained in labour wards and clinics at BRD Medical College, Gorakhpur, earning her DGO.", chips: ["DGO", "BRD Medical College"] },
  { key: "puducherry", year: "2014", place: "Puducherry", h: "A national", accent: "board.", p: "Her DNB in Obstetrics and Gynaecology followed, at Rajiv Gandhi Government Women and Children's Hospital, Puducherry.", chips: ["DNB", "MNAMS"] },
  { key: "delhi", year: "2014", place: "New Delhi", h: "Busy wards,", accent: "long nights.", p: "As Senior Resident at Sardar Vallabh Bhai Patel Hospital, she managed emergencies, deliveries and operations in a busy public hospital.", chips: ["Senior Resident", "SVBP Hospital"] },
  { key: "dwarka", year: "2017", place: "Dwarka", h: "A clinic of", accent: "her own.", p: "After consultant roles at Artemis Hospital and Aakash Healthcare, she opened Women Care Clinic in Sector 22, Dwarka, for unhurried evening consultations.", chips: ["Artemis", "Aakash Healthcare", "Women Care Clinic"] },
  { key: "today", year: "Today", place: "Venkateshwar Hospital", h: "Surgeon, teacher,", accent: "your doctor.", p: "She is Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital, Dwarka. Along the way came FMAS, FICOG, training in robot-assisted surgery and the CIMP menopause credential.", chips: ["FMAS", "FICOG", "CIMP", "DNB examiner"] },
];

export const beliefs = [
  { h: "A common symptom is not necessarily a normal symptom.", p: "Heavy periods, painful periods and hot flushes that stop you living your life are worth a proper look, even if many women have them." },
  { h: "A diagnosis does not automatically mean treatment.", p: "A small fibroid or a simple cyst often needs only watching. A name for a finding is the start of a conversation, not an order to act." },
  { h: "Not every gynaecological condition needs surgery.", p: "Medicines, devices and time are real options. When surgery is right, she says why, and which approach suits you." },
  { h: "Not every woman with the same diagnosis needs the same treatment.", p: "Your age, your plans for pregnancy, your symptoms and your own wishes shape the plan, not a template." },
  { h: "Every woman deserves to understand her condition and take part in decisions about her health.", p: "She explains with drawings and plain words, answers your family's questions, and helps you decide when you feel unsure." },
];

export const pillars = [
  { key: "surgery", icon: "robot", tint: "teal", h: "Robot-assisted and minimally invasive surgery", p: "Laparoscopic and robot-assisted hysterectomy and myomectomy, including a large uterus and large fibroids, hysteroscopic surgery and uterus or fertility preserving surgery where appropriate.", links: [["Laparoscopic surgery", "/services/laparoscopic-surgery-delhi/"], ["Robot-assisted surgery", "/services/robotic-surgery-delhi/"], ["Hysteroscopy", "/services/hysteroscopic-surgery-delhi/"]] },
  { key: "pregnancy", icon: "heartbeat", tint: "rose", h: "High-risk pregnancy", p: "High blood pressure, diabetes and thyroid in pregnancy, pregnancy after a caesarean, after IVF or at an older age, previous loss and preterm birth risk.", links: [["High-risk pregnancy", "/services/high-risk-pregnancy-specialist-in-dwarka/"], ["Pregnancy check-ups", "/services/antenatal-checkup-care/"]] },
  { key: "menopause", icon: "moon", tint: "sand", h: "Menopause and midlife health", p: "Perimenopause, hot flushes and sleep, menopausal hormone therapy, bleeding changes, bone and heart health, and preventive care after 40.", links: [["Menopause and midlife", "/services/womens-health-specialist-in-dwarka-delhi/"]] },
  { key: "fibroids", icon: "fibroid", tint: "rose", h: "Fibroids, adenomyosis and heavy bleeding", p: "When fibroids need treatment and when they do not, medicines versus surgery, fibroids and fertility, and uterus preserving options.", links: [["Fibroids and heavy bleeding", "/services/fibroids-treatment-delhi/"], ["Keyhole surgery for fibroids", "/services/laparoscopic-surgery-delhi/"], ["Hysteroscopy", "/services/hysteroscopic-surgery-delhi/"]] },
  { key: "endo", icon: "bloom", tint: "teal", h: "Endometriosis and pelvic pain", p: "Severe period pain, chocolate cysts, deep endometriosis, endometriosis and fertility, and long term care with medicines or surgery.", links: [["Endometriosis and pelvic pain", "/services/endometriosis-treatment-delhi/"], ["Laparoscopic surgery", "/services/laparoscopic-surgery-delhi/"], ["Fertility care", "/services/infertility-treatment-in-delhi/"]] },
] as const;

export const alsoSees = [
  ["PCOS and periods", "/services/pcos-management/"], ["Fertility evaluation and IUI", "/services/infertility-treatment-in-delhi/"],
  ["Planning a pregnancy", "/services/preconceptional-counselling/"], ["Pregnancy check-ups", "/services/antenatal-checkup-care/"],
  ["Labour pain relief", "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/"], ["After the birth", "/services/postnatal-care/"],
  ["Care after a loss", "/services/care-of-pregnancy-loss/"], ["Contraception", "/services/family-planning-services/"],
  ["Screening and HPV vaccine", "/services/preventive-healthcare/"],
] as const;

export const approaches = [
  { k: "hysteroscopic", name: "Hysteroscopic", cut: "No cut", when: "Problems inside the womb: polyps, small submucous fibroids, a septum or scar tissue.", stay: "Usually home the same day" },
  { k: "laparoscopic", name: "Laparoscopic", cut: "3 to 4 small cuts", when: "Most hysterectomies, many fibroids, ovarian cysts and endometriosis.", stay: "Often home in 1 to 2 days" },
  { k: "robotic", name: "Robot-assisted", cut: "Small cuts, robotic arms", when: "Some complex cases, such as a very large uterus, deep endometriosis or difficult anatomy. Chosen case by case, not for everyone.", stay: "Often home in 1 to 2 days" },
  { k: "open", name: "Open", cut: "One larger cut", when: "Sometimes the safest route, for example with very large or many fibroids, or when keyhole surgery is not suitable.", stay: "Usually 3 to 4 days" },
] as const;

export const teaching = [
  { src: "/images/lecture-endometriosis.jpg", alt: "Dr. Dharna Gupta lecturing on the diagnosis of endometriosis", cap: "Lecture on diagnosing endometriosis" },
  { src: "/images/teaching-model.jpg", alt: "Dr. Dharna Gupta with a teaching model of the blood supply of the uterus", cap: "Teaching surgical anatomy" },
  { src: "/images/teaching-laptop.jpg", alt: "Dr. Dharna Gupta presenting slides at a medical meeting", cap: "Case discussion" },
  { src: "/images/conference.jpg", alt: "Dr. Dharna Gupta at the Millennium Update 2023 conference", cap: "Millennium Update, 2023" },
  { src: "/images/award-dgf-hd.jpg", alt: "Dr. Dharna Gupta at the Delhi Gynaecologist Forum silver jubilee function", cap: "Delhi Gynaecologist Forum, silver jubilee" },
  { src: "/images/teaching-venkateshwar.jpg", alt: "Dr. Dharna Gupta presenting investigations at a hospital teaching session", cap: "Teaching at Venkateshwar Hospital" },
  { src: "/images/panel-discussion.jpg", alt: "Dr. Dharna Gupta speaking on a panel at a women's health meeting", cap: "Panel discussion" },
  { src: "/images/award-dgf-kalam.jpg", alt: "Dr. Dharna Gupta receiving an award at the Delhi Gynaecologist Forum Dr A P J Abdul Kalam Awards", cap: "Delhi Gynaecologist Forum awards" },
  { src: "/images/speaking-event.jpg", alt: "Dr. Dharna Gupta at a medical meeting", cap: "At a medical meeting" },
] as const;

export const places = [
  { k: "clinic", name: "Women Care Clinic", where: "F-10, First Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi 110077", when: "Mon to Sat, 6:30 to 8:30 pm · Sun by appointment", items: ["Consultations and evaluation", "Period problems and PCOS", "Menopause care", "Pregnancy consultations", "Fertility evaluation", "Contraception and counselling", "Preventive check-ups"] },
  { k: "hospital", name: "Venkateshwar Hospital", where: "Sector 18A, Dwarka, New Delhi", when: "Tue, 9 am to 4 pm · appointments Mon to Sat", items: ["Robot-assisted and laparoscopic surgery", "Hysteroscopic surgery", "Fibroids and endometriosis", "Complex gynaecological conditions", "High-risk pregnancy", "Deliveries", "In-patient care"] },
] as const;

export const elsewhere = [
  { name: "YouTube", handle: "@drdharnaguptagynecologist", url: "https://www.youtube.com/@drdharnaguptagynecologist", p: "Hinglish videos on PCOS, fibroids, endometriosis, menopause, pregnancy and surgery, plus a series for families before an operation." },
  { name: "Quora", handle: "Dr. Dharna Gupta", url: "https://www.quora.com/profile/Dr-Dharna-Gupta", p: "Plain-language answers to questions women ask, from HRT to hysterectomy recovery." },
  { name: "LinkedIn", handle: "in/dr-dharna-gupta-205069150", url: "https://www.linkedin.com/in/dr-dharna-gupta-205069150", p: "Her professional profile, with notes for doctors and workplaces on surgery and menopause at work." },
] as const;

export const aboutFaqs = [
  { q: "What are Dr. Dharna Gupta's qualifications?", a: "MBBS, DGO, DNB (Obstetrics and Gynaecology), MNAMS, FMAS, FICOG and CIMP (Credentialed IMS Menopause Practitioner). She is registered with the Delhi Medical Council, Reg. No. 22969." },
  { q: "Where does she see patients?", a: "Evening consultations at Women Care Clinic, Manish Global Mall, Sector 22, Dwarka. Surgery, deliveries and hospital care at Venkateshwar Hospital, Sector 18A, Dwarka, where she is Associate Director of Obstetrics and Gynaecology." },
  { q: "How many years has she practised?", a: "More than 20 years in obstetrics and gynaecology, including training, residency and consultant roles in Gorakhpur, Puducherry and Delhi." },
  { q: "Does she always recommend robot-assisted surgery?", a: "No. She chooses the approach that suits each woman. Many problems need no operation at all, and when surgery is needed the options include hysteroscopic, laparoscopic, robot-assisted and open surgery." },
  { q: "Does she treat menopause?", a: "Yes. Menopause and midlife health is one of her main areas of focus. She holds the CIMP credential from the Indian Menopause Society." },
];
