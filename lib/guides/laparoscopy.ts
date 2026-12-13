import type { Guide } from "./types";
// Content for the laparoscopic surgery guide. Plain English, no dashes, no outcome claims.
// Facts checked against RCOG Consent Advice 2 (diagnostic laparoscopy), BSGE and NHS patient leaflets (Dec 2026).

const lapMeta = {
  slug: "/services/laparoscopic-surgery-delhi/",
  title: "Laparoscopic surgery in Dwarka",
  description:
    "Laparoscopic surgery in Dwarka explained: conditions treated, preparation, recovery week by week, hospital stay and honest risks.",
  reviewed: "11 December 2026",
};

const quickFacts = [
  { k: "Cuts", v: "1 to 4", s: "each about 0.5 to 1 cm" },
  { k: "Anaesthesia", v: "General", s: "you are fully asleep" },
  { k: "Hospital stay", v: "Day case to 2 nights", s: "depends on the operation" },
  { k: "Desk work", v: "1 to 3 weeks", s: "longer after a hysterectomy" },
];

const toc = [
  { id: "what", label: "What it is" },
  { id: "types", label: "Looking or treating" },
  { id: "conditions", label: "Conditions treated" },
  { id: "compare", label: "Keyhole or open" },
  { id: "journey", label: "Your surgery, step by step" },
  { id: "recovery", label: "Recovery, day by day" },
  { id: "risks", label: "Risks, honestly" },
  { id: "warning", label: "When to call us" },
  { id: "faq", label: "Questions" },
];

const intro = [
  "Laparoscopy is a way of operating inside the tummy through a few small cuts instead of one long one. A thin telescope with a camera, called a laparoscope, goes in through a cut near the belly button. The picture appears on a large screen, magnified, so the surgeon can see the womb, ovaries, tubes and the lining of the pelvis in fine detail.",
  "To make room to see and work, the tummy is gently filled with carbon dioxide gas. Slim instruments pass through one to three more small cuts lower down. At the end, the gas is let out and the cuts are closed with a stitch or skin glue. Most women are left with small scars that fade over the following months.",
  "Dr. Dharna Gupta holds a Fellowship in Minimal Access Surgery and has trained in robot-assisted surgery. She operates at Venkateshwar Hospital, Dwarka, where she is Associate Director of Obstetrics and Gynaecology. Every operation is planned after she has examined you and seen your scans, and the plan is explained to you in plain words before you agree to anything.",
];

const types = [
  {
    h: "Diagnostic laparoscopy",
    accent: "Looking",
    p: "Used to find the cause of a problem that scans and blood tests have not explained, such as long-standing pelvic pain, painful periods or difficulty getting pregnant. The surgeon looks carefully at every organ in the pelvis and may take a small sample of tissue (a biopsy). A dye test can show whether the fallopian tubes are open.",
    note: "Often a day case. Many women go home the same evening.",
  },
  {
    h: "Operative laparoscopy",
    accent: "Treating",
    p: "Used to treat a condition that has already been found, or one found during a diagnostic look, if you agreed to this beforehand. It ranges from removing a small patch of endometriosis to taking out a cyst, a fibroid, or the whole womb. The bigger the operation, the longer it takes and the longer recovery tends to be.",
    note: "Ranges from a day case to a stay of one or two nights.",
  },
];

export type Condition = { key: string; name: string; what: string; how: string; after: string };
const conditions: Condition[] = [
  {
    key: "endo", name: "Endometriosis",
    what: "Tissue similar to the womb lining grows outside the womb, often on the ovaries, the ligaments behind the womb or the lining of the pelvis. It can cause painful periods, pain during sex, pain on opening the bowels and difficulty getting pregnant.",
    how: "Laparoscopy is the most reliable way to confirm endometriosis. Patches can be removed (excision) or destroyed with energy during the same operation, and cysts on the ovary, called endometriomas, can be removed while protecting healthy ovarian tissue.",
    after: "Most women go home the same day or the next. Some will be offered hormonal treatment afterwards to reduce the chance of symptoms returning.",
  },
  {
    key: "cyst", name: "Ovarian cysts",
    what: "Fluid filled sacs on the ovary. Many are harmless and disappear by themselves. Some persist, grow, twist or cause pain, and some need to be looked at more closely.",
    how: "The cyst is peeled away from the ovary (cystectomy) so that the ovary stays in place and keeps working. If the ovary itself is badly damaged, or after menopause, removing the ovary may be discussed. The cyst is placed in a small bag before it is taken out.",
    after: "Usually a day case or one night in hospital, with a return to light work in about one to two weeks.",
  },
  {
    key: "fibroid", name: "Fibroids",
    what: "Non-cancerous growths of the womb muscle. They can cause heavy periods, pressure on the bladder, a swollen tummy, and sometimes difficulty getting pregnant.",
    how: "In a laparoscopic myomectomy, the fibroids are removed and the womb is carefully stitched, so that you keep your womb. Very large or very many fibroids are sometimes better removed through an open cut, and Dr. Gupta will tell you honestly which approach suits your scan.",
    after: "Usually one or two nights in hospital. Pregnancy is usually advised to wait for some months after the womb has been stitched, and delivery planning is discussed with you.",
  },
  {
    key: "ectopic", name: "Ectopic pregnancy",
    what: "A pregnancy that implants outside the womb, most often in a fallopian tube. It cannot continue and can cause dangerous internal bleeding if the tube ruptures.",
    how: "When surgery is needed, the pregnancy is removed laparoscopically, either by taking out the affected tube or by opening it, depending on its condition and on the other tube. In some early cases, medicines may be an option instead of surgery.",
    after: "Usually home within a day. Emotional support matters as much as physical recovery, and you are welcome to talk about it at your follow-up.",
  },
  {
    key: "hyst", name: "Hysterectomy",
    what: "Removal of the womb, considered for problems such as heavy bleeding, adenomyosis, fibroids or prolapse when other treatments have not helped, and only when you do not wish to have more children.",
    how: "In a total laparoscopic hysterectomy, the womb is freed using keyhole instruments and removed through the vagina, so there is no large cut on the tummy. Whether to keep or remove the ovaries is a separate decision that you make together with Dr. Gupta.",
    after: "Usually one or two nights in hospital. Expect about four to six weeks before returning to full activity, and no sex or heavy lifting until the top of the vagina has healed.",
  },
  {
    key: "fert", name: "Fertility checks",
    what: "When a couple has been trying for a while, laparoscopy can look for problems that scans miss, such as blocked tubes, scarring (adhesions) or hidden endometriosis.",
    how: "A dye test (chromotubation) shows whether the tubes are open. Adhesions can be divided, and endometriosis treated, during the same operation. It is often combined with a hysteroscopy to look inside the womb.",
    after: "Usually a day case. The findings help decide the next step, which might be trying naturally, medicines, IUI or IVF.",
  },
];

const compare = [
  ["Size of cuts", "1 to 4 small cuts, about 0.5 to 1 cm", "One cut, often 10 to 15 cm"],
  ["View of the pelvis", "Magnified on a screen", "Direct view"],
  ["Pain after surgery", "Usually less", "Usually more"],
  ["Time in hospital", "Same day to about 2 nights", "Often 2 to 4 nights"],
  ["Back to everyday life", "Often within 1 to 3 weeks", "Often 6 weeks or more"],
  ["When it may not suit", "Very large masses, heavy scarring from earlier surgery, some medical conditions", "Chosen when keyhole would be less safe"],
];

const journey = [
  { when: "Weeks before", h: "Plan together", p: "An examination, an ultrasound and blood tests. Dr. Gupta explains what she expects to find and do, what the alternatives are, and the risks, so you can sign the consent form knowing exactly what you are agreeing to. Tell us about all your medicines, especially blood thinners and hormone tablets." },
  { when: "The day before", h: "Get ready", p: "You will usually be asked not to eat for about six hours before the operation, and to drink only water until about two hours before. Remove nail polish and jewellery. Arrange for an adult to take you home and stay with you for the first night." },
  { when: "On the day", h: "The operation", p: "You meet the anaesthetist, change, and walk or are wheeled to the theatre. Under general anaesthesia you are fully asleep. A diagnostic look may take 30 to 45 minutes; a larger operation, such as a hysterectomy, can take two hours or more." },
  { when: "First hours", h: "Waking up", p: "You wake in the recovery room with small dressings on your tummy. You may feel sleepy, a little sick, and sore. You are encouraged to sip water, eat lightly and walk a little as soon as you are able, which helps the gas clear and lowers the risk of clots." },
  { when: "Going home", h: "With a plan", p: "Before you leave you receive pain relief, advice on wound care, a follow-up date, and the clinic WhatsApp number for questions. Your results and any biopsy reports are discussed at the follow-up visit." },
];

const recovery = [
  { day: 0, h: "Day of surgery", items: ["Rest, sip fluids, eat lightly", "Short walks with help", "No driving, no important decisions for 24 hours"] },
  { day: 2, h: "Days 1 to 3", items: ["Shoulder tip pain from the gas is common and fades in a day or two", "Some tummy ache and bloating, eased by regular pain relief", "Shower after 24 hours, pat the cuts dry"] },
  { day: 7, h: "End of week 1", items: ["Walking 30 minutes or more most days", "Desk work is often possible after a diagnostic or small operation", "Light spotting can be normal"] },
  { day: 14, h: "Week 2", items: ["Most daily activities are back", "Swimming once the cuts have healed, if no other procedure was done", "Driving when you can do an emergency stop comfortably"] },
  { day: 28, h: "Weeks 3 to 4", items: ["Most women are back at work after larger operations by now, or soon after", "Gentle exercise can build up", "Sex when you feel ready, unless told to wait"] },
  { day: 42, h: "Week 6", items: ["After a hysterectomy, a return to full activity including lifting and sex, once checked", "Follow-up visit to talk through results", "Your scars keep fading over the coming months"] },
];

const risks = {
  common: [
    "Shoulder tip pain and bloating from the gas, for a day or two",
    "Bruising, soreness or a little oozing around the small cuts",
    "Feeling sick after the anaesthetic",
    "A wound or urine infection, usually treated with a short course of medicine",
  ],
  serious: [
    "Damage to the bowel, bladder, womb or a large blood vessel. Overall, serious problems happen to about two women in every 1,000 having a diagnostic laparoscopy, and may need repair straight away, sometimes through a larger cut",
    "Being unable to complete the operation by keyhole, so that an open cut is needed",
    "A blood clot in the leg or lung, made less likely by early walking and, where needed, injections or stockings",
    "A hernia at one of the cut sites, later on",
  ],
  context: "Larger operations carry somewhat higher risks than a diagnostic look. Your own risks depend on your health, any previous surgery and the operation planned, and Dr. Gupta will go through them with you before you decide.",
};

const warning = [
  "Pain that is getting worse rather than better, especially with fever or vomiting",
  "Heavy bleeding, soaking a pad every hour or two, or large clots",
  "A cut that is hot, red, swollen or leaking smelly fluid",
  "Burning or difficulty when passing urine",
  "A painful, swollen calf, or sudden breathlessness or chest pain",
];

const lapFaqs = [
  { q: "Will I have a scar?", a: "You will have one to four small scars, each about half to one centimetre long. One is usually hidden in the belly button. They are pink at first and fade to thin pale lines over several months." },
  { q: "How long will I be in hospital?", a: "A diagnostic laparoscopy or a simple procedure is often a day case. Removing a cyst may mean one night. A myomectomy or hysterectomy usually means one or two nights. Dr. Gupta will tell you what to expect for your operation." },
  { q: "Why does my shoulder hurt after keyhole surgery?", a: "A little of the gas used during the operation can irritate the nerve under the diaphragm, and the pain is felt in the shoulder. It is common, harmless, and usually settles in a day or two. Walking and warm drinks help." },
  { q: "Can I get pregnant after laparoscopic surgery?", a: "Many operations, such as removing endometriosis, a cyst or blocked tube scarring, are done partly to protect fertility. After a myomectomy you may be advised to wait some months before trying. Ask about your own situation at the follow-up visit." },
  { q: "Is laparoscopy safe?", a: "It is a common, well established operation, and for many conditions it means less pain and a quicker recovery than open surgery. Like all surgery it has risks, which are explained above and discussed with you in person before you decide." },
  { q: "What is the difference between laparoscopic and robotic surgery?", a: "Both are keyhole surgery. In robot-assisted surgery, the surgeon controls the instruments from a console, which gives a 3D view and wristed instruments that can help in some complex operations. The surgeon is in control throughout. Dr. Gupta will tell you whether it offers any advantage in your case." },
  { q: "Where is the surgery done?", a: "Operations are done at Venkateshwar Hospital, Sector 18A, Dwarka, where Dr. Gupta is Associate Director of Obstetrics and Gynaecology. Consultations and follow-up can be at Women Care Clinic, Sector 22, Dwarka." },
];

const sources = [
  { t: "RCOG Consent Advice No. 2: Diagnostic laparoscopy", u: "https://www.bsge.org.uk/wp-content/uploads/2016/03/ca2-15072010.pdf" },
  { t: "BSGE patient information: Laparoscopy", u: "https://www.bsge.org.uk/wp-content/uploads/2020/12/laparoscopy.pdf" },
  { t: "University Hospital Southampton: Recovering well after gynaecological laparoscopic surgery", u: "https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Womenshealth/Recovering-well-after-gynaecological-laparoscopic-surgery-2082-PIL.pdf" },
];

export const laparoscopy: Guide = {
  slug: lapMeta.slug,
  name: "Laparoscopic surgery",
  group: "Surgery",
  icon: "scope",
  metaTitle: lapMeta.title,
  description: lapMeta.description,
  reviewed: lapMeta.reviewed,
  inShort: "Laparoscopy is keyhole surgery through small cuts, using a camera to see and treat problems in the abdomen or pelvis. It can be used for endometriosis, fibroids, cysts, ectopic pregnancy and fertility assessment. Recovery is usually quicker than open surgery, but it is still an operation with real risks.",
  hero: { eyebrow: "Laparoscopic surgery in Dwarka · a patient guide", h1: "Keyhole surgery,", accent: "explained plainly.", lede: "What laparoscopy is, which conditions it can treat, how to prepare, what recovery feels like week by week, and the risks, told honestly. Written for women in Dwarka and across Delhi who have been told they may need an operation.", visual: "ports", photo: { src: "/images/surgery-robotic-team.jpg", alt: "Dr. Dharna Gupta with her surgical team in the operating theatre" } },
  facts: quickFacts,
  factsNote: "Typical ranges. Your own plan depends on the operation and your health.",
  intro: { title: "What is", accent: "laparoscopy?", paras: intro },
  types: { title: "Looking, or", accent: "treating.", items: types },
  explorer: { eyebrow: "What it treats", title: "Conditions treated by", accent: "keyhole surgery.", visual: "womb", caption: "Simplified drawing · teal shows the area treated", labels: ["What it is", "How keyhole surgery helps", "Afterwards"], items: conditions },
  compare: { title: "Keyhole or", accent: "open surgery?", intro: "For most benign gynaecological operations, keyhole surgery is now the usual first choice. Open surgery still has a place, and sometimes it is the safer option. This is how the two usually compare.", cols: ["Keyhole (laparoscopic)", "Open"], rows: compare as [string, string, string][], note: "For some complex cases, robot-assisted surgery may be discussed as another keyhole option." },
  journey: { title: "Your surgery,", accent: "start to finish.", steps: journey },
  timeline: { title: "Recovery,", accent: "day by day.", intro: "Drag the slider to see what is typical at each stage after a straightforward laparoscopy. Larger operations, like a hysterectomy or myomectomy, take longer, and everyone heals at their own pace.", unit: "Day", max: 42, start: 2, ticks: ["Surgery", "Week 1", "Week 2", "Week 3", "Week 4", "Week 6"], stages: recovery.map((r) => ({ at: r.day, h: r.h, items: r.items })) },
  risks: { title: "The risks,", accent: "honestly.", leftTitle: "Common, and usually short lived", left: risks.common, rightTitle: "Uncommon, but serious", right: risks.serious, stat: { big: "About 1 in 500.", text: "Each dot is one woman having a diagnostic laparoscopy; the rose dot is roughly how many have a serious complication (about 2 in 1,000, RCOG).", dots: 500 }, context: risks.context },
  warning: { intro: "Contact the clinic or the hospital straight away if you notice:", items: warning },
  faqs: lapFaqs,
  sources,
  cta: { h: "Talk it through", accent: "before you decide.", p: "Bring your scans and reports. Dr. Gupta will examine you, explain your options with and without surgery, and answer every question.", topic: "laparoscopic surgery" },
};
