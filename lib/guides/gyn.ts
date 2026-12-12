import type { Guide } from "./types";

const R = "11 December 2026";

export const hysteroscopy: Guide = {
  slug: "/services/hysteroscopic-surgery-delhi/",
  name: "Hysteroscopy",
  group: "Surgery",
  icon: "lens",
  metaTitle: "Hysteroscopy in Dwarka",
  description: "Hysteroscopy in Dwarka: why it is done, how it feels, recovery, risks and treatment of polyps, fibroids, septum or scar tissue.",
  reviewed: R,
  hero: { eyebrow: "Surgery · a patient guide", h1: "A look inside the womb,", accent: "with no cut.", lede: "A hysteroscopy uses a thin camera passed through the cervix to see and treat problems inside the womb. Here is why it is done, how it feels and what recovery is like.", visual: "art", photo: { src: "/images/dr-studio-smile.jpg", alt: "Dr. Dharna Gupta in her white coat" } },
  facts: [
    { k: "Cuts", v: "None", s: "through the natural opening" },
    { k: "Takes", v: "10 to 30 min", s: "depending on what is done" },
    { k: "Anaesthesia", v: "Local or general", s: "your choice is discussed" },
    { k: "Home", v: "Same day", s: "in almost every case" },
  ],
  intro: {
    title: "What is a", accent: "hysteroscopy?",
    paras: [
      "A hysteroscopy is a way of looking inside the womb using a thin telescope called a hysteroscope. It goes through the vagina and the cervix, so no cut is needed on the tummy. Fluid gently opens the womb so the lining, the openings of the tubes and any growths can be seen clearly on a screen.",
      "It can be used simply to look and take a small sample, or to treat the problem at the same time. Polyps, some fibroids, a septum dividing the womb, scar tissue, and lost IUDs can all be removed with fine instruments passed through the hysteroscope.",
      "Dr. Dharna Gupta performs both diagnostic and operative hysteroscopy. Small procedures may be done with local anaesthetic, while longer ones are done under a short general anaesthetic at Venkateshwar Hospital. Either way, most women go home the same day.",
    ],
  },
  types: {
    title: "Looking, or", accent: "treating.",
    items: [
      { h: "Diagnostic hysteroscopy", accent: "Looking", p: "Used to find the cause of abnormal bleeding, bleeding after menopause, repeated miscarriage or difficulty getting pregnant. A small sample of the lining may be taken.", note: "Often 10 to 15 minutes." },
      { h: "Operative hysteroscopy", accent: "Treating", p: "Used to remove polyps, fibroids inside the cavity, a septum or scar tissue, or to find and remove a lost IUD.", note: "Usually under a short anaesthetic." },
    ],
  },
  explorer: {
    eyebrow: "What it treats", title: "Problems inside", accent: "the womb.", visual: "art", labels: ["What it is", "How hysteroscopy helps", "Afterwards"],
    items: [
      { key: "fibroid", name: "Polyps", what: "Soft growths of the womb lining, usually harmless, which can cause irregular or heavy bleeding, bleeding between periods or difficulty getting pregnant.", how: "The polyp is removed at its base and sent for testing.", after: "Most women go home within a few hours and are back to normal in a day or two." },
      { key: "hyst", name: "Fibroids inside the cavity", what: "Fibroids that bulge into the womb cavity, called submucous fibroids, which often cause very heavy periods.", how: "The fibroid is shaved away in small pieces through the hysteroscope, with no cut on the tummy.", after: "Bleeding for a week or two is normal. Very large fibroids may need a second procedure." },
      { key: "fert", name: "Septum", what: "A band of tissue dividing the womb, present from birth, which can be linked with miscarriage.", how: "The septum is divided with fine scissors or energy, restoring a single cavity.", after: "A follow-up scan or look is sometimes advised before trying to conceive." },
      { key: "endo", name: "Scar tissue", what: "Adhesions inside the womb, sometimes after infection or a procedure, which can cause light or absent periods and fertility problems.", how: "The scar tissue is gently divided, and hormones may be given afterwards to help the lining heal.", after: "A second look is sometimes planned to check that the walls stay apart." },
      { key: "cyst", name: "Bleeding after menopause", what: "Any bleeding after menopause needs checking, even if it is light.", how: "The lining is examined and a sample taken. A polyp, if present, is removed at the same time.", after: "Results are discussed at a follow-up visit, usually within a week or two." },
    ],
  },
  journey: {
    title: "Your hysteroscopy,", accent: "step by step.",
    steps: [
      { when: "Before", h: "A plan together", p: "A scan and examination, and a discussion of local or general anaesthesia. The best time is usually just after a period ends." },
      { when: "On the day", h: "Getting ready", p: "If you are having a general anaesthetic, you will be asked not to eat for about six hours. A tablet to soften the cervix is sometimes given." },
      { when: "During", h: "The procedure", p: "You lie as for a smear test. The hysteroscope is passed through the cervix and fluid opens the womb. It takes 10 to 30 minutes." },
      { when: "After", h: "Recovery", p: "Period like cramps and light bleeding are common. Most women go home within a few hours." },
      { when: "1 to 2 weeks", h: "Results", p: "Any sample results are explained at a follow-up visit, with a plan if anything else is needed." },
    ],
  },
  timeline: {
    title: "Recovery,", accent: "day by day.", unit: "Day", max: 14, start: 1,
    intro: "Drag through the two weeks after a hysteroscopy to see what is typical. Recovery is usually quick.",
    ticks: ["Day 0", "Day 3", "Day 7", "Day 10", "Day 14"],
    stages: [
      { at: 0, h: "Same day", items: ["Cramps like a period, eased by painkillers", "Light bleeding", "Rest at home"] },
      { at: 1, h: "Days 1 to 2", items: ["Back to light activity", "Shower as normal", "Pads, not tampons"] },
      { at: 3, h: "Days 3 to 7", items: ["Most women back at work", "Bleeding or discharge settling", "Avoid swimming and sex until bleeding stops"] },
      { at: 8, h: "Week 2", items: ["Back to normal", "Follow-up visit for results", "Next period may be a little different"] },
      { at: 14, h: "Day 14", items: ["Bleeding stopped", "Exercise as usual", "Call if anything feels wrong"] },
    ],
  },
  risks: {
    title: "The risks,", accent: "honestly.",
    leftTitle: "Common and short lived", left: ["Period like cramps for a day or two", "Light bleeding or watery discharge for up to a week or two", "Feeling faint during a procedure under local anaesthetic", "Shoulder pain is rare, unlike laparoscopy"],
    rightTitle: "Uncommon, but important", right: ["Infection, with fever or a smelly discharge", "A small hole in the womb wall, which usually heals by itself and rarely needs a laparoscopy", "Heavy bleeding", "Fluid absorption during longer procedures, which is monitored carefully"],
    context: "Serious complications are uncommon. Dr. Gupta will explain the risks for your procedure before you agree.",
  },
  warning: { intro: "After a hysteroscopy, contact us straight away if you have:", items: ["Heavy bleeding, soaking a pad every hour", "Fever or a smelly discharge", "Pain getting worse rather than better", "Feeling generally unwell or faint"] },
  faqs: [
    { q: "Does a hysteroscopy hurt?", a: "Many women feel cramps like a period during and after. With local anaesthetic, you can ask to stop at any time. A short general anaesthetic is offered for longer procedures or if you prefer." },
    { q: "Is there any cut?", a: "No. The hysteroscope passes through the vagina and cervix, so there are no cuts or stitches on the tummy." },
    { q: "When is the best time in my cycle?", a: "Usually in the week after your period ends, when the lining is thin and the view is clear." },
    { q: "Can I get pregnant after a hysteroscopy?", a: "Yes. Removing polyps, a septum or scar tissue is often done to help fertility. You may be advised to wait one cycle first." },
    { q: "How soon can I go back to work?", a: "Most women return within one or two days after a diagnostic or simple procedure." },
    { q: "Will I need a hysteroscopy for bleeding after menopause?", a: "Often yes, if a scan shows a thickened lining. It is the most direct way to see the lining and take a sample." },
  ],
  sources: [
    { t: "NHS: Hysteroscopy", u: "https://www.nhs.uk/conditions/hysteroscopy/" },
    { t: "NHS: Hysteroscopy recovery", u: "https://www.nhs.uk/conditions/hysteroscopy/recovery/" },
    { t: "Guy's and St Thomas': Outpatient hysteroscopy", u: "https://guysandstthomas.nhs.uk/health-information/hysteroscopy/hysteroscopy-in-the-outpatient-department" },
  ],
  cta: { h: "Find the cause,", accent: "often in one visit.", p: "Bring your scan reports. A hysteroscopy can often find and treat the problem at the same time.", topic: "hysteroscopy" },
};

export const robotic: Guide = {
  slug: "/services/robotic-surgery-delhi/",
  name: "Robot-assisted surgery",
  group: "Surgery",
  icon: "robot",
  metaTitle: "Robot-assisted surgery in Delhi",
  description: "Robot-assisted gynaecological surgery in Delhi: how it works, who it may help, comparison with laparoscopy, recovery and risks.",
  reviewed: R,
  hero: { eyebrow: "Surgery · a patient guide", h1: "Robotic surgery,", accent: "the surgeon in control.", lede: "A robot does not operate on its own. It holds fine instruments that the surgeon moves from a console. Here is when that helps, and when standard keyhole surgery is just as good.", visual: "art", photo: { src: "/images/robotic-console-open.jpg", alt: "Dr. Dharna Gupta at an open robotic surgery console" } },
  facts: [
    { k: "Type", v: "Keyhole", s: "small cuts, like laparoscopy" },
    { k: "View", v: "3D, magnified", s: "with steady, wristed instruments" },
    { k: "Stay", v: "1 to 2 nights", s: "for most major operations" },
    { k: "Suited to", v: "Complex cases", s: "chosen case by case" },
  ],
  intro: {
    title: "What is robot-assisted", accent: "surgery?",
    paras: [
      "Robot-assisted surgery is a form of keyhole surgery. As in laparoscopy, the operation is done through a few small cuts. The difference is how the instruments are held. Instead of holding them directly, the surgeon sits at a console a few metres away and controls robotic arms that hold the camera and instruments.",
      "The console gives a magnified, three dimensional view, and the instruments have small wrists that bend and turn more than standard keyhole tools. The system filters out tiny hand tremors. These features can help in complex operations deep in the pelvis, for example severe endometriosis, a large or difficult hysterectomy, or extensive scar tissue.",
      "The robot never makes decisions or moves by itself. Dr. Dharna Gupta has trained in robot-assisted surgery and will tell you honestly whether it offers any advantage in your case. For many operations, standard laparoscopy gives the same benefits.",
    ],
  },
  explorer: {
    eyebrow: "Uses", title: "When robotic surgery", accent: "may help.", visual: "art", labels: ["The operation", "Why robotic may help", "Recovery"],
    items: [
      { key: "hyst", name: "Hysterectomy", art: "robot", what: "Removal of the womb for problems such as fibroids, adenomyosis or heavy bleeding when other treatments have not helped.", how: "In a large womb or a difficult pelvis, the 3D view and wristed instruments can make fine dissection easier.", after: "Usually one or two nights in hospital and about four to six weeks to full activity." },
      { key: "endo", name: "Severe endometriosis", art: "cycle", what: "Removal of deep endometriosis that may involve the bowel, bladder or ligaments behind the womb.", how: "Precise movement near delicate structures, often with other specialists involved.", after: "Recovery depends on how extensive the surgery is." },
      { key: "myo", name: "Myomectomy", art: "seed", what: "Removal of fibroids while keeping the womb.", how: "Wristed instruments can make careful stitching of the womb wall easier.", after: "Pregnancy is usually advised to wait some months after the womb is stitched." },
      { key: "adhesions", name: "Scar tissue", art: "scope", what: "Freeing organs stuck together after previous surgery or infection.", how: "A steady, magnified view helps separate tissues carefully.", after: "Similar to other keyhole operations." },
    ],
  },
  compare: {
    title: "Robotic or", accent: "standard keyhole?",
    intro: "Both are keyhole surgery with small cuts and quicker recovery than open surgery. Studies in benign gynaecology show broadly similar results for many operations, so the choice depends on your case.",
    cols: ["Robot-assisted", "Standard laparoscopy"],
    rows: [
      ["Cuts", "Small, sometimes one or two more ports", "Small, usually 1 to 4"],
      ["View", "3D, magnified, surgeon controls camera", "2D or 3D, magnified"],
      ["Instruments", "Wristed, tremor filtered", "Straight, rigid"],
      ["Operating time", "Can be longer, including setup", "Often shorter"],
      ["Cost", "Higher", "Lower"],
      ["Suited to", "Complex, deep pelvic operations", "Most routine keyhole operations"],
    ],
  },
  journey: {
    title: "Your operation,", accent: "step by step.",
    steps: [
      { when: "Planning", h: "Is robotic right for you?", p: "Scans, examination and an honest discussion of robotic, standard keyhole and open options, including costs." },
      { when: "Before", h: "Preparation", p: "Blood tests, an anaesthetic review, and advice on fasting and medicines." },
      { when: "The day", h: "Surgery", p: "Under general anaesthesia. The robotic arms are positioned, and Dr. Gupta operates from the console with the team beside you." },
      { when: "After", h: "Waking up", p: "Small dressings, early walking and eating, and pain relief. Most women stay one or two nights after major surgery." },
      { when: "Follow-up", h: "Results and recovery", p: "Wound check, any sample results, and advice on returning to work and exercise." },
    ],
  },
  timeline: {
    title: "Recovery,", accent: "week by week.", unit: "Week", max: 6, start: 1,
    intro: "Drag through the six weeks after a robotic hysterectomy or similar major operation. Smaller operations recover faster.",
    ticks: ["Surgery", "Week 2", "Week 4", "Week 6"],
    stages: [
      { at: 0, h: "First days", items: ["Walking the day after surgery", "Shoulder tip pain from the gas, which settles", "Home after one or two nights"] },
      { at: 1, h: "Week 1", items: ["Short walks several times a day", "Light bleeding after a hysterectomy is normal", "Shower as usual"] },
      { at: 2, h: "Weeks 2 to 3", items: ["More energy each day", "Desk work possible for some", "No heavy lifting"] },
      { at: 4, h: "Weeks 4 to 5", items: ["Most daily activities back", "Driving when you can brake hard comfortably", "Follow-up visit"] },
      { at: 6, h: "Week 6", items: ["Back to full activity for most", "Sex when checked and comfortable", "Scars keep fading"] },
    ],
  },
  risks: {
    title: "The risks,", accent: "honestly.",
    leftTitle: "Common, and usually short lived", left: ["Shoulder tip pain and bloating from the gas", "Soreness around the small cuts", "Feeling sick after the anaesthetic", "Tiredness for a few weeks"],
    rightTitle: "Uncommon, but serious", right: ["Injury to bowel, bladder, ureter or blood vessels, as with any pelvic surgery", "Changing to open surgery if keyhole is not safe", "Blood clots in the leg or lung", "Rarely, a technical problem with the robotic system, in which case the operation continues by standard keyhole or open surgery"],
    context: "The risks are broadly similar to standard keyhole surgery for the same operation. Your own risks depend on the operation and your health.",
  },
  warning: { intro: "After surgery, contact the clinic or hospital straight away if you have:", items: ["Pain getting worse rather than better", "Fever, vomiting or a swollen tummy", "Heavy bleeding", "A painful swollen calf, breathlessness or chest pain", "Difficulty passing urine"] },
  faqs: [
    { q: "Does the robot do the operation?", a: "No. The surgeon controls every movement from the console. The robot cannot move on its own." },
    { q: "Is robotic surgery better than laparoscopy?", a: "Not always. For many operations results are similar. Robotic assistance can help in complex cases deep in the pelvis. Dr. Gupta will tell you honestly which suits you." },
    { q: "Is it more expensive?", a: "Usually yes, because of the equipment. Costs are discussed openly before you decide." },
    { q: "How big are the scars?", a: "Small, usually under one to two centimetres each, similar to standard keyhole surgery." },
    { q: "Where is robotic surgery done?", a: "At a hospital with a robotic system. Dr. Gupta will explain where your operation would take place." },
    { q: "How soon can I go home?", a: "After a robotic hysterectomy, most women go home after one or two nights." },
  ],
  sources: [
    { t: "Cochrane: Robot-assisted surgery in gynaecology", u: "https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD011422.pub2/related-content/podcast/63976" },
    { t: "UCLH: Robotic hysterectomy", u: "https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/robotic-hysterectomy-minimal-access-surgery" },
    { t: "Randomized trial: conventional versus robotically assisted laparoscopic hysterectomy", u: "https://pubmed.ncbi.nlm.nih.gov/23395927/" },
  ],
  cta: { h: "An honest view", accent: "on your options.", p: "Robotic, standard keyhole or open: you will hear the pros and cons of each for your case.", topic: "robot-assisted surgery" },
};

export const familyPlanning: Guide = {
  slug: "/services/family-planning-services/",
  name: "Family planning",
  group: "Gynaecology",
  icon: "shield",
  metaTitle: "Contraception care in Dwarka",
  description: "Contraception advice in Dwarka: pills, copper and hormonal IUDs, injections, condoms, emergency contraception and sterilisation.",
  reviewed: R,
  hero: { eyebrow: "Contraception · a patient guide", h1: "The right method,", accent: "for this stage of life.", lede: "There is no single best contraception. Here is how each method works, how well it works in real life, and how to choose what suits you now.", visual: "art" },
  facts: [
    { k: "Most effective", v: "IUDs", s: "and implants, over 99%" },
    { k: "Copper IUD lasts", v: "5 to 10 years", s: "depending on type" },
    { k: "Emergency IUD", v: "Within 5 days", s: "of unprotected sex" },
    { k: "Reversible", v: "Almost all", s: "except sterilisation" },
  ],
  intro: {
    title: "Choosing", accent: "contraception.",
    paras: [
      "Contraception is not one decision for life. What suits you at 22 may not suit you after a baby, while breastfeeding, or in your forties. The right method depends on how well it needs to work, whether you want hormones, how often you want to think about it, your health, and your plans for future children.",
      "Effectiveness matters. Methods that you do not need to remember, such as IUDs, work over 99% of the time. Pills and condoms work very well when used perfectly, but in real life, missed pills and slips mean they are less reliable.",
      "Dr. Dharna Gupta explains every option without pressure, checks for any reason a method may not suit you, and can fit an IUD at the clinic. You can switch or stop at any time.",
    ],
  },
  types: {
    title: "Three", accent: "kinds.",
    items: [
      { h: "Long acting", accent: "Set and forget", p: "Copper IUD, hormonal IUD and injections. Highly effective because there is nothing to remember day to day.", note: "Over 99% for IUDs." },
      { h: "Short acting", accent: "Daily or each time", p: "The pill and condoms. Work well when used every time, and condoms also protect against infections.", note: "Less reliable with typical use." },
      { h: "Permanent", accent: "When your family is complete", p: "Tubal sterilisation for women and vasectomy for men. Meant to be permanent.", note: "Vasectomy is simpler and safer." },
    ],
  },
  explorer: {
    eyebrow: "Methods", title: "Each method,", accent: "explained.", visual: "art", labels: ["How it works", "Good to know", "Who it suits"],
    items: [
      { key: "cu", name: "Copper IUD", art: "shield", what: "A small T shaped device placed in the womb. Copper stops sperm reaching the egg. No hormones.", how: "Fitted in a few minutes at the clinic. Lasts 5 to 10 years. Periods can be heavier for a few months.", after: "Women who want long lasting, hormone free contraception, including after a baby." },
      { key: "lng", name: "Hormonal IUD", art: "shield", what: "A small T shaped device that releases a low dose of progestogen into the womb.", how: "Lasts several years. Periods usually become much lighter, and some women stop having periods.", after: "Women with heavy periods, or who want very reliable, low hormone contraception." },
      { key: "pill", name: "The pill", art: "calendar", what: "A daily tablet. The combined pill contains two hormones; the mini pill contains one.", how: "Works well if taken every day. Can help acne and painful periods. Not suitable for everyone, for example some smokers over 35 or women with migraine with aura.", after: "Women who are happy to take a daily tablet and like regular, lighter periods." },
      { key: "inj", name: "Injection", art: "heartbeat", what: "A progestogen injection every three months.", how: "Periods often become irregular or stop. Fertility can take some months to return after stopping.", after: "Women who prefer not to take a daily pill or have a device fitted." },
      { key: "condom", name: "Condoms", art: "shield", what: "A barrier that stops sperm reaching the egg.", how: "The only method that also protects against sexually transmitted infections. Must be used every time.", after: "Anyone, alone or alongside another method." },
      { key: "ec", name: "Emergency contraception", art: "moon", what: "Used after unprotected sex or a contraceptive slip.", how: "A copper IUD within five days is the most effective. Emergency pills work best the sooner they are taken.", after: "Contact us as soon as possible after unprotected sex." },
    ],
  },
  journey: {
    title: "Your visit,", accent: "step by step.",
    steps: [
      { when: "Before", h: "Think about your needs", p: "How soon you might want a baby, whether you prefer hormones or not, and how your periods are." },
      { when: "The visit", h: "A conversation", p: "Your health, blood pressure and any medicines are checked, and each option is explained honestly." },
      { when: "Same day", h: "Starting your method", p: "Pills or injections can often start the same day. An IUD can usually be fitted at the visit or soon after." },
      { when: "6 weeks", h: "Check-up", p: "After an IUD, a quick check that it is in place and you are comfortable." },
      { when: "Any time", h: "Change your mind", p: "You can switch or stop any method whenever your plans change." },
    ],
  },
  timeline: {
    title: "After an IUD,", accent: "week by week.", unit: "Week", max: 12, start: 0,
    intro: "Drag through the first three months after an IUD fitting to see what is typical. Most changes settle with time.",
    ticks: ["Fitting", "Week 4", "Week 8", "Week 12"],
    stages: [
      { at: 0, h: "Fitting day", items: ["Cramps for a few hours", "Light spotting", "Back to normal activities"] },
      { at: 1, h: "Weeks 1 to 3", items: ["Irregular spotting is common", "Check the threads if shown how", "Use condoms for 7 days if fitted for a hormonal IUD mid cycle"] },
      { at: 4, h: "Weeks 4 to 6", items: ["Check-up visit", "Periods may be heavier with copper", "Periods often lighter with hormonal IUD"] },
      { at: 8, h: "Weeks 7 to 12", items: ["Bleeding pattern settling", "Most women forget it is there", "Call if pain persists"] },
      { at: 12, h: "3 months on", items: ["Protection continues for years", "Removal is quick whenever you want", "Fertility returns soon after removal"] },
    ],
  },
  risks: {
    title: "Side effects,", accent: "honestly.",
    leftTitle: "Common and often settle", left: ["Irregular spotting in the first months with hormonal methods", "Heavier periods for a while with a copper IUD", "Breast tenderness or nausea with the pill at first", "Cramps for a day after an IUD fitting"],
    rightTitle: "Uncommon, but important", right: ["An IUD coming out, about 1 in 20, most often in the first months", "Infection soon after an IUD fitting, uncommon", "Damage to the womb during fitting, rare, about 1 in 1,000", "Blood clots with the combined pill, rare, and higher in smokers"],
    context: "Dr. Gupta will check whether any method is unsafe for you before you start.",
  },
  warning: { intro: "Contact us soon if you have:", items: ["Severe tummy pain or fever after an IUD fitting", "You cannot feel your IUD threads, or can feel the hard plastic", "A painful swollen calf, chest pain or sudden breathlessness on the pill", "A missed period or a positive pregnancy test"] },
  faqs: [
    { q: "Does an IUD hurt to fit?", a: "Most women feel cramps for a few minutes during fitting and for a few hours afterwards. Pain relief beforehand helps." },
    { q: "Can an IUD be fitted after a baby?", a: "Yes. It can be fitted soon after birth or from about four to six weeks after. It is safe while breastfeeding." },
    { q: "Does the pill affect future fertility?", a: "No. Fertility returns quickly after stopping the pill or removing an IUD. It can take some months after the injection." },
    { q: "Can I use the pill if I smoke?", a: "The combined pill is not advised for smokers over 35. The mini pill or an IUD are safer options." },
    { q: "What is the most effective option?", a: "IUDs and implants work over 99% of the time. Sterilisation is also very effective but is meant to be permanent." },
    { q: "Is sterilisation reversible?", a: "It should be considered permanent. Reversal is not always possible or successful, so long acting methods are often a better choice if you are unsure." },
  ],
  sources: [
    { t: "NHS: How effective is contraception at preventing pregnancy?", u: "https://www.nhs.uk/contraception/choosing-contraception/how-well-it-works-at-preventing-pregnancy/" },
    { t: "FPA: Your guide to contraception", u: "https://www.fpa.org.uk/pi/dchs-contraception" },
    { t: "FPA: Long-acting reversible contraception", u: "https://www.fpa.org.uk/pi/dchs-larc" },
  ],
  cta: { h: "Choose", accent: "with confidence.", p: "Every option explained, and an IUD can often be fitted at the clinic.", topic: "family planning" },
};

export const menopause: Guide = {
  slug: "/services/womens-health-specialist-in-dwarka-delhi/",
  name: "Menopause and midlife",
  group: "Midlife",
  icon: "moon",
  metaTitle: "Menopause care in Dwarka",
  description: "Menopause and midlife care in Dwarka: hot flushes, sleep, mood, HRT choices, non-hormonal care, bone and heart health with Dr. Dharna Gupta.",
  reviewed: R,
  hero: { eyebrow: "Midlife · a patient guide", h1: "Menopause,", accent: "on your terms.", lede: "Hot flushes, poor sleep, mood changes and changing periods are common in midlife, and they are treatable. Here is what is happening and the choices you have.", visual: "art", photo: { src: "/images/dr-desk-clinic.jpg", alt: "Dr. Dharna Gupta at her desk in Women Care Clinic" } },
  facts: [
    { k: "Average age", v: "Mid 40s to 50s", s: "Indian women often earlier" },
    { k: "Diagnosis", v: "From symptoms", s: "usually no blood test after 45" },
    { k: "HRT", v: "Most effective", s: "for hot flushes and sweats" },
    { k: "Before 40", v: "See a doctor", s: "early menopause needs care" },
  ],
  intro: {
    title: "What is", accent: "menopause?",
    paras: [
      "Menopause is when periods stop for good because the ovaries no longer release eggs. It is confirmed when you have had no period for a year. The years before, called perimenopause, are often when symptoms start, as hormone levels rise and fall unpredictably.",
      "Common symptoms include hot flushes, night sweats, poor sleep, low mood or anxiety, brain fog, joint aches, vaginal dryness, and changes in periods. Some women have few symptoms; others find daily life and work badly affected. Lower oestrogen also affects bones and the heart over time.",
      "Dr. Dharna Gupta holds a certificate in menopause and midlife health. She helps you understand what is happening, explains the benefits and risks of hormone replacement therapy (HRT) and other options in plain words, and plans checks for bones, heart and screening.",
    ],
  },
  explorer: {
    eyebrow: "Symptoms", title: "Common symptoms,", accent: "and what helps.", visual: "art", labels: ["What happens", "What helps", "Good to know"],
    items: [
      { key: "flush", name: "Hot flushes and sweats", art: "moon", what: "Sudden waves of heat, often with sweating and a racing heart, by day or at night.", how: "HRT is the most effective treatment. Non hormonal medicines, layered clothing, a cool bedroom and avoiding triggers such as spicy food also help.", after: "They can last several years, but usually ease over time." },
      { key: "sleep", name: "Sleep and mood", art: "moon", what: "Poor sleep, irritability, low mood, anxiety and difficulty concentrating.", how: "Treating night sweats often improves sleep. Cognitive behavioural therapy (CBT) can help mood and flushes. HRT may help mood related to menopause.", after: "New or severe depression needs its own assessment and care." },
      { key: "vaginal", name: "Vaginal and bladder", art: "lens", what: "Dryness, soreness, pain with sex, and needing to pass urine more often or infections.", how: "Vaginal moisturisers and lubricants, and low dose vaginal oestrogen, which is very safe for most women.", after: "These symptoms often continue without treatment, unlike hot flushes." },
      { key: "periods", name: "Changing periods", art: "cycle", what: "Cycles become shorter, longer, lighter or heavier before they stop.", how: "Heavy or very frequent bleeding can be treated, for example with a hormonal IUD, which can also form part of HRT.", after: "Bleeding after menopause always needs checking." },
      { key: "bones", name: "Bones and heart", art: "heartbeat", what: "Lower oestrogen speeds up bone loss and changes cholesterol over time.", how: "Weight bearing exercise, calcium and vitamin D, not smoking, and HRT where suitable. A bone density scan if you are at higher risk.", after: "Regular checks of blood pressure, sugar and cholesterol." },
    ],
  },
  compare: {
    title: "HRT,", accent: "in balance.",
    intro: "For most women under 60 or within 10 years of menopause, the benefits of HRT for symptoms outweigh the risks. The type and route matter, and the decision is yours.",
    cols: ["Benefits", "Risks to weigh"],
    rows: [
      ["Hot flushes and sweats", "Usually much better within weeks", "Not suitable after some cancers"],
      ["Bones", "Lowers the risk of osteoporosis and fracture", "Combined HRT slightly raises breast cancer risk with longer use"],
      ["Vaginal symptoms", "Improve with HRT or vaginal oestrogen", "Tablets slightly raise clot risk; patches and gels do not"],
      ["Mood and sleep", "Often improve when sweats settle", "Side effects such as breast tenderness, usually short lived"],
    ],
    note: "Vaginal oestrogen alone has very low risk and can be used by most women.",
  },
  journey: {
    title: "Your menopause visit,", accent: "step by step.",
    steps: [
      { when: "Before", h: "Track your symptoms", p: "Note your periods, flushes, sleep and mood for a few weeks. It helps to see patterns." },
      { when: "The visit", h: "Your story and goals", p: "Symptoms, health history, family history of breast cancer, clots or heart disease, and what you want help with." },
      { when: "Checks", h: "Examination and tests", p: "Blood pressure, weight, breast and pelvic checks, and blood tests only when they add something, for example under 45." },
      { when: "Plan", h: "Choosing treatment", p: "HRT, non hormonal options or lifestyle changes, chosen together, with clear information on benefits and risks." },
      { when: "3 months", h: "Review", p: "How symptoms have changed, any side effects, and adjustments. Then a yearly review." },
    ],
  },
  timeline: {
    title: "Starting HRT,", accent: "month by month.", unit: "Month", max: 12, start: 1,
    intro: "Drag through the first year of treatment to see what is typical. Everyone responds differently, and doses can be adjusted.",
    ticks: ["Start", "Month 3", "Month 6", "Month 9", "Month 12"],
    stages: [
      { at: 0, h: "Starting", items: ["Patch, gel or tablet chosen with you", "Progestogen added if you have a womb", "Keep a symptom diary"] },
      { at: 1, h: "Weeks 2 to 8", items: ["Hot flushes often ease within weeks", "Breast tenderness or spotting can happen at first", "Sleep starts to improve"] },
      { at: 3, h: "Month 3", items: ["Review visit", "Dose or type adjusted if needed", "Vaginal symptoms may take longer"] },
      { at: 6, h: "Month 6", items: ["Most side effects settled", "Bleeding pattern clearer", "Keep active for bones and heart"] },
      { at: 12, h: "One year", items: ["Yearly review of benefits and risks", "Breast and cervical screening up to date", "Continue as long as benefits outweigh risks"] },
    ],
  },
  risks: {
    title: "HRT risks,", accent: "in context.",
    leftTitle: "Common, usually short lived", left: ["Breast tenderness", "Spotting or bleeding in the first months", "Bloating or headaches", "Mood changes with some progestogens"],
    rightTitle: "Less common, worth weighing", right: ["A small rise in breast cancer risk with combined HRT used for several years", "Blood clots with tablets, but not with patches or gels", "Stroke with tablets, mainly in women over 60", "Not usually suitable after breast cancer"],
    context: "For most women in their forties and fifties, these risks are small. Your own family and health history shape the advice you receive.",
  },
  warning: { intro: "In midlife, book a visit soon if you have:", items: ["Any bleeding after your periods have stopped for a year", "Very heavy bleeding or bleeding between periods", "A breast lump or nipple change", "A painful swollen calf or chest pain while on HRT", "Periods stopping before age 40"] },
  faqs: [
    { q: "Do I need a blood test to diagnose menopause?", a: "Not usually after 45. Diagnosis is based on symptoms and your periods. Blood tests are useful under 45, or when the picture is unclear." },
    { q: "Is HRT safe?", a: "For most women under 60, or within 10 years of menopause, the benefits for symptoms outweigh the risks. Patches and gels do not raise the risk of clots. Your own history shapes the advice." },
    { q: "How long can I take HRT?", a: "There is no fixed limit. Many women take it for several years. The decision is reviewed with you each year." },
    { q: "What if I cannot or do not want to take hormones?", a: "Non hormonal medicines, CBT, and lifestyle changes help many women. Vaginal moisturisers help dryness." },
    { q: "Can I still get pregnant in perimenopause?", a: "Yes. Contraception is advised until two years after your last period if under 50, or one year if over 50." },
    { q: "What is early menopause?", a: "Menopause before 45 is early, and before 40 is called premature ovarian insufficiency. Hormone treatment is usually advised until the natural age of menopause to protect bones and heart." },
  ],
  sources: [
    { t: "NHS: Treatment for menopause and perimenopause", u: "https://www.nhs.uk/conditions/menopause/treatment/" },
    { t: "NICE NG23: Menopause, information for the public", u: "https://www.nice.org.uk/guidance/NG23/ifp/chapter/Treating-menopausal-symptoms" },
    { t: "NHS: About hormone replacement therapy (HRT)", u: "https://www.nhs.uk/medicines/hormone-replacement-therapy-hrt/about-hormone-replacement-therapy-hrt" },
  ],
  cta: { h: "Feel like", accent: "yourself again.", p: "Bring a list of your symptoms and questions. You will leave with a plan that fits you.", topic: "menopause care" },
};

export const screening: Guide = {
  slug: "/services/preventive-healthcare/",
  name: "Screening and check-ups",
  group: "Gynaecology",
  icon: "steth",
  metaTitle: "Women's health check-ups in Dwarka",
  description: "Women's health check-ups in Dwarka: Pap smear, HPV testing and vaccine, breast awareness, blood tests and preventive care by age.",
  reviewed: R,
  hero: { eyebrow: "Prevention · a patient guide", h1: "Small checks,", accent: "big difference.", lede: "Cervical cancer is one of the few cancers that can largely be prevented. Here is how screening, the HPV vaccine and a yearly check-up keep you ahead.", visual: "art" },
  facts: [
    { k: "HPV vaccine", v: "9 to 14 years", s: "best age, catch-up later" },
    { k: "Screening from", v: "Age 25 to 30", s: "Pap or HPV test" },
    { k: "Every", v: "3 to 5 years", s: "if results are normal" },
    { k: "Takes", v: "5 minutes", s: "and is rarely painful" },
  ],
  intro: {
    title: "Why", accent: "screening matters.",
    paras: [
      "Cervical cancer is one of the most common cancers among women in India, but it develops slowly. Long before cancer forms, the cervix shows cell changes that a simple test can find, and these changes can be treated. Most cervical cancers are caused by long lasting infection with high risk types of human papillomavirus (HPV).",
      "Two tools prevent most cases. The HPV vaccine, best given before any sexual contact, protects against the types that cause most cancers. Regular screening with a Pap smear, an HPV test or both finds changes early. India now offers the HPV vaccine to girls through a national programme.",
      "A yearly women's health check with Dr. Dharna Gupta brings these together with breast awareness, blood pressure, weight, and blood tests where useful, such as for anaemia, thyroid and sugar. It is also a good time to ask about periods, contraception or anything else on your mind.",
    ],
  },
  explorer: {
    eyebrow: "The checks", title: "What each", accent: "check is for.", visual: "art", labels: ["What it is", "When", "What happens next"],
    items: [
      { key: "pap", name: "Pap smear", art: "lens", what: "A few cells are gently taken from the cervix with a soft brush and checked under a microscope for changes.", how: "From about age 25, every three years if normal, or as advised.", after: "Most results are normal. Abnormal results usually mean a repeat test or a closer look called colposcopy." },
      { key: "hpv", name: "HPV test", art: "steth", what: "A test on a similar sample that looks for high risk HPV types.", how: "From about age 30, every five years if negative, alone or with a Pap smear.", after: "A positive result is common and usually clears on its own. It means closer follow-up, not cancer." },
      { key: "vaccine", name: "HPV vaccine", art: "shield", what: "A vaccine that protects against the HPV types that cause most cervical cancers and genital warts.", how: "Best at 9 to 14 years. Older girls and young women can also benefit, and the doctor will advise on doses.", after: "Screening is still needed later, as the vaccine does not cover every type." },
      { key: "breast", name: "Breast awareness", art: "steth", what: "Knowing how your breasts normally look and feel, and a clinical breast examination at your check-up.", how: "Every month on your own, and at your yearly visit. Mammograms are advised from about 40 to 45, or earlier with a family history.", after: "Report any lump, skin change or nipple discharge promptly." },
      { key: "general", name: "Yearly check", art: "heartbeat", what: "Blood pressure, weight, and blood tests where useful, such as haemoglobin, thyroid, sugar and cholesterol.", how: "Once a year, or as advised.", after: "Results explained, with simple steps to stay well." },
    ],
  },
  journey: {
    title: "Your check-up,", accent: "step by step.",
    steps: [
      { when: "Booking", h: "Pick a good day", p: "For a Pap smear, avoid your period. Avoid sex, douching and vaginal creams for two days before." },
      { when: "Talk", h: "Your health", p: "A short conversation about periods, symptoms, family history and vaccines." },
      { when: "Checks", h: "Examination", p: "Blood pressure, weight, a breast check, and a gentle speculum examination for the smear or HPV test." },
      { when: "1 to 2 weeks", h: "Results", p: "Results are shared and explained. Most are normal." },
      { when: "Next", h: "Your reminder", p: "A plan for your next screening and vaccines, and follow-up if anything needs a closer look." },
    ],
  },
  timeline: {
    title: "A lifetime,", accent: "of checks.", unit: "Age", max: 65, start: 30,
    intro: "Drag through the decades to see which checks are usually advised at each age. Your own schedule may differ based on your history.",
    ticks: ["9", "20", "30", "45", "65"],
    stages: [
      { at: 0, h: "9 to 14", items: ["HPV vaccine", "Talking about periods", "Healthy habits"] },
      { at: 15, h: "15 to 24", items: ["HPV vaccine catch-up if missed", "Contraception advice", "Anaemia and thyroid checks if symptoms"] },
      { at: 25, h: "25 to 29", items: ["Pap smear every 3 years", "Breast awareness", "Yearly check-up"] },
      { at: 30, h: "30 to 44", items: ["HPV test every 5 years, or Pap every 3", "Blood pressure and sugar", "Pre-pregnancy checks if planning"] },
      { at: 45, h: "45 to 65", items: ["Screening continues", "Mammogram as advised", "Bone health and menopause care"] },
      { at: 65, h: "65 and over", items: ["Screening may stop if previous results were normal", "Any bleeding after menopause checked", "Yearly general health check"] },
    ],
  },
  risks: {
    title: "What to", accent: "expect.",
    leftTitle: "Usually minor", left: ["Brief discomfort during the smear", "Light spotting for a day afterwards", "A sore arm after the vaccine", "Waiting for results can feel stressful"],
    rightTitle: "Good to know", right: ["No test is perfect, so keep up regular screening", "An abnormal result is common and is rarely cancer", "HPV is very common and usually clears by itself", "Symptoms such as bleeding after sex need checking even if a recent test was normal"],
  },
  warning: { intro: "Do not wait for your next screening if you have:", items: ["Bleeding after sex or between periods", "Any bleeding after menopause", "Unusual or smelly vaginal discharge", "Pelvic pain that does not settle", "A breast lump, skin dimpling or nipple discharge"] },
  faqs: [
    { q: "Does a Pap smear hurt?", a: "Most women feel only mild pressure or brief discomfort. It takes a few minutes. Tell us if you are anxious; we will go at your pace." },
    { q: "I am not sexually active. Do I need screening?", a: "If you have never had any sexual contact, the risk is very low. Talk to Dr. Gupta about whether screening is needed for you." },
    { q: "My HPV test is positive. Does that mean cancer?", a: "No. HPV is very common and usually clears by itself. A positive result means closer follow-up so any changes can be found early." },
    { q: "Is the HPV vaccine safe?", a: "Yes. It has been given to many millions of girls and women worldwide with a strong safety record. A sore arm is the most common side effect." },
    { q: "Can adults have the HPV vaccine?", a: "Yes, young women can benefit, especially before exposure to HPV. Dr. Gupta will advise whether it is useful at your age." },
    { q: "How often should I have a check-up?", a: "A yearly women's health check is a good habit, with cervical screening every three to five years depending on the test." },
  ],
  sources: [
    { t: "PIB: National HPV vaccination programme (2026)", u: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026228807201.pdf" },
    { t: "FPA India: Recommendations on cervical cancer prevention", u: "https://fpaindia.org/pdf/MAP_Recommendations- Cervical_Cancer_Prevention.pdf" },
    { t: "IARC: Cancer factsheet, India", u: "https://gco.iarc.fr/media/elimination_tool/factsheets/356-IND-india.pdf" },
  ],
  cta: { h: "Book your", accent: "yearly check.", p: "Five minutes for a smear, and time to ask everything else.", topic: "a women's health check-up" },
};
