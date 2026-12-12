export type LegalSection = { id: string; h: string; p?: string[]; list?: string[] };
export type LegalDoc = { slug: string; title: string; short: string; icon: "shield" | "notes" | "steth" | "check" | "hands" | "calendar" | "sparkle"; intro: string; metaDescription: string; sections: LegalSection[] };

const privacyMail = "drdharna.gupta@gmail.com";

export const legalDocs: LegalDoc[] = [
  {
    slug: "/privacy-policy/", title: "Privacy Policy", short: "What we collect, why, and your rights", icon: "shield",
    intro: "This notice explains, in plain words, what personal data Women Care Clinic and Dr. Dharna Gupta collect through this website and when you book, why we need it, how long we keep it and how you can see, correct or delete it. It follows the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025.",
    metaDescription: "How Women Care Clinic collects, uses, stores and protects personal and medical data, and how to use your DPDP privacy rights.",
    sections: [
      { id: "who", h: "Who is responsible for your data", p: ["Dr. Dharna Gupta and Women Care Clinic, F-10, First Floor, Manish Global Mall, Sector 22, Dwarka, New Delhi 110077, decide why and how your data is used. In law, we are the Data Fiduciary.", `For anything about your data, write to ${privacyMail} with the subject \"Privacy\", or message us on WhatsApp. We reply within 7 working days.`] },
      { id: "what", h: "What we collect", list: ["When you book on WhatsApp: your name, phone number, the reason for your visit in your own words, and a preferred day.", "When you visit: the details a doctor needs to care for you, such as your medical history, examination findings, test reports and prescriptions.", "When you browse: this website does not currently use analytics or advertising cookies. If analytics are added later, they will be used only after consent, and we will not collect your name, phone or health details through them.", "This website has no forms that store your data. Booking happens in WhatsApp, so the website itself keeps nothing you type."] },
      { id: "why", h: "Why we use it", list: ["To arrange and confirm your appointment and send reminders.", "To examine, diagnose and treat you, and to keep a medical record as the law requires.", "To reply to questions you send us.", "To understand, in total and without names, which pages help patients, so we can improve them, if analytics are enabled later and only with your consent.", "We never sell your data, and we never use it for advertising."] },
      { id: "consent", h: "Your consent and how to withdraw it", p: ["We ask for consent for each separate purpose, and the box is never ticked for you. You can withdraw consent at any time, as easily as you gave it: send \"Withdraw consent\" on WhatsApp or by email. Withdrawing does not affect care already given, and we may still keep records that the law tells us to keep.", "You can give or withdraw consent directly with us. You do not need to use a Consent Manager."] },
      { id: "children", h: "Children and teenagers", p: ["If a patient is under 18, a parent or guardian books and gives consent on their behalf. We ask for the guardian's name and relationship before the first visit. For adolescent visits, we explain to the young person, in words they understand, what we record and why."] },
      { id: "third", h: "Services we use on this website", list: ["WhatsApp (Meta): booking messages travel through WhatsApp, under its own privacy policy.", "Google Maps: the map loads only when you tap it. Until then no data goes to Google.", "YouTube: videos load in privacy-enhanced mode and only when you press play.", "Google Analytics 4: not currently enabled. If it is added later, it will load only after consent, with IP anonymised and no advertising features."] },
      { id: "cookies", h: "Cookies", p: ["This website does not currently use analytics or advertising cookies, so there is no cookie preference to manage. The first-visit checklist saves your ticks only in your own browser. If analytics are added later, we will ask for consent first and update this section before they are switched on."] },
      { id: "keep", h: "How long we keep it", list: ["Medical records: at least 3 years from the last visit, or longer where another law or a court case requires it.", "WhatsApp booking chats with no visit: deleted within 6 months.", "Analytics data: none is collected at present. If analytics are enabled later, the retention period will be stated here before launch."] },
      { id: "safe", h: "How we keep it safe", p: ["Records are kept on access-controlled systems. Only the doctor and staff who need a record for your care can see it. Staff are trained on confidentiality."] },
      { id: "breach", h: "If something goes wrong", p: ["If there is a personal data breach, we will tell the people affected without delay and inform the Data Protection Board of India within 72 hours, as the DPDP Rules require, with what happened and what we are doing about it."] },
      { id: "rights", h: "Your rights", list: ["Access: ask for a summary of the data we hold about you.", "Correction and updating: ask us to fix anything wrong or out of date.", "Erasure: ask us to delete data we no longer need, apart from records the law requires us to keep.", "Grievance: raise a complaint with us and get an answer within 7 working days.", "Nominee: name a person who can use these rights for you if you cannot.", "Complaint to the Board: if you are not satisfied with our answer, you can complain to the Data Protection Board of India."] },
      { id: "changes", h: "Changes to this notice", p: ["When we change this notice, we update the date at the top. If a change affects how we use data you already gave us, we will ask for your consent again."] },
    ],
  },
  {
    slug: "/terms-of-use/", title: "Terms of Use", short: "The rules for using this website", icon: "notes",
    intro: "By using this website you agree to these terms. They are written to be read, so please do.",
    metaDescription: "The rules for using this website, booking appointments, external links, acceptable use, responsibility and the courts of New Delhi.",
    sections: [
      { id: "purpose", h: "What this website is for", p: ["This website gives general information about women's health and about the care offered by Dr. Dharna Gupta at Women Care Clinic and Venkateshwar Hospital, Dwarka. It is not a medical consultation and does not create a doctor and patient relationship."] },
      { id: "booking", h: "Booking", p: ["Appointments are requested on WhatsApp or by phone and are confirmed only when the clinic replies. Times can change when the doctor is called to an emergency or a delivery. We will tell you as early as we can."] },
      { id: "emergency", h: "Not for emergencies", p: ["Do not use this website or WhatsApp for an emergency. If you have heavy bleeding, severe pain, fainting, or reduced baby movements, call 108 or 112, or go to the nearest hospital emergency department."] },
      { id: "content", h: "Content and copyright", p: ["The text, illustrations and photographs on this website belong to Dr. Dharna Gupta and Women Care Clinic, or are used with permission. You may share a link or print a page for personal use. Please do not copy content to another website or use it commercially without written permission."] },
      { id: "links", h: "Links to other websites", p: ["We link to trusted sources such as the World Health Organization, NICE and the Ministry of Health. We are not responsible for the content or privacy practices of those websites."] },
      { id: "use", h: "Acceptable use", list: ["Do not try to break, overload or gain unauthorised access to the website.", "Do not send messages that are abusive, misleading or that ask for anything unlawful, including sex determination of a baby.", "Do not pretend to be someone else when booking."] },
      { id: "liability", h: "Limits of responsibility", p: ["We work to keep information accurate and up to date, but medicine changes and every person is different. We are not responsible for decisions made only on the basis of this website without a consultation."] },
      { id: "law", h: "Law and courts", p: ["These terms are governed by the laws of India. Any dispute falls under the courts of New Delhi."] },
    ],
  },
  {
    slug: "/medical-disclaimer/", title: "Medical Disclaimer", short: "Information here is not a consultation", icon: "steth",
    intro: "Everything on this website is general health education. It cannot replace an examination and a conversation with a doctor who knows your history.",
    metaDescription: "Everything on this website is general health education. It cannot replace an examination and a conversation with a doctor who knows your history.",
    sections: [
      { id: "general", h: "General information only", p: ["Pages describe conditions, tests and treatments in general. Your own diagnosis and treatment depend on your history, examination and reports. Dr. Gupta decides the right tests and treatment for you after examining you."] },
      { id: "no-delay", h: "Do not delay care", p: ["Do not stop, start or change any medicine because of something you read here. If you are worried about a symptom, book a visit or speak to your doctor."] },
      { id: "emergency", h: "Emergencies", p: ["Heavy bleeding, severe abdominal pain, fainting, fits, a high fever in pregnancy, leaking fluid, or reduced baby movements need urgent care. Call 108 or 112, or go to the nearest emergency department."] },
      { id: "results", h: "No promises about results", p: ["Every body responds differently. This website does not promise or guarantee any result from any test, treatment or operation. Possible benefits and risks are discussed with you in person before you decide."] },
      { id: "pcpndt", h: "PC&PNDT Act", p: ["Sex determination and sex selection are not done at this centre. They are punishable under the PC&PNDT Act, 1994. No page, scan or answer on this website will discuss the sex of an unborn baby."] },
      { id: "art", h: "Fertility treatment", p: ["Fertility treatment follows the Assisted Reproductive Technology (Regulation) Act, 2021. We do not offer sex selection, and we do not publish success rates or offer packages. Surrogacy in India is altruistic only, for couples and women who meet the legal conditions."] },
    ],
  },
  {
    slug: "/editorial-policy/", title: "Editorial and Medical Review Policy", short: "How every page is written and checked", icon: "check",
    intro: "Health information should be accurate, current and easy to understand. Here is how the pages on this website are made.",
    metaDescription: "How medical pages are written, sourced, reviewed, corrected and kept independent by Dr. Dharna Gupta and Women Care Clinic.",
    sections: [
      { id: "who", h: "Who writes and reviews", p: ["Pages are drafted in plain English by our content team and reviewed for medical accuracy by Dr. Dharna Gupta (MBBS, DGO, DNB, MNAMS, FMAS, FICOG, CIMP; DMC Reg. No. 22969) before they go live. Each medical page shows who reviewed it and when."] },
      { id: "sources", h: "Sources we use", list: ["Clinical guidelines from NICE, RCOG, ACOG, ESHRE, FOGSI and the Indian Menopause Society.", "Government sources such as the Ministry of Health and Family Welfare, ICMR and WHO.", "Peer-reviewed research, preferring systematic reviews.", "Every page lists its main sources at the end."] },
      { id: "review", h: "How often we review", p: ["Each medical page is checked at least once a year, and sooner when a guideline changes. The last reviewed date is shown on the page."] },
      { id: "words", h: "How we write", list: ["Plain words, with medical terms explained the first time they appear.", "No claims of being the best, no promises of cure, no success rates and no patient testimonials, in line with National Medical Commission rules.", "No brand names of medicines or devices.", "Nothing that suggests the sex of an unborn baby."] },
      { id: "ai", h: "Use of AI tools", p: ["We may use AI tools to help draft text or create illustrations. Every AI-assisted text is checked and approved by the doctor before publishing. Illustrations are clearly illustrations. We never use AI to alter photographs of the doctor, and we never create images that look like real patients."] },
      { id: "corrections", h: "Corrections", p: [`If you spot something wrong or out of date, please tell us at ${privacyMail}. We check every report and correct errors quickly, updating the review date.`] },
      { id: "independence", h: "Independence", p: ["This website carries no advertising and no sponsored content. No company pays for any mention of a test, medicine or device."] },
    ],
  },
  {
    slug: "/patient-rights/", title: "Patient Rights and Responsibilities", short: "What you can expect, and what helps us help you", icon: "hands",
    intro: "Based on the Charter of Patients' Rights published by the Ministry of Health and Family Welfare, this is what you can expect from us, and how you can help your care go well.",
    metaDescription: "What you can expect during care in Dwarka, your rights to information, privacy, records and consent, and how to raise a concern.",
    sections: [
      { id: "rights", h: "Your rights", list: ["To information: about your condition, the tests suggested, the treatment options, their benefits, risks and likely costs, in words you understand.", "To records: copies of your reports and records, on request.", "To informed consent: no examination or procedure without your agreement, and you may ask for a female staff member to be present during any examination.", "To privacy and confidentiality: your information is shared only with those caring for you, or as the law requires.", "To a second opinion: you may take your reports to another doctor, and we will help you with copies.", "To dignity and no discrimination: equal care regardless of age, religion, caste, marital status, disability or ability to pay.", "To choose: where to buy medicines and where to get tests done.", "To be heard: a way to raise a concern and get an answer."] },
      { id: "resp", h: "Your responsibilities", list: ["Share your full history, medicines and past reports, even if they seem unrelated.", "Follow the agreed plan, or tell us if you want to change it.", "Arrive on time, or let us know early if you cannot come.", "Treat staff and other patients with respect.", "Do not ask for sex determination of a baby. It is illegal."] },
      { id: "concern", h: "Raising a concern", p: [`Speak to the clinic staff first, or write to ${privacyMail}. We acknowledge every concern within 2 working days and reply in full within 7 working days.`] },
    ],
  },
  {
    slug: "/appointments-cancellation/", title: "Appointments, Cancellation and Refund", short: "Booking, changing and cancelling a visit", icon: "calendar",
    intro: "How booking works, how to change or cancel, and what happens with fees.",
    metaDescription: "How to book, change or cancel an appointment at Women Care Clinic, consultation fees, delays, refunds and hospital billing policies.",
    sections: [
      { id: "book", h: "How to book", p: ["Message us on WhatsApp or call the clinic. Your appointment is confirmed when you receive a reply with the day and time. Hospital OPD visits and surgery dates are arranged through the hospital."] },
      { id: "change", h: "Changing or cancelling", p: ["Please tell us as early as you can, ideally the day before, by WhatsApp or phone. There is no charge for changing or cancelling a clinic consultation."] },
      { id: "delays", h: "If the doctor is delayed", p: ["Deliveries and emergencies cannot wait, so a clinic session can start late or need to move. We will message you as soon as we know and offer the next available time."] },
      { id: "fees", h: "Fees and payment", p: ["The consultation fee is currently ₹900, confirmed when you book and paid at the clinic. Fees for procedures, surgery and hospital stays are explained in writing before you agree to them. Hospital charges are billed by the hospital under its own policies."] },
      { id: "refund", h: "Refunds", p: ["If you paid in advance for a service that did not take place, we refund it in full to the same payment method within 7 working days. Hospital refunds follow the hospital's policy."] },
    ],
  },
  {
    slug: "/accessibility/", title: "Accessibility Statement", short: "Making this site usable for everyone", icon: "sparkle",
    intro: "We want every woman to be able to read this website and reach us, whatever device, ability or connection she has.",
    metaDescription: "How this website and clinic support accessible use, what standards we follow, known limits and how to request help before or during your visit.",
    sections: [
      { id: "standard", h: "What we aim for", p: ["We build to the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA and the Guidelines for Indian Government Websites where they apply to private sites."] },
      { id: "done", h: "What we have done", list: ["Body text of at least 17 pixels and strong colour contrast.", "Every button and link is large enough to tap easily, at least 48 pixels.", "The whole site works with a keyboard, with a visible focus outline and a skip link.", "Images have text descriptions, and illustrations that carry no information are hidden from screen readers.", "Animations stop if your device asks for reduced motion.", "Plain-language writing, with medical terms explained."] },
      { id: "clinic", h: "At the clinic", p: ["The clinic is on the first floor of Manish Global Mall. Please tell us when you book if you need lift access, a wheelchair or any other help, and we will make sure someone meets you."] },
      { id: "known", h: "Known limits", list: ["The Google map is provided by Google and may not be fully accessible. The address and written directions are always on the Visit us page.", "Some older documents may not yet be fully accessible. Ask and we will send them in another format."] },
      { id: "feedback", h: "Tell us", p: [`If anything on this website is hard to use, please tell us at ${privacyMail} or on WhatsApp. We aim to reply within 5 working days.`] },
    ],
  },
];
