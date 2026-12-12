import type { Guide } from "./types";

const R = "11 December 2026";

export const painless: Guide = {
  slug: "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/",
  name: "Labour pain relief",
  group: "Pregnancy",
  icon: "cradle",
  metaTitle: "Labour pain relief in Dwarka",
  description: "Labour pain relief in Dwarka: how an epidural works, when it is given, other options, recovery and honest risks with Dr. Dharna Gupta.",
  reviewed: R,
  hero: { eyebrow: "Birth · a patient guide", h1: "Labour pain relief,", accent: "your choice.", lede: "What an epidural is, how it feels, when you can have one, and the honest risks, so you can decide calmly long before the day.", visual: "art", photo: { src: "/images/dr-portrait-desk.jpg", alt: "Dr. Dharna Gupta at her clinic desk" } },
  facts: [
    { k: "Takes effect in", v: "20 to 30 min", s: "after it is set up" },
    { k: "Given by", v: "Anaesthetist", s: "with the obstetric team" },
    { k: "You stay", v: "Awake", s: "and able to push with guidance" },
    { k: "Discuss it", v: "By 36 weeks", s: "as part of your birth plan" },
  ],
  intro: {
    title: "What is", accent: "labour pain relief?",
    paras: [
      "Labour pain relief most often means a normal vaginal birth with an epidural. People sometimes call this a \"painless delivery\", but an epidural eases pain rather than removing every sensation. An epidural is a very thin, soft tube placed in the lower back, near the nerves that carry pain from the womb. A low dose of local anaesthetic, often with a small amount of pain medicine, runs through it during labour.",
      "Most women still feel pressure and know when contractions come, but the sharp pain is greatly reduced. You stay awake, can talk and rest, and are guided when it is time to push. If a caesarean becomes necessary, the same epidural can often be topped up so you can stay awake for the birth.",
      "An epidural is a choice, not a requirement. Some women prefer to manage without one, or to try other methods first. Dr. Dharna Gupta discusses the options in the third trimester, and the anaesthesia team at Venkateshwar Hospital, Dwarka, is available round the clock.",
    ],
  },
  types: {
    title: "Pain relief", accent: "options.",
    items: [
      { h: "Breathing, movement and support", accent: "Without medicines", p: "Upright positions, walking, a birth ball, massage, warm packs and a calm companion all help, especially early in labour.", note: "Can be combined with anything else." },
      { h: "Pain relief injections", accent: "Medicines", p: "An injection of a strong painkiller can take the edge off for a few hours. It can make you or the baby drowsy.", note: "Not usually given close to birth." },
      { h: "Epidural", accent: "Most effective", p: "Gives the strongest pain relief in labour for most women, and can be topped up for longer labours or a caesarean.", note: "Placed by an anaesthetist." },
    ],
  },
  explorer: {
    eyebrow: "The facts", title: "Common questions,", accent: "clear answers.", visual: "art", labels: ["The short answer", "The detail", "What it means for you"],
    items: [
      { key: "when", name: "When can I have it?", art: "calendar", what: "Usually once labour is established and you ask for it.", how: "There is no fixed number of centimetres. The team checks you and the baby, and an anaesthetist must be available. Very close to birth, there may not be time.", after: "Tell the team early if you think you will want one." },
      { key: "feel", name: "How does it feel?", art: "cradle", what: "A small sting from local anaesthetic, then pressure as the tube is placed.", how: "You sit or lie curled while the anaesthetist works, which takes about 20 minutes. Pain relief builds over the next 20 to 30 minutes.", after: "Keep still during placement. The midwife will help you find a comfortable position." },
      { key: "push", name: "Can I still push?", art: "mother", what: "Yes. Modern low dose epidurals usually let you move your legs and feel pressure.", how: "When the cervix is fully open, you are coached to push with contractions, sometimes after waiting for the baby to come lower.", after: "A normal birth with an epidural is very common." },
      { key: "caesar", name: "Does it raise caesarean risk?", art: "heartbeat", what: "No. Current evidence from the Royal College of Anaesthetists shows epidurals do not make a caesarean more likely.", how: "They also do not make forceps or ventouse more likely, according to the same evidence, and they do not cause long term backache.", after: "Your choice of pain relief need not be shaped by these fears." },
      { key: "baby", name: "Is it safe for the baby?", art: "cradle", what: "Very little medicine reaches the baby with an epidural.", how: "The baby's heart rate is monitored, and your blood pressure is checked often, because a drop can affect the baby and is quickly treated.", after: "Breastfeeding is not affected by an epidural." },
      { key: "who", name: "Who should not have one?", art: "shield", what: "A small number of women, for example with a bleeding problem, very low platelets, an infection in the back, or some spine conditions.", how: "These are checked during pregnancy so there are no surprises in labour.", after: "Mention any back surgery or blood thinners at your antenatal visits." },
    ],
  },
  journey: {
    title: "On the day,", accent: "step by step.",
    steps: [
      { when: "36 weeks", h: "Plan ahead", p: "Talk about pain relief at your antenatal visit, ask questions, and note your preference in your birth plan." },
      { when: "Early labour", h: "Arrive and settle", p: "You are checked on arrival. Moving, warm water and breathing help in early labour." },
      { when: "When you ask", h: "Placing the epidural", p: "A drip is started, you sit or lie curled, and the anaesthetist places the thin tube in your lower back after numbing the skin." },
      { when: "30 min later", h: "Relief", p: "The pain eases. Blood pressure and the baby's heart rate are checked regularly, and a catheter may be used for the bladder." },
      { when: "Birth", h: "Pushing and after", p: "You are guided to push. After birth, the tube is removed in seconds, and feeling returns over a few hours." },
    ],
  },
  timeline: {
    title: "Labour,", accent: "hour by hour.", unit: "Hour", max: 12, start: 3,
    intro: "Drag through a typical first labour to see where an epidural fits. Every labour is different, and second labours are often quicker.",
    ticks: ["Start", "3h", "6h", "9h", "12h"],
    stages: [
      { at: 0, h: "Early labour", items: ["Irregular contractions, often at home", "Rest, eat lightly, stay upright", "Come in when contractions are regular and strong, or waters break"] },
      { at: 3, h: "Established labour", items: ["Regular, strong contractions", "You can ask for an epidural now", "The team checks you and the baby"] },
      { at: 5, h: "Epidural in place", items: ["Relief within about 30 minutes", "Rest, even sleep", "Regular checks of blood pressure and baby"] },
      { at: 8, h: "Fully open", items: ["Sometimes a pause to let the baby come lower", "Pressure builds", "Coached pushing begins"] },
      { at: 10, h: "Birth", items: ["Skin to skin with your baby", "Placenta delivered", "Stitches if needed, with the epidural still working"] },
      { at: 12, h: "After", items: ["Epidural tube removed", "Feeling returns over a few hours", "First feed and rest"] },
    ],
  },
  risks: {
    title: "The risks,", accent: "honestly.",
    leftTitle: "More common, and treatable", left: ["Low blood pressure, in 5 to 30 in 100, treated with fluids or medicine", "Itching, in about 30 in 100, which usually settles in a few hours", "About 1 in 10 need extra pain relief, and about 1 in 20 need the tube re-placed", "Heavy legs and needing a catheter for the bladder for a short time"],
    rightTitle: "Uncommon or rare", right: ["A severe headache, in about 0.5 to 1 in 100, which can be treated", "Temporary nerve damage, such as a numb patch, about 8 in 20,000", "Permanent nerve damage, about 1 in 20,000", "Serious infection or bleeding near the spine, very rare"],
    stat: { big: "About 1 in 100.", text: "Each dot is one woman with a labour epidural; the rose dot shows roughly how many get a severe headache afterwards (0.5 to 1 in 100, Royal College of Anaesthetists).", dots: 100 },
    context: "The anaesthetist will go through these with you before placing the epidural.",
  },
  warning: { intro: "After a birth with an epidural, tell the team straight away if you have:", items: ["A severe headache that is worse when sitting or standing", "Numbness or weakness in the legs that lasts more than a few hours", "Fever or redness at the epidural site", "Back pain that is getting worse"] },
  faqs: [
    { q: "Will an epidural make labour longer?", a: "It may lengthen the pushing stage a little, but evidence shows it does not raise the chance of a caesarean or an assisted birth." },
    { q: "Does it hurt to have an epidural put in?", a: "The skin is numbed first, so most women feel a sting and then pressure. It is usually much less painful than the contractions." },
    { q: "Can I walk with an epidural?", a: "Low dose epidurals often let you move your legs, but for safety you will usually stay in or beside the bed with support." },
    { q: "Will it give me back pain later?", a: "No. Back pain after pregnancy is common, but research shows it is not caused by the epidural. You may be sore where the tube went in for a day or two." },
    { q: "Can I decide on the day?", a: "Yes. You can change your mind at any time. It helps to have discussed it beforehand so you know what to expect." },
    { q: "Is an epidural available at night?", a: "Venkateshwar Hospital has anaesthesia cover round the clock. Very occasionally, there may be a wait if the anaesthetist is with an emergency." },
  ],
  sources: [
    { t: "Royal College of Anaesthetists: Epidurals in labour (2025)", u: "https://www.rcoa.ac.uk/sites/default/files/documents/2025-09/Epidural-infographics2025.pdf" },
    { t: "Royal Berkshire NHS: Epidural for pain relief in labour", u: "https://www.royalberkshire.nhs.uk/media/bhieis55/epidural-for-pain-relief-inc-pieb-pumps.pdf" },
    { t: "Royal Hospital for Women: Epidural pain relief", u: "https://www.seslhd.health.nsw.gov.au/sites/default/files/groups/Royal_Hospital_for_Women/External%20Factsheets/Epidural%20Pain%20Relief%20(Maternity)%20May%202024.pdf" },
  ],
  cta: { h: "Plan your birth,", accent: "your way.", p: "Talk through pain relief and your birth preferences at your next visit.", topic: "labour pain relief" },
  legal: "Sex determination of the foetus is prohibited by law under the PC&PNDT Act, 1994. It is not done at this clinic.",
};

export const postnatal: Guide = {
  slug: "/services/postnatal-care/",
  name: "After the birth",
  group: "Pregnancy",
  icon: "mother",
  metaTitle: "Postnatal care in Dwarka",
  description: "Postnatal care in Dwarka after vaginal or caesarean birth: healing, feeding, mood, warning signs, contraception and follow-up.",
  reviewed: R,
  hero: { eyebrow: "After birth · a patient guide", h1: "The first weeks,", accent: "for you too.", lede: "Your baby gets plenty of attention. This guide is about you: how your body heals, what is normal, how you might feel, and when to call.", visual: "art", photo: { src: "/images/clinic-reception-desk.jpg", alt: "Reception at Women Care Clinic" } },
  facts: [
    { k: "Bleeding", v: "Up to 6 weeks", s: "getting lighter over time" },
    { k: "Postnatal check", v: "6 to 8 weeks", s: "for you, not only the baby" },
    { k: "Baby blues", v: "First 2 weeks", s: "common and usually pass" },
    { k: "Contraception", v: "From 3 weeks", s: "fertility can return early" },
  ],
  intro: {
    title: "What is", accent: "postnatal care?",
    paras: [
      "Postnatal care is the care you receive in the weeks after your baby is born. It looks after your healing, your feeding, your mood and your future health. In many families, attention moves almost entirely to the baby, and mothers can feel they should cope quietly. You do not have to.",
      "Your body has done something enormous. The womb shrinks back over about six weeks, bleeding gradually lightens, stitches or a caesarean wound heal, and hormones settle. Tiredness, sore breasts, emotional ups and downs and leaking urine are all common, and most of them improve with time and simple help.",
      "Dr. Dharna Gupta sees mothers for a postnatal check at around six weeks, and sooner whenever there is a concern. This visit covers healing, mood, feeding, contraception, and follow-up of anything from pregnancy, such as high blood pressure or gestational diabetes.",
    ],
  },
  explorer: {
    eyebrow: "Your recovery", title: "What is normal,", accent: "and what helps.", visual: "art", labels: ["What is normal", "What helps", "When to call"],
    items: [
      { key: "bleeding", name: "Bleeding", art: "cycle", what: "Bleeding, called lochia, is heavy and red at first, then becomes pink, brown and finally creamy over up to six weeks.", how: "Use pads, not tampons or cups. Rest more if bleeding increases with activity.", after: "Soaking a pad every hour, large clots, or a bad smell needs a call the same day." },
      { key: "stitches", name: "Stitches", art: "leaf", what: "A tear or cut stitched after birth can sting for a week or two, especially when passing urine or sitting.", how: "Keep the area clean and dry, pour warm water while passing urine, take regular pain relief, and avoid constipation.", after: "Increasing pain, swelling, pus or a smell can mean infection." },
      { key: "caesarean", name: "After a caesarean", art: "scope", what: "The wound heals over about six weeks. You will be sore for the first week or two.", how: "Walk a little each day, support your tummy when you cough, and avoid heavy lifting. Wear loose clothes.", after: "Redness, leaking fluid, fever or a painful swollen calf need prompt attention." },
      { key: "feeding", name: "Feeding", art: "mother", what: "Breasts feel full around day three. Sore nipples in the first days are common while you and your baby learn.", how: "Help with latch and position makes a big difference. Feed often, rest and drink to thirst.", after: "A hot, red, painful area of the breast with fever may be mastitis." },
      { key: "mood", name: "Mood", art: "moon", what: "Feeling tearful and anxious for a few days, the baby blues, is very common and passes within about two weeks.", how: "Sleep when you can, accept help, and talk to someone you trust.", after: "Low mood that lasts longer than two weeks, or thoughts of harming yourself or the baby, need help straight away." },
      { key: "pelvic", name: "Pelvic floor", art: "shield", what: "Leaking a little urine when you cough or laugh is common after birth.", how: "Pelvic floor exercises, started gently in the first days and done daily, help most women recover.", after: "Leaking that is not improving by your six week check is worth discussing." },
    ],
  },
  journey: {
    title: "The weeks after,", accent: "step by step.",
    steps: [
      { when: "In hospital", h: "First checks", p: "Bleeding, blood pressure, wound or stitches, passing urine and first feeds are checked before you go home." },
      { when: "Days 3 to 5", h: "Milk comes in", p: "Breasts become full and you may feel emotional. Both are normal. Call if you need help with feeding." },
      { when: "Week 1 to 2", h: "Stitches and wound", p: "Stitches or a caesarean wound are reviewed if needed. Most women feel steadier by the end of week two." },
      { when: "Week 3 to 5", h: "Building up", p: "Short walks, gentle exercise and pelvic floor work. Think about contraception if you have not already." },
      { when: "6 to 8 weeks", h: "Your postnatal check", p: "A full check of healing, mood, bleeding, blood pressure and sugar if needed, and a plan for contraception and future pregnancies." },
    ],
  },
  timeline: {
    title: "Healing,", accent: "week by week.", unit: "Week", max: 8, start: 1,
    intro: "Drag through the first eight weeks to see what is typical. Recovery after a caesarean or a difficult birth often takes longer, and that is fine.",
    ticks: ["Birth", "Week 2", "Week 4", "Week 6", "Week 8"],
    stages: [
      { at: 0, h: "First days", items: ["Heavier red bleeding", "Afterpains while feeding", "Rest and skin to skin"] },
      { at: 1, h: "Week 1", items: ["Milk comes in around day 3", "Baby blues are common", "Gentle walks around the home"] },
      { at: 2, h: "Weeks 2 to 3", items: ["Bleeding lighter, pink or brown", "Stitches feel more comfortable", "Start contraception from 3 weeks if not breastfeeding fully"] },
      { at: 4, h: "Weeks 4 to 5", items: ["More energy on most days", "Longer walks", "Pelvic floor exercises every day"] },
      { at: 6, h: "Week 6", items: ["Bleeding usually stopped", "Postnatal check", "Sex when you both feel ready"] },
      { at: 8, h: "Week 8", items: ["Gradual return to exercise", "Driving after a caesarean when comfortable", "Ongoing support if you need it"] },
    ],
  },
  risks: {
    title: "What to", accent: "look out for.",
    leftTitle: "Common and usually settle", left: ["Afterpains, especially while feeding", "Constipation and haemorrhoids", "Sore nipples in the first week", "Feeling tired, tearful and overwhelmed at times"],
    rightTitle: "Less common, but important", right: ["Heavy bleeding after the first days", "Infection of the womb, wound or breast", "A blood clot in the leg or lung", "Postnatal depression or anxiety, which affects many women and is treatable"],
    context: "None of these are a sign that you are not coping. Asking early leads to quicker treatment.",
  },
  warning: { intro: "After giving birth, get help straight away if you have:", items: ["Sudden heavy bleeding or large clots", "Fever, shivering or a smelly discharge", "A severe headache, vision changes or high blood pressure readings", "A painful, swollen calf, or breathlessness or chest pain", "Thoughts of harming yourself or your baby"] },
  faqs: [
    { q: "How long will I bleed after birth?", a: "Usually up to six weeks, getting lighter and paler over time. It may increase for a while with activity. Call if it becomes heavy again or smells unpleasant." },
    { q: "When can I have sex again?", a: "When you feel ready and bleeding has settled. Many couples wait until after the six week check. Use contraception, because pregnancy is possible before your periods return." },
    { q: "Does breastfeeding prevent pregnancy?", a: "Only under strict conditions: fully breastfeeding day and night, no periods, and a baby under six months. Otherwise, use contraception." },
    { q: "When can I exercise after a caesarean?", a: "Gentle walking straight away, pelvic floor exercises within days, and a gradual return to other exercise after about six to eight weeks, depending on how you feel." },
    { q: "Is it normal to feel low after birth?", a: "The baby blues are very common in the first two weeks. If low mood, worry or lack of interest last longer, please talk to us. Postnatal depression is common and treatable." },
    { q: "What happens at the six week check?", a: "A conversation about how you feel, a check of blood pressure, healing and bleeding, tests if needed, and a plan for contraception." },
  ],
  sources: [
    { t: "NHS: Your 6 week postnatal check", u: "https://www.nhs.uk/baby/support-and-services/your-6-week-postnatal-check/" },
    { t: "NHS: The first days after birth", u: "https://www.nhs.uk/pregnancy/labour-and-birth/after-the-birth/early-days/" },
    { t: "NICE QS37: Postnatal care, GP postnatal check", u: "https://nice.org.uk/guidance/qs37/chapter/Quality-statement-6-GP-postnatal-check-for-women" },
  ],
  cta: { h: "Look after", accent: "yourself too.", p: "Book your six week check, or come sooner if anything worries you.", topic: "postnatal care" },
  legal: "Sex determination of the foetus is prohibited by law under the PC&PNDT Act, 1994. It is not done at this clinic.",
};

export const loss: Guide = {
  slug: "/services/care-of-pregnancy-loss/",
  name: "Care after a loss",
  group: "Pregnancy",
  icon: "leaf",
  metaTitle: "Care after pregnancy loss in Dwarka",
  description: "Care after miscarriage or pregnancy loss in Dwarka: treatment choices, recovery, tests after repeated losses and next-pregnancy support.",
  reviewed: R,
  hero: { eyebrow: "Pregnancy loss · a patient guide", h1: "Gentle care,", accent: "at your pace.", lede: "Losing a pregnancy is common, and it is never something you caused. This guide explains what happens next, the choices you have, and the support available.", visual: "art" },
  facts: [
    { k: "How common", v: "About 1 in 8", s: "known pregnancies end in miscarriage" },
    { k: "Most happen", v: "Before 12 weeks", s: "the first trimester" },
    { k: "Choices", v: "Three", s: "wait, medicines or a procedure" },
    { k: "Tests after", v: "3 losses", s: "or sooner in some cases" },
  ],
  intro: {
    title: "Understanding", accent: "pregnancy loss.",
    paras: [
      "A miscarriage is the loss of a pregnancy before 24 weeks, and most happen in the first 12 weeks. About one in eight known pregnancies end this way. Most early miscarriages happen because the pregnancy did not develop as it should, often because of a chance chromosome problem. They are not caused by work, exercise, sex, travel or something you ate.",
      "Other kinds of loss include an ectopic pregnancy, which grows outside the womb, and a molar pregnancy, where the placenta develops abnormally. Each needs specific care, and Dr. Dharna Gupta will explain what has happened in your case clearly and kindly.",
      "Physical care is only part of it. Grief, guilt, anger and anxiety are all common, for partners too. You can ask questions at any visit, take time before deciding, and come back when you are ready to talk about trying again.",
    ],
  },
  types: {
    title: "Your", accent: "choices.",
    items: [
      { h: "Waiting for nature", accent: "Expectant", p: "Letting the pregnancy pass on its own, usually within one to two weeks, at home with pain relief and clear advice on when to call.", note: "Avoids medicines and procedures." },
      { h: "Tablets", accent: "Medical", p: "Medicines to help the womb empty, taken by mouth or vaginally. Bleeding and cramping usually start within hours.", note: "Can be done at home in many cases." },
      { h: "A short procedure", accent: "Surgical", p: "Gentle suction to empty the womb, under sedation or anaesthesia, usually as a day case. Also called MVA or evacuation.", note: "Quick, with a planned time." },
    ],
  },
  explorer: {
    eyebrow: "Situations", title: "Different losses,", accent: "different care.", visual: "art", labels: ["What it is", "How it is managed", "Afterwards"],
    items: [
      { key: "early", name: "Early miscarriage", art: "leaf", what: "Loss of a pregnancy before 12 weeks, often found on a scan or after bleeding and cramps.", how: "You choose between waiting, tablets or a short procedure, depending on your preference, your health and the scan.", after: "A pregnancy test about three weeks later confirms everything has passed." },
      { key: "missed", name: "Missed miscarriage", art: "bump", what: "A scan shows the pregnancy has stopped developing, often without any bleeding or pain.", how: "The same three choices are offered. This news can be a great shock, so there is no rush to decide.", after: "Take time to rest and grieve before returning to work." },
      { key: "ectopic", name: "Ectopic pregnancy", art: "heartbeat", what: "A pregnancy growing outside the womb, usually in a tube. It cannot continue and can cause internal bleeding.", how: "Depending on the scan and blood tests, by close monitoring, an injection of methotrexate, or keyhole surgery.", after: "An early scan is advised in future pregnancies." },
      { key: "recurrent", name: "Repeated losses", art: "steth", what: "Three or more miscarriages in a row, which affects about 1 in 100 couples.", how: "Tests for both partners, such as blood tests for clotting conditions and thyroid, a scan of the womb, and sometimes chromosome tests.", after: "Many couples go on to a healthy pregnancy, often with early support." },
      { key: "later", name: "Later loss", art: "moon", what: "Loss after 12 weeks, which is less common and often needs a hospital stay.", how: "Care is planned at Venkateshwar Hospital with time, privacy and support, and tests to look for a cause.", after: "A follow-up visit to go through results and the next pregnancy." },
    ],
  },
  journey: {
    title: "What happens", accent: "next.",
    steps: [
      { when: "The scan", h: "Understanding what happened", p: "The scan findings are explained gently, with time for your questions. A second scan is arranged if anything is uncertain." },
      { when: "Deciding", h: "Choosing your care", p: "The options are explained, including what each feels like. You can go home and decide." },
      { when: "Treatment", h: "Care that suits you", p: "Waiting, tablets or a procedure, with pain relief and a number to call at any time." },
      { when: "3 weeks", h: "Checking it is complete", p: "A pregnancy test or scan confirms the womb is empty. Rh negative women are given anti-D when advised." },
      { when: "Later", h: "Looking ahead", p: "When you are ready, a visit to talk about causes, tests if needed, and planning the next pregnancy." },
    ],
  },
  timeline: {
    title: "Recovering,", accent: "week by week.", unit: "Week", max: 6, start: 0,
    intro: "Drag through the weeks after an early miscarriage to see what is typical. Emotional recovery often takes longer than physical recovery, and that is normal.",
    ticks: ["Now", "Week 2", "Week 4", "Week 6"],
    stages: [
      { at: 0, h: "First days", items: ["Bleeding and cramps, like a heavy period", "Pain relief and rest", "Pads, not tampons"] },
      { at: 1, h: "Week 1 to 2", items: ["Bleeding settles", "Return to work when you feel ready", "Talk to someone you trust"] },
      { at: 3, h: "Week 3", items: ["Pregnancy test to confirm it is complete", "Sex when bleeding has stopped and you feel ready", "Keep taking folic acid if you may try again"] },
      { at: 4, h: "Weeks 4 to 6", items: ["First period usually returns", "Feelings may come in waves", "Ask for a follow-up if you want to talk"] },
      { at: 6, h: "When ready", items: ["Try again when you both feel ready", "There is usually no medical need to wait", "Book an early scan in the next pregnancy"] },
    ],
  },
  risks: {
    title: "What to", accent: "know.",
    leftTitle: "Common", left: ["Bleeding and cramping for one to two weeks", "Tiredness and low mood", "Tender breasts for a few days", "Uncertainty about when to try again"],
    rightTitle: "Uncommon, but important", right: ["Heavy bleeding needing urgent care", "Infection, with fever or a smelly discharge", "Some tissue remaining, which may need tablets or a procedure", "With a procedure, rarely, damage to the womb"],
    context: "Having one miscarriage does not mean the next pregnancy is likely to end the same way. Most women go on to have a healthy pregnancy.",
  },
  warning: { intro: "After a miscarriage, seek help straight away if you have:", items: ["Soaking two pads an hour for two hours", "Severe pain not eased by painkillers", "Fever, shivering or a smelly discharge", "Feeling faint or dizzy", "One sided pain or shoulder tip pain, which can mean an ectopic pregnancy"] },
  faqs: [
    { q: "Did I cause the miscarriage?", a: "Almost certainly not. Most early miscarriages are caused by chance problems in the pregnancy's development. Work, exercise, sex and normal activity do not cause miscarriage." },
    { q: "How soon can we try again?", a: "When you both feel ready emotionally. There is usually no medical reason to wait after an early miscarriage once bleeding has settled, though some couples prefer to wait for one period." },
    { q: "Will it happen again?", a: "Most women who have one miscarriage go on to have a healthy pregnancy. The chance rises after several losses, which is why tests are offered after three, or sooner in some situations." },
    { q: "Which treatment is best?", a: "No single choice is right for everyone. Waiting avoids medicines, tablets avoid a procedure, and a procedure is quick and planned. Dr. Gupta will help you choose." },
    { q: "Do I need tests after one miscarriage?", a: "Usually not. Tests are offered after repeated losses, a later loss, or if there is another reason, such as a known medical condition." },
    { q: "Where can I find support?", a: "You are welcome to talk at any visit. Partners grieve too. Speaking to family, friends or a counsellor can help, and we can suggest support if you need it." },
  ],
  sources: [
    { t: "NHS: Miscarriage", u: "https://www.nhs.uk/conditions/miscarriage/" },
    { t: "NHS: After a miscarriage", u: "https://www.nhs.uk/conditions/miscarriage/afterwards/" },
    { t: "Miscarriage Association: Recurrent miscarriage", u: "https://www.miscarriageassociation.org.uk/wp-content/uploads/2016/10/Recurrent-miscarriage-NEW-2020.pdf" },
  ],
  cta: { h: "We are here", accent: "when you are ready.", p: "For care now, or a conversation later about what happened and what comes next.", topic: "care after a pregnancy loss" },
  legal: "Sex determination of the foetus is prohibited by law under the PC&PNDT Act, 1994. It is not done at this clinic.",
};

export const pcos: Guide = {
  slug: "/services/pcos-management/",
  name: "PCOS and periods",
  group: "Gynaecology",
  icon: "cycle",
  metaTitle: "PCOS treatment in Dwarka",
  description: "PCOS care in Dwarka for irregular periods, acne, weight, hair growth and fertility, with long-term health checks and treatment options.",
  reviewed: R,
  hero: { eyebrow: "Periods and hormones · a patient guide", h1: "PCOS,", accent: "looked at as a whole.", lede: "Irregular periods, acne, hair growth, weight and fertility are connected in PCOS. Here is how it is diagnosed and how each part is managed.", visual: "art", photo: { src: "/images/teaching-laptop.jpg", alt: "Dr. Dharna Gupta preparing a teaching session" } },
  facts: [
    { k: "Diagnosis", v: "2 of 3", s: "signs, after other causes are ruled out" },
    { k: "First step", v: "Lifestyle", s: "even 5% weight loss can help" },
    { k: "Periods", v: "At least", s: "every 3 to 4 months, to protect the lining" },
    { k: "Long term", v: "Yearly checks", s: "of sugar, blood pressure and lipids" },
  ],
  intro: {
    title: "What is", accent: "PCOS?",
    paras: [
      "Polycystic ovary syndrome, or PCOS, is a common hormone condition. The ovaries do not release an egg every month, so periods become irregular or stop for months. The body may also make more male type hormones than usual, which can cause acne, extra hair on the face or body, and thinning hair on the scalp.",
      "Despite the name, PCOS is not about cysts. The small follicles seen on a scan are eggs that did not finish growing. Many women with these follicles on a scan do not have PCOS, and some women with PCOS have normal looking ovaries.",
      "PCOS is linked to insulin resistance, which makes weight gain easier and raises the long term risk of diabetes. It is a lifelong condition, but its symptoms can be managed well. Dr. Dharna Gupta looks at your periods, skin, weight, mood and plans for pregnancy together, so treatment fits your life now.",
    ],
  },
  types: {
    title: "How PCOS is", accent: "diagnosed.",
    items: [
      { h: "Irregular or absent periods", accent: "Sign 1", p: "Cycles longer than about 35 days, fewer than eight periods a year, or no periods, because ovulation is irregular.", note: "From your history." },
      { h: "Higher male type hormones", accent: "Sign 2", p: "Acne, extra hair growth or scalp hair thinning, or raised levels on a blood test.", note: "From examination and blood tests." },
      { h: "Many small follicles", accent: "Sign 3", p: "Many small follicles or larger ovaries on an ultrasound scan. Not used in teenagers, in whom it is often normal.", note: "From a pelvic scan." },
    ],
  },
  explorer: {
    eyebrow: "Treatment", title: "Managing each", accent: "part of PCOS.", visual: "art", labels: ["Why it happens", "What helps", "What to expect"],
    items: [
      { key: "periods", name: "Irregular periods", art: "cycle", what: "Without regular ovulation, the womb lining builds up without shedding regularly.", how: "The pill or progesterone courses bring regular bleeds. A hormonal IUD is another option that protects the lining.", after: "Aim for a bleed at least every three to four months to protect the womb lining." },
      { key: "skin", name: "Acne and hair", art: "moon", what: "Higher male type hormones act on the skin and hair follicles.", how: "The pill often helps over several months. Other medicines and skin treatments may be added, with a dermatologist if needed.", after: "Changes are gradual, usually seen over six months." },
      { key: "weight", name: "Weight and insulin", art: "leaf", what: "Insulin resistance makes weight gain easier and weight loss harder.", how: "Regular activity, balanced meals and realistic targets. Losing even 5% of body weight can improve periods and ovulation. Metformin helps some women.", after: "Small, steady changes are more lasting than strict diets." },
      { key: "fertility", name: "Fertility", art: "seed", what: "Irregular ovulation makes it harder to time pregnancy.", how: "Lifestyle changes first, then letrozole tablets to help ovulation, monitored by scans. More treatment is considered only if needed.", after: "Many women with PCOS conceive with simple treatment." },
      { key: "mood", name: "Mood and sleep", art: "moon", what: "Anxiety, low mood and sleep apnoea are more common with PCOS.", how: "Asking about mood and sleep at every visit, and support or referral when needed.", after: "Feeling better emotionally often makes other changes easier." },
    ],
  },
  journey: {
    title: "Your PCOS visit,", accent: "step by step.",
    steps: [
      { when: "First visit", h: "Your whole story", p: "Periods, skin, hair, weight, mood and plans for pregnancy are discussed together, followed by a gentle examination." },
      { when: "Days 2 to 5", h: "Blood tests", p: "Hormones, thyroid, prolactin, and sugar and cholesterol, to confirm PCOS and rule out other causes." },
      { when: "Same week", h: "Scan", p: "A pelvic scan to look at the ovaries and the womb lining, if suitable for your age." },
      { when: "Follow-up", h: "A plan for now", p: "Treatment is chosen for what matters most to you today, such as regular periods, clearer skin or pregnancy." },
      { when: "Yearly", h: "Long term health", p: "Checks of weight, blood pressure, sugar and cholesterol, and a review of your treatment." },
    ],
  },
  timeline: {
    title: "Treatment,", accent: "month by month.", unit: "Month", max: 12, start: 1,
    intro: "Drag through the first year to see when changes usually show. Everyone responds differently, and plans are adjusted at each review.",
    ticks: ["Start", "Month 3", "Month 6", "Month 9", "Month 12"],
    stages: [
      { at: 0, h: "Getting started", items: ["Tests and diagnosis", "A treatment plan you agree with", "Small lifestyle goals"] },
      { at: 1, h: "Months 1 to 2", items: ["Periods become more regular on treatment", "Building a routine of activity", "Side effects reviewed"] },
      { at: 3, h: "Month 3", items: ["First review", "Weight and energy often improving", "Ovulation tablets started if trying"] },
      { at: 6, h: "Month 6", items: ["Acne and hair growth begin to improve", "Treatment adjusted if needed", "Mood and sleep checked"] },
      { at: 9, h: "Months 7 to 9", items: ["Steady progress", "Further fertility steps if not pregnant yet", "Keep active"] },
      { at: 12, h: "One year", items: ["Yearly sugar, blood pressure and lipid checks", "Plan for the year ahead", "Questions any time on WhatsApp"] },
    ],
  },
  risks: {
    title: "Long term", accent: "health.",
    leftTitle: "What treatment helps with", left: ["Irregular and heavy periods", "Acne and unwanted hair", "Difficulty getting pregnant", "Tiredness and low mood"],
    rightTitle: "What regular checks watch for", right: ["Type 2 diabetes, two to three times more common with PCOS", "High blood pressure and raised cholesterol", "Thickening of the womb lining when periods are very infrequent", "Sleep apnoea, depression and anxiety"],
    context: "These risks are why PCOS care continues beyond getting periods regular. Most can be lowered with simple, regular checks and healthy habits.",
  },
  warning: { intro: "With PCOS, book a visit soon if you have:", items: ["No period for more than three months", "Very heavy or prolonged bleeding", "Extreme thirst, passing a lot of urine, or weight loss without trying", "Low mood that does not lift"] },
  faqs: [
    { q: "Does PCOS go away?", a: "PCOS is a lifelong condition, but its symptoms can be managed very well, and many women find it becomes easier with time and healthy habits." },
    { q: "Can I get pregnant with PCOS?", a: "Yes. Many women with PCOS conceive naturally or with simple treatment such as letrozole tablets, monitored by scans." },
    { q: "Do I have to take the pill?", a: "No. It is one option for regular periods and skin. Others include progesterone courses or a hormonal IUD. The choice depends on your symptoms and plans." },
    { q: "Will losing weight help?", a: "For women who are overweight, losing even 5% of body weight can make periods more regular and improve ovulation. Women with PCOS at a healthy weight also benefit from activity and good food." },
    { q: "My scan showed polycystic ovaries. Do I have PCOS?", a: "Not necessarily. Many women have that appearance on a scan without PCOS. Diagnosis needs at least two of the three signs and other causes to be ruled out." },
    { q: "Is PCOS common in teenagers?", a: "Irregular periods are common in the first years after periods start. PCOS is diagnosed carefully in teenagers, and a scan is not used to diagnose it at that age." },
  ],
  sources: [
    { t: "AAFP: Polycystic ovary syndrome, common questions and answers (2023)", u: "https://www.aafp.org/pubs/afp/issues/2023/0300/polycystic-ovary-syndrome.html" },
    { t: "MSD Manual: Polycystic ovary syndrome", u: "https://www.msdmanuals.com/en-au/professional/gynecology-and-obstetrics/menstrual-abnormalities/polycystic-ovary-syndrome-pcos" },
    { t: "Patient.info: Polycystic ovary syndrome", u: "https://patient.info/doctor/polycystic-ovary-syndrome-pro" },
  ],
  cta: { h: "Make sense", accent: "of PCOS.", p: "Bring your reports and a note of your period dates. We will look at the whole picture together.", topic: "PCOS" },
};
