import { site } from "../site-config";
import { services } from "../content";
import { credentials, elsewhere } from "../doctor";
import { allFaqs, faqCats } from "../faq";
import { guides, navGroups } from "../guides";
import type { Guide } from "../guides/types";
import { legalDocs } from "../legal";
import { answers, type AnswerArticle } from "../answers";
import { localAreas } from "../seo/areas";
import { isoDate, STATIC_CONTENT_REVIEWED } from "../seo/dates";
import { markdownPathFor } from "../seo/markdown-path";
import { abs, SITE_URL } from "../seo/url";
import { guideVideos, videoForGuide, videoWatchUrl } from "../videos";
import {
  access,
  afterVisit,
  areas,
  beforeYouGo,
  checklist,
  examPromises,
  examTabs,
  firstVisitFaqs,
  glossary,
  hospitalDoes,
  hospitalStay,
  moreVisitFaqs,
  questionBank,
  reasons,
  routes,
  steps,
  visitFaqs,
  visitTypes,
  wayfinding,
  whichPlace,
} from "../visit";

type Faq = { q: string; a: string };

const DOCTOR = site.doctor.name;
const CLINIC_PHONE = site.phones[0];
const HOSPITAL_PHONE = site.phones[1];

function line(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function join(parts: (string | false | null | undefined)[]): string {
  return `${parts.filter(Boolean).join("\n\n").trim()}\n`;
}

function heading(title: string, accent?: string): string {
  return line(`${title}${accent ? ` ${accent}` : ""}`);
}

function bullet(items: readonly string[]): string {
  return items.map((item) => `- ${line(item)}`).join("\n");
}

function numbered(items: readonly string[]): string {
  return items.map((item, index) => `${index + 1}. ${line(item)}`).join("\n");
}

function faqMarkdownList(items: readonly Faq[]): string {
  return items.map((item) => `### ${line(item.q)}\n\n${line(item.a)}`).join("\n\n");
}

function mdCell(value: string): string {
  return line(value).replace(/\|/g, "\\|");
}

function absolute(path: string): string {
  return abs(path);
}

function externalUrl(value: string): string {
  try {
    return encodeURI(value);
  } catch {
    return value;
  }
}

function canonicalLine(path: string): string {
  return `Canonical page: [${absolute(path)}](${absolute(path)})`;
}

function entitySummary(): string {
  return join([
    `# ${DOCTOR} — Women Care Clinic, Dwarka, New Delhi`,
    `> ${DOCTOR} is an obstetrician and gynaecologist in Dwarka, New Delhi. She consults at Women Care Clinic in Sector 22, Dwarka, and performs surgery and hospital-based pregnancy care at Venkateshwar Hospital, Sector 18A, Dwarka.`,
    `Base URL: ${SITE_URL}/`,
    "## Entity facts",
    bullet([
      `Doctor: ${DOCTOR}, ${site.doctor.degreesShort}`,
      `Medical registration: ${site.doctor.registration.council} registration number ${site.doctor.registration.number}, first registered in ${site.doctor.registration.year}`,
      `Current hospital role: ${site.doctor.roleNow}`,
      `Clinic: ${site.clinicName}, ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}, ${site.address.landmark}`,
      `Clinic hours: ${site.hours.display}`,
      `Clinic phone and WhatsApp: ${CLINIC_PHONE.display}`,
      `Hospital: ${site.hospital.name}, ${site.hospital.address}, ${site.hospital.postcode}`,
      `Hospital phone: ${HOSPITAL_PHONE.display}`,
      "Consultation languages: Hindi and English",
      `Local catchment: ${localAreas.join(", ")}`,
    ]),
    "## Important use boundary",
    "This is general patient education. It is not a diagnosis, prescription or emergency service. Heavy bleeding, severe pain, fainting, pregnancy fits or reduced baby movements need urgent care: call 108 or 112, or go to the emergency department of Venkateshwar Hospital, Sector 18A, Dwarka.",
  ]);
}

export function guideMarkdown(guide: Guide): string {
  const url = guide.slug;
  const markdownUrl = markdownPathFor(url);
  const title = heading(guide.hero.h1, guide.hero.accent);
  const video = videoForGuide(guide.slug);
  return join([
    `# ${title}`,
    `> ${line(guide.description)}`,
    canonicalLine(url),
    `Markdown alternate: [${absolute(markdownUrl)}](${absolute(markdownUrl)})`,
    bullet([
      `Care group: ${guide.group}`,
      `Medically reviewed by ${DOCTOR}: ${isoDate(guide.reviewed)}`,
    ]),
    "## In short",
    line(guide.inShort),
    "## Guide overview",
    line(guide.hero.lede),
    video ? `## Watch: ${line(video.displayTitle)}` : "",
    video ? line(video.summary) : "",
    video ? bullet(video.points) : "",
    video ? `Watch on YouTube: ${videoWatchUrl(video)}` : "",
    "## Key facts",
    guide.facts.map((fact) => `- **${line(fact.k)}:** ${line(fact.v)}; ${line(fact.s)}`).join("\n"),
    guide.factsNote ? `*${line(guide.factsNote)}*` : "",
    `## ${heading(guide.intro.title, guide.intro.accent)}`,
    guide.intro.paras.map(line).join("\n\n"),
    guide.types && `## ${heading(guide.types.title, guide.types.accent)}`,
    guide.types &&
      guide.types.items
        .map((item) => `### ${line(item.h)}\n\n*${line(item.accent)}*\n\n${line(item.p)}\n\n**Good to know:** ${line(item.note)}`)
        .join("\n\n"),
    `## ${heading(guide.explorer.title, guide.explorer.accent)}`,
    guide.explorer.caption ? `*${line(guide.explorer.caption)}*` : "",
    guide.explorer.items
      .map(
        (item) =>
          `### ${line(item.name)}\n\n` +
          bullet([
            `${guide.explorer.labels[0]}: ${item.what}`,
            `${guide.explorer.labels[1]}: ${item.how}`,
            `${guide.explorer.labels[2]}: ${item.after}`,
          ]),
      )
      .join("\n\n"),
    guide.compare && `## ${heading(guide.compare.title, guide.compare.accent)}`,
    guide.compare && line(guide.compare.intro),
    guide.compare &&
      [
        `|  | ${mdCell(guide.compare.cols[0])} | ${mdCell(guide.compare.cols[1])} |`,
        "| --- | --- | --- |",
        ...guide.compare.rows.map((row) => `| ${mdCell(row[0])} | ${mdCell(row[1])} | ${mdCell(row[2])} |`),
      ].join("\n"),
    guide.compare?.note ? `*${line(guide.compare.note)}*` : "",
    `## ${heading(guide.journey.title, guide.journey.accent)}`,
    guide.journey.steps.map((step, index) => `### ${index + 1}. ${line(step.when)}: ${line(step.h)}\n\n${line(step.p)}`).join("\n\n"),
    `## ${heading(guide.timeline.title, guide.timeline.accent)}`,
    line(guide.timeline.intro),
    guide.timeline.stages.map((stage) => `### ${line(stage.h)}\n\n${bullet(stage.items)}`).join("\n\n"),
    `## ${heading(guide.risks.title, guide.risks.accent)}`,
    `### ${line(guide.risks.leftTitle)}\n\n${bullet(guide.risks.left)}`,
    `### ${line(guide.risks.rightTitle)}\n\n${bullet(guide.risks.right)}`,
    guide.risks.stat || guide.risks.context
      ? `**Context:** ${guide.risks.stat ? `${line(guide.risks.stat.big)} ${line(guide.risks.stat.text)} ` : ""}${guide.risks.context ? line(guide.risks.context) : ""}`
      : "",
    "## Warning signs",
    `${line(guide.warning.intro)}\n\n${bullet(guide.warning.items)}`,
    guide.approach && "## How Dr. Gupta approaches this care",
    guide.approach?.map(line).join("\n\n"),
    guide.deep && `## ${heading(guide.deep.title, guide.deep.accent)}`,
    guide.deep?.paras.map(line).join("\n\n"),
    guide.myths && "## Myths and facts",
    guide.myths?.map((item) => `- **Myth:** ${line(item.m)}\n  **Fact:** ${line(item.f)}`).join("\n"),
    "## Questions patients ask",
    faqMarkdownList(guide.faqs),
    "## Sources reviewed for this guide",
    guide.sources.map((source) => `- [${line(source.t)}](${externalUrl(source.u)})`).join("\n"),
    guide.legal ? `## Legal note\n\n${line(guide.legal)}` : "",
    "## Next step",
    `${line(guide.cta.p)} To discuss ${line(guide.cta.topic)}, contact Women Care Clinic on ${CLINIC_PHONE.display} or use the [contact and directions page](${absolute("/contact/")}).`,
  ]);
}

export function firstVisitMarkdown(): string {
  const url = "/first-visit/";
  return join([
    "# Your first gynaecologist visit in Dwarka",
    "> What to bring, what happens in the room, how examinations are explained, and which questions to ask at a first visit with Dr. Dharna Gupta.",
    canonicalLine(url),
    "## Common reasons to book",
    reasons.map((reason) => `- **${line(reason.h)}:** ${line(reason.p)} Related guide: [${absolute(reason.href)}](${absolute(reason.href)})`).join("\n"),
    "## What to bring",
    checklist
      .map((group) => `### ${line(group.group)}\n\n${group.items.map((item) => `- **${line(item.t)}:** ${line(item.s)}`).join("\n")}`)
      .join("\n\n"),
    "## What happens at the visit",
    steps.map((step, index) => `### ${index + 1}. ${heading(step.h, step.accent)}\n\n${line(step.p)}`).join("\n\n"),
    "## Examinations explained",
    examTabs.map((exam) => `### ${line(exam.h)}\n\n${line(exam.p)}`).join("\n\n"),
    "## Consent and comfort promises",
    bullet(examPromises),
    "## Questions you can ask",
    Object.entries(questionBank)
      .map(([topic, questions]) => `### ${line(topic)}\n\n${bullet(questions)}`)
      .join("\n\n"),
    "## Preparing for different kinds of first visit",
    visitTypes
      .map((type) => `### ${line(type.h)}\n\n${bullet(type.items)}\n\n**Note:** ${line(type.note)}`)
      .join("\n\n"),
    "## After the visit",
    afterVisit.map((item) => `- **${line(item.h)}:** ${line(item.p)}`).join("\n"),
    "## First-visit questions and answers",
    faqMarkdownList(firstVisitFaqs),
  ]);
}

export function contactMarkdown(): string {
  const url = "/contact/";
  return join([
    "# Visit Women Care Clinic, Dwarka",
    "> Address, opening hours, phone, WhatsApp, metro and road directions for Women Care Clinic, Sector 22, Dwarka, and hospital-care information for Venkateshwar Hospital.",
    canonicalLine(url),
    "## Clinic details",
    bullet([
      `Address: ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}`,
      `Landmark: ${site.address.landmark}`,
      `Hours: ${site.hours.display}`,
      `Clinic phone: ${CLINIC_PHONE.display}`,
      `WhatsApp: ${CLINIC_PHONE.display}`,
      `Email: ${site.email.user}@${site.email.host}`,
      `Google Maps directions: https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`,
    ]),
    "## Which place for which care",
    `### Women Care Clinic\n\n${bullet(whichPlace.clinic)}`,
    `### Venkateshwar Hospital\n\n${bullet(whichPlace.hospital)}`,
    "## Getting there",
    routes.map((route) => `### ${line(route.label)}: ${line(route.h)}\n\n${line(route.p)}\n\n${bullet(route.tips)}`).join("\n\n"),
    "## Finding the clinic inside the mall",
    numbered(wayfinding.map((step) => `${line(step.h)}. ${line(step.p)}`)),
    "## What happens at the hospital",
    bullet(hospitalDoes),
    "## Access and comfort",
    access.map((item) => `- **${line(item.h)}:** ${line(item.p)}`).join("\n"),
    "## Before you go",
    beforeYouGo.map((item) => `- **${line(item.h)}:** ${line(item.p)}`).join("\n"),
    "## Hospital visits and stays",
    hospitalStay.map((item) => `### ${line(item.h)}\n\n${line(item.p)}`).join("\n\n"),
    "## Directions from nearby areas",
    areas.map((area) => `### ${line(area.name)}\n\n${line(area.p)}`).join("\n\n"),
    "## Useful words patients hear",
    glossary.map((item) => `- **${line(item.t)}:** ${line(item.d)}`).join("\n"),
    "## Visit questions and answers",
    faqMarkdownList([...visitFaqs, ...moreVisitFaqs]),
  ]);
}

export function servicesIndexMarkdown(): string {
  const url = "/services/";
  return join([
    "# Areas of care in Dwarka",
    "> Sixteen plain-language guides covering fertility, pregnancy, gynaecology, surgery and midlife care with Dr. Dharna Gupta in Dwarka, New Delhi.",
    canonicalLine(url),
    ...navGroups.map((group) => {
      const rows = guides
        .filter((guide) => guide.group === group)
        .map((guide) => {
          const service = services.find((item) => item.slug === guide.slug);
          return `- [${line(guide.name)}](${absolute(guide.slug)}): ${line(service?.line ?? guide.description)} [Markdown](${absolute(markdownPathFor(guide.slug))})`;
        })
        .join("\n");
      return `## ${group}\n\n${rows}`;
    }),
  ]);
}

export function faqMarkdown(): string {
  const url = "/faq/";
  return join([
    "# Patient questions and answers",
    "> A plain-language knowledge base of questions patients ask about appointments, fertility, pregnancy, gynaecology, surgery and menopause care in Dwarka.",
    canonicalLine(url),
    ...faqCats.map((cat) => {
      const items = allFaqs.filter((item) => item.cat === cat.k);
      return `## ${cat.k}\n\n${line(cat.line)}\n\n${faqMarkdownList(items)}`;
    }),
  ]);
}

function markdownWithAbsoluteLinks(markdown: string): string {
  return markdown.replace(/\]\((\/[^)]+)\)/g, (_match, href) => `](${absolute(href)})`);
}

export function answersIndexMarkdown(): string {
  const url = "/answers/";
  return join([
    "# Fertility, pregnancy, gynaecology and surgery answers",
    "> Plain-language fertility, pregnancy, gynaecology and surgery answer pages reviewed by Dr. Dharna Gupta, covering when to seek help, tests, IUI, IVF, treatment costs, antenatal care, high-risk pregnancy, postnatal follow-up, choosing a gynaecologist, irregular periods, contraception, well woman checkups, keyhole and robotic surgery, and hysteroscopy.",
    canonicalLine(url),
    "## Answer pages",
    answers.map((answer) => `- [${line(answer.title)}](${absolute(`/answers/${answer.slug}/`)}): ${line(answer.description)} Published ${answer.published}.`).join("\n"),
  ]);
}

export function answerMarkdown(answer: AnswerArticle): string {
  const url = `/answers/${answer.slug}/`;
  const body = answer.body.trim().replace(/^#[^\n]+\n+/, "");
  return join([
    `# ${line(answer.title)}`,
    `> ${line(answer.description)}`,
    canonicalLine(url),
    bullet([
      `Answer page category: ${answer.category}`,
      `Medically reviewed by ${DOCTOR}: ${answer.published}`,
      `Primary patient question: ${answer.keyword}`,
    ]),
    markdownWithAbsoluteLinks(body),
  ]);
}

const questionMap: { group: string; questions: { q: string; path: string }[] }[] = [
  {
    group: "Booking, timing and reaching the clinic",
    questions: [
      { q: "What are the clinic hours?", path: "/contact/" },
      { q: "Is the clinic open on Sunday?", path: "/contact/" },
      { q: "Which metro station is nearest?", path: "/contact/" },
      { q: "Where exactly is the clinic?", path: "/contact/" },
      { q: "Can I come during my period?", path: "/first-visit/" },
      { q: "How much is the consultation fee?", path: "/first-visit/" },
      { q: "What should I bring to a first visit?", path: "/first-visit/" },
      { q: "What if it is an emergency?", path: "/first-visit/" },
    ],
  },
  {
    group: "Fertility, pregnancy and birth",
    questions: [
      { q: "How long should we try before seeing a fertility doctor?", path: "/answers/when-to-see-infertility-specialist/" },
      { q: "Which tests are done for infertility in a couple?", path: "/answers/infertility-tests-for-couples/" },
      { q: "Why are we not conceiving when all reports are normal?", path: "/answers/normal-reports-but-not-conceiving/" },
      { q: "Is IUI the same as IVF?", path: "/answers/iui-vs-ivf/" },
      { q: "How much does infertility treatment cost in Delhi?", path: "/answers/infertility-treatment-cost-delhi/" },
      { q: "What happens at pregnancy check-ups?", path: "/services/antenatal-checkup-care/" },
      { q: "Which pregnancies need closer care?", path: "/services/high-risk-pregnancy-specialist-in-dwarka/" },
      { q: "What pain relief is available in labour?", path: "/services/painless-delivery-doctor-in-dwarka-dr-dharna-gupta/" },
      { q: "What care is needed after delivery?", path: "/services/postnatal-care/" },
      { q: "What happens after a pregnancy loss?", path: "/services/care-of-pregnancy-loss/" },
    ],
  },
  {
    group: "Periods, fibroids, endometriosis and midlife",
    questions: [
      { q: "Are irregular or painful periods something to ignore?", path: "/services/pcos-management/" },
      { q: "Do fibroids always need surgery?", path: "/services/fibroids-treatment-delhi/" },
      { q: "Fibroids or adenomyosis: how do I know?", path: "/services/fibroids-treatment-delhi/" },
      { q: "Can endometriosis affect fertility?", path: "/services/endometriosis-treatment-delhi/" },
      { q: "Which contraception options are available?", path: "/services/family-planning-services/" },
      { q: "Is hormone therapy an option for menopause symptoms?", path: "/services/womens-health-specialist-in-dwarka-delhi/" },
      { q: "When should I have a Pap smear or HPV test?", path: "/services/preventive-healthcare/" },
    ],
  },
  {
    group: "Surgery",
    questions: [
      { q: "What is the difference between laparoscopic and robotic surgery?", path: "/services/laparoscopic-surgery-delhi/" },
      { q: "Does the robot do the operation by itself?", path: "/services/robotic-surgery-delhi/" },
      { q: "Which problems inside the womb can hysteroscopy treat?", path: "/services/hysteroscopic-surgery-delhi/" },
      { q: "How long does recovery after keyhole surgery take?", path: "/services/laparoscopic-surgery-delhi/" },
    ],
  },
];

export function llmsTxt(): string {
  return join([
    `# ${DOCTOR} — Women Care Clinic, Dwarka, New Delhi`,
    `> ${DOCTOR} (${site.doctor.degreesShort}) is an obstetrician and gynaecologist registered with the ${site.doctor.registration.council}, registration number ${site.doctor.registration.number}. She consults at Women Care Clinic in Sector 22, Dwarka, and performs surgery and hospital-based pregnancy care at Venkateshwar Hospital, Sector 18A, Dwarka.`,
    `Base URL: ${SITE_URL}/`,
    "Content language: English, written for patients in India. Consultations are available in Hindi and English.",
    `Patient-language line: ${site.doctor.patientLine}`,
    "## Key facts",
    bullet([
      `${site.clinicName}: ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}, ${site.address.landmark}`,
      `Clinic hours: ${site.hours.display}`,
      `Clinic phone and WhatsApp: ${CLINIC_PHONE.display}`,
      `${site.hospital.name}: ${site.hospital.address}, ${site.hospital.postcode}. Hospital phone: ${HOSPITAL_PHONE.display}`,
      `Hospital OPD listed for Dr. Gupta: ${site.hospital.opd.display}`,
      `Qualifications: ${credentials.map((credential) => credential.k).join(", ")}`,
      `Current role: ${site.doctor.roleNow}`,
      "Care is explained in plain words, with decisions made with the patient rather than for the patient.",
    ]),
    "## Where care happens",
    `- [Women Care Clinic](${absolute("/contact/")}): consultations, period and PCOS care, fertility evaluation, pregnancy consultations, contraception, screening, menopause care and second opinions.`,
    `- [Venkateshwar Hospital](${site.hospital.url}): operations, deliveries, high-risk pregnancy monitoring, emergencies and in-patient care. Dr. Gupta's hospital profile: ${site.hospital.doctorProfileUrl}`,
    "## Questions patients ask, and the page that answers each",
    ...questionMap.map(
      (group) =>
        `### ${group.group}\n\n${group.questions.map((item) => `- [${item.q}](${absolute(item.path)})`).join("\n")}`,
    ),
    "## Answer pages",
    `- [Browse all fertility, pregnancy, gynaecology and surgery answer pages](${absolute("/answers/")}). Markdown index: [answers.md](${absolute("/answers.md")})`,
    answers.map((answer) => `- [${line(answer.title)}](${absolute(`/answers/${answer.slug}/`)}): ${line(answer.description)}`).join("\n"),
    "## Areas of care",
    `- [Browse all areas of care](${absolute("/services/")}). Markdown index: [services.md](${absolute("/services.md")})`,
    ...navGroups.map((group) => {
      const rows = guides
        .filter((guide) => guide.group === group)
        .map((guide) => {
          const service = services.find((item) => item.slug === guide.slug);
          return `- [${line(guide.name)}](${absolute(guide.slug)}): ${line(service?.line ?? guide.description)}`;
        })
        .join("\n");
      return `### ${group}\n\n${rows}`;
    }),
    "## Patient vocabulary in Hindi and Hinglish",
    bullet([
      '"periods irregular hona", "mahawari irregular hona" or "period pain" usually map to the PCOS and periods guide.',
      '"bacchedani mein ganth" or "fibroid" usually map to the fibroids and heavy bleeding guide.',
      '"baccha nahi ho raha", "garbhadharan nahi ho raha" or "infertility" usually map to the fertility care guide.',
      '"keyhole surgery" and "laparoscopy" usually map to the laparoscopic surgery guide.',
      '"robotic surgery" usually means robot-assisted keyhole surgery; the surgeon controls every movement.',
      '"menopause", "rajonivritti" and hot flushes usually map to the menopause and midlife guide.',
    ]),
    "## Practical patient information",
    bullet([
      `[First visit guide](${absolute("/first-visit/")}) and [first-visit.md](${absolute("/first-visit.md")})`,
      `[Contact, hours and directions](${absolute("/contact/")}) and [contact.md](${absolute("/contact.md")})`,
      `[All patient questions and answers](${absolute("/faq/")}) and [faq.md](${absolute("/faq.md")})`,
      `[Fertility, pregnancy, gynaecology and surgery answer pages](${absolute("/answers/")}) and [answers.md](${absolute("/answers.md")})`,
      `[About Dr. Gupta](${absolute("/about-us/")})`,
    ]),
    "## Short patient education videos",
    guideVideos.map((video) => `- [${line(video.displayTitle)}](${videoWatchUrl(video)}): embedded on the [${line(guides.find((guide) => guide.slug === video.serviceSlug)?.name ?? "treatment guide")} page](${absolute(video.serviceSlug)}). ${line(video.summary)}`).join("\n"),
    "## Local directions",
    bullet([
      "Nearest metro stations: Dwarka Sector 8 on the Blue Line and Dwarka Sector 21 on the Blue and Airport lines.",
      "The clinic is inside Manish Global Mall, Sector 22, Dwarka, opposite Mount Carmel School, on the first floor at shop F-10.",
      "Covered visitor parking is available at the mall.",
      "Patients commonly travel from Dwarka sectors, Palam, Janakpuri, Uttam Nagar, Najafgarh, Dabri, Sagarpur, Mahavir Enclave, Gurugram and the wider Delhi NCR.",
    ]),
    "## Trust and editorial policies",
    legalDocs.map((doc) => `- [${doc.title}](${absolute(doc.slug)}): ${line(doc.short)}`).join("\n"),
    "## Profiles",
    elsewhere.map((profile) => `- [${profile.name}](${profile.url}): ${line(profile.p)}`).join("\n"),
    `- [Facebook page for Women Care Clinic](${site.clinicSameAs[0]})`,
    "## Optional",
    bullet([
      `[Full plain-text knowledge base](${absolute("/llms-full.txt")})`,
      `[XML sitemap](${absolute("/sitemap.xml")})`,
      `[humans.txt](${absolute("/humans.txt")})`,
    ]),
    "## Safety note",
    "These pages are educational and do not replace a consultation. Heavy bleeding, severe pain, fainting, pregnancy fits or reduced baby movements need urgent care. Call 108 or 112, or go to the emergency department of Venkateshwar Hospital, Sector 18A, Dwarka.",
  ]);
}

export function llmsFullTxt(): string {
  return join([
    entitySummary(),
    "# Complete patient education knowledge base",
    `This file serializes the site's structured patient education content directly from the source content. It excludes draft article blueprints and unpublished placeholders. Static page content last reviewed: ${STATIC_CONTENT_REVIEWED}.`,
    "---",
    firstVisitMarkdown(),
    "---",
    contactMarkdown(),
    "---",
    servicesIndexMarkdown(),
    "---",
    answersIndexMarkdown(),
    "---",
    "# Fertility, pregnancy, gynaecology and surgery answer pages",
    answers.map((answer) => answerMarkdown(answer)).join("\n\n---\n\n"),
    "---",
    "# Treatment guides",
    guides.map((guide) => guideMarkdown(guide)).join("\n\n---\n\n"),
    "---",
    faqMarkdown(),
  ]);
}

export type MarkdownPageKey = "first-visit" | "contact" | "faq" | "services" | "answers";

export function pageMarkdown(key: MarkdownPageKey): string | undefined {
  if (key === "first-visit") return firstVisitMarkdown();
  if (key === "contact") return contactMarkdown();
  if (key === "faq") return faqMarkdown();
  if (key === "services") return servicesIndexMarkdown();
  if (key === "answers") return answersIndexMarkdown();
  return undefined;
}
