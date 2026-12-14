import { site } from "../site-config";
import { credentials } from "../doctor";
import { guides } from "../guides";
import type { Guide } from "../guides/types";
import { localAreas } from "./areas";
import { isoDate, STATIC_CONTENT_REVIEWED } from "./dates";
import { shortHash, slugify } from "../ids";
import { videoEmbedUrl, videoForGuide, videoThumbnailUrl } from "../videos";
import type { AnswerArticle } from "../answers";
import { parseAnswerArticle } from "../answer-markdown";
import { abs, SITE_URL } from "./url";

type JsonObject = Record<string, any>;

type FaqInput = { q: string; a: string };

type TopicType = "MedicalCondition" | "MedicalProcedure" | "MedicalTest";

type TopicDef = {
  type: TopicType;
  name: string;
  alternateName?: string[];
  description?: string;
  bodyLocation?: string;
};

export const IDS = {
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#organization`,
  clinic: `${SITE_URL}/#clinic`,
  doctor: `${SITE_URL}/#doctor`,
  hospital: `${SITE_URL}/#hospital`,
} as const;

const ROOT_URL = `${SITE_URL}/`;
const OG_IMAGE = abs("/opengraph-image/");
const LOGO = abs("/images/brand-mark.png");
const DOCTOR_IMAGE = abs("/images/dr-portrait-coat.jpg");
const CLINIC_IMAGES = [abs("/images/clinic-entrance.jpg"), abs("/images/clinic-signboard.jpg"), abs("/images/clinic-waiting.jpg")];

const ref = (id: string) => ({ "@id": id });
const toAbs = (value: string) => (value.startsWith("http://") || value.startsWith("https://") ? value : abs(value));

const clinicAddress = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.line1}, ${site.address.line2}`,
  addressLocality: site.address.city,
  addressRegion: "Delhi",
  postalCode: site.address.postcode,
  addressCountry: "IN",
};

const hospitalAddress = {
  "@type": "PostalAddress",
  streetAddress: "Sector 18A, Dwarka",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: site.hospital.postcode,
  addressCountry: "IN",
};

const clinicGeo = {
  "@type": "GeoCoordinates",
  latitude: site.address.lat,
  longitude: site.address.lng,
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const openingHours = site.hours.slots.map((slot) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: slot.days.map((day) => dayNames[day]),
  opens: slot.open,
  closes: slot.close,
  ...(slot.label.includes("appointment") ? { description: "By appointment only." } : {}),
}));

const languages = ["en-IN", "hi"];
const areasServed = localAreas.map((name) => ({ "@type": "Place", name }));
const email = `${site.email.user}@${site.email.host}`;
const clinicMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
const hospitalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.hospital.name}, ${site.hospital.address} ${site.hospital.postcode}`)}`;

const doctorSameAs = [...site.doctor.sameAs, site.hospital.doctorProfileUrl];
const clinicSameAs = site.clinicSameAs;

const hospitalServiceSegments = new Set([
  "high-risk-pregnancy-specialist-in-dwarka",
  "painless-delivery-doctor-in-dwarka-dr-dharna-gupta",
  "laparoscopic-surgery-delhi",
  "hysteroscopic-surgery-delhi",
  "robotic-surgery-delhi",
]);

const knowsAbout = [
  "High-risk pregnancy",
  "Antenatal care",
  "Labour analgesia",
  "Postnatal care",
  "Pregnancy loss care",
  "Fertility evaluation",
  "Preconception care",
  "Polycystic ovary syndrome",
  "Uterine fibroids",
  "Adenomyosis",
  "Endometriosis",
  "Pelvic pain",
  "Laparoscopic gynaecological surgery",
  "Hysteroscopic surgery",
  "Robot-assisted gynaecological surgery",
  "Contraception",
  "Menopause care",
  "Cervical cancer screening",
  "HPV vaccination",
];

const memberships = [
  "Federation of Obstetric and Gynaecological Societies of India",
  "Association of Obstetricians and Gynaecologists of Delhi",
  "National Association for Reproductive and Child Health of India",
  "Association of Minimal Access Surgeons of India",
  "Indian Medical Association, Dwarka",
  "Delhi Gynaecology Forum South West",
].map((name) => ({ "@type": "Organization", name }));

function guideSegment(slug: string): string {
  return slug.split("/").filter(Boolean).pop() ?? slug;
}

function externalUrl(value: string): string | undefined {
  const clean = value.trim();
  if (!/^https?:\/\//i.test(clean)) return undefined;
  try {
    return encodeURI(clean);
  } catch {
    return undefined;
  }
}

function serviceTypeFor(guide: Guide): "MedicalProcedure" | "MedicalTest" {
  return guideSegment(guide.slug) === "preventive-healthcare" ? "MedicalTest" : "MedicalProcedure";
}

export function graph(...nodes: (JsonObject | false | null | undefined)[]): JsonObject {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

export function websiteNode(): JsonObject {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    name: "Dr. Dharna Gupta | Women Care Clinic",
    alternateName: "Women Care Clinic",
    url: ROOT_URL,
    inLanguage: "en-IN",
    publisher: ref(IDS.organization),
  };
}

export function organizationNode(): JsonObject {
  return {
    "@type": ["Organization", "MedicalOrganization"],
    "@id": IDS.organization,
    name: site.clinicName,
    alternateName: "Women Care Clinic Dwarka",
    url: ROOT_URL,
    description: "Women Care Clinic is the obstetrics and gynaecology practice of Dr. Dharna Gupta in Sector 22, Dwarka, New Delhi.",
    logo: {
      "@type": "ImageObject",
      url: LOGO,
      width: 512,
      height: 512,
    },
    image: CLINIC_IMAGES,
    foundingDate: "2017",
    founder: ref(IDS.doctor),
    telephone: site.phones[0].tel,
    email,
    address: clinicAddress,
  };
}

export function clinicNode(): JsonObject {
  return {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": IDS.clinic,
    name: site.clinicName,
    alternateName: ["Women Care Clinic Dwarka", "Dr. Dharna Gupta Clinic"],
    url: ROOT_URL,
    description: "Consultations with Dr. Dharna Gupta for fertility, pregnancy, gynaecology, minimally invasive surgery and menopause care in Sector 22, Dwarka.",
    image: CLINIC_IMAGES,
    logo: LOGO,
    telephone: site.phones[0].tel,
    email,
    priceRange: "₹₹",
    address: clinicAddress,
    geo: clinicGeo,
    hasMap: clinicMapUrl,
    openingHoursSpecification: openingHours,
    medicalSpecialty: ["Obstetric", "Gynecologic"],
    availableService: guides.map((guide) => ({
      "@type": serviceTypeFor(guide),
      "@id": `${abs(guide.slug)}#service`,
      name: guide.name,
      url: abs(guide.slug),
    })),
    isAcceptingNewPatients: true,
    founder: ref(IDS.doctor),
    employee: ref(IDS.doctor),
    parentOrganization: ref(IDS.organization),
    areaServed: areasServed,
    knowsLanguage: languages,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "appointment booking",
      telephone: site.phones[0].tel,
      email,
      availableLanguage: languages,
    },
    sameAs: clinicSameAs,
  };
}

export function doctorNode(): JsonObject {
  return {
    "@type": ["Physician", "Person"],
    "@id": IDS.doctor,
    name: site.doctor.name,
    givenName: site.doctor.firstName,
    familyName: site.doctor.lastName,
    honorificPrefix: "Dr.",
    honorificSuffix: site.doctor.degreesShort,
    jobTitle: "Associate Director, Obstetrics and Gynaecology",
    description: "Obstetrician and gynaecologist in Dwarka, New Delhi. Consultations at Women Care Clinic, with surgery and deliveries at Venkateshwar Hospital.",
    image: DOCTOR_IMAGE,
    url: abs("/about-us/"),
    telephone: site.phones[0].tel,
    medicalSpecialty: ["Obstetric", "Gynecologic"],
    knowsAbout,
    knowsLanguage: languages,
    hasCredential: credentials.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: credential.k,
      name: credential.full,
      description: credential.what,
    })),
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Lala Lajpat Rai Memorial Medical College, Meerut" },
      { "@type": "CollegeOrUniversity", name: "BRD Medical College, Gorakhpur" },
      { "@type": "EducationalOrganization", name: "Rajiv Gandhi Government Women and Children's Hospital, Puducherry" },
    ],
    memberOf: memberships,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Delhi Medical Council registration",
      value: site.doctor.registration.number,
    },
    hospitalAffiliation: ref(IDS.hospital),
    worksFor: [ref(IDS.clinic), ref(IDS.hospital)],
    areaServed: areasServed,
    sameAs: doctorSameAs,
  };
}

export function hospitalNode(): JsonObject {
  return {
    "@type": "Hospital",
    "@id": IDS.hospital,
    name: site.hospital.name,
    url: site.hospital.url,
    telephone: site.phones[1].tel,
    address: hospitalAddress,
    hasMap: hospitalMapUrl,
    medicalSpecialty: ["Obstetric", "Gynecologic"],
    availableService: guides
      .filter((guide) => hospitalServiceSegments.has(guideSegment(guide.slug)))
      .map((guide) => ref(`${abs(guide.slug)}#service`)),
  };
}

export function baseEntityNodes(): JsonObject[] {
  return [websiteNode(), organizationNode(), clinicNode(), doctorNode(), hospitalNode()];
}

export function pageGraph(...nodes: (JsonObject | false | null | undefined)[]): JsonObject {
  return graph(...baseEntityNodes(), ...nodes);
}

export function webpageNode(opts: {
  url: string;
  name: string;
  description?: string;
  type?: string;
  dateModified?: string;
  image?: string | string[];
  breadcrumb?: boolean;
  extra?: JsonObject;
}): JsonObject {
  const url = toAbs(opts.url);
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    image: opts.image ?? OG_IMAGE,
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    publisher: ref(IDS.organization),
    dateModified: opts.dateModified ?? STATIC_CONTENT_REVIEWED,
    ...(opts.breadcrumb === false ? {} : { breadcrumb: ref(`${url}#breadcrumb`) }),
    ...(opts.extra ?? {}),
  };
}

export function breadcrumbNode(urlInput: string, items: { name: string; url?: string }[]): JsonObject {
  const url = toAbs(urlInput);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [{ name: "Home", url: ROOT_URL }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: toAbs(item.url) } : {}),
    })),
  };
}

export function faqNode(urlInput: string, items: FaqInput[], opts?: { primary?: boolean; name?: string; description?: string; dateModified?: string }): JsonObject {
  const url = toAbs(urlInput);
  const primary = opts?.primary ?? false;
  return {
    "@type": "FAQPage",
    "@id": primary ? `${url}#webpage` : `${url}#faq`,
    url,
    ...(opts?.name ? { name: opts.name } : {}),
    ...(opts?.description ? { description: opts.description } : {}),
    inLanguage: "en-IN",
    isPartOf: primary ? ref(IDS.website) : ref(`${url}#webpage`),
    publisher: ref(IDS.organization),
    dateModified: opts?.dateModified ?? STATIC_CONTENT_REVIEWED,
    ...(primary ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      "@id": `${url}#q-${slugify(item.q)}-${shortHash(item.q)}`,
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

function citationNodes(sources: { t: string; u: string }[]): JsonObject[] {
  return sources.flatMap((source) => {
    const url = externalUrl(source.u);
    return [{ "@type": "CreativeWork", name: source.t, ...(url ? { url } : {}) }];
  });
}

export function medicalWebpageNode(opts: {
  url: string;
  name: string;
  headline?: string;
  description?: string;
  image?: string | string[];
  topics: JsonObject[];
  lastReviewed: string;
  dateModified?: string;
  citations?: { t: string; u: string }[];
  extra?: JsonObject;
}): JsonObject {
  const url = toAbs(opts.url);
  return {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    headline: opts.headline ?? opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    image: opts.image ?? OG_IMAGE,
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    publisher: ref(IDS.organization),
    author: ref(IDS.doctor),
    reviewedBy: ref(IDS.doctor),
    lastReviewed: opts.lastReviewed,
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    specialty: ["Obstetric", "Gynecologic"],
    about: opts.topics.map((topic) => ref(topic["@id"])),
    mainEntity: ref(opts.topics[0]["@id"]),
    breadcrumb: ref(`${url}#breadcrumb`),
    ...(opts.citations?.length ? { citation: citationNodes(opts.citations) } : {}),
    ...(opts.extra ?? {}),
  };
}

const GUIDE_TOPICS: Record<string, TopicDef[]> = {
  "infertility-treatment-in-delhi": [
    { type: "MedicalCondition", name: "Infertility", alternateName: ["Subfertility", "Difficulty getting pregnant"], description: "Difficulty becoming pregnant after regular unprotected sex, assessed in both partners." },
  ],
  "preconceptional-counselling": [
    { type: "MedicalProcedure", name: "Preconception care", alternateName: ["Pre-pregnancy check-up", "Preconception counselling"], description: "A health review, tests, vaccines and medicine planning before pregnancy." },
  ],
  "antenatal-checkup-care": [
    { type: "MedicalProcedure", name: "Antenatal care", alternateName: ["Pregnancy check-ups", "Prenatal care"], description: "Planned pregnancy visits, scans, tests, supplements and delivery planning." },
  ],
  "high-risk-pregnancy-specialist-in-dwarka": [
    { type: "MedicalCondition", name: "High-risk pregnancy", description: "A pregnancy that needs closer monitoring because of maternal, fetal or pregnancy-related risk factors." },
  ],
  "painless-delivery-doctor-in-dwarka-dr-dharna-gupta": [
    { type: "MedicalProcedure", name: "Labour analgesia", alternateName: ["Epidural pain relief in labour", "Painless delivery"], description: "Pain relief during labour, most often with an epidural given by an anaesthetist." },
  ],
  "postnatal-care": [
    { type: "MedicalProcedure", name: "Postnatal care", alternateName: ["Postpartum care", "Care after childbirth"], description: "Recovery, feeding, mood, contraception and follow-up care after birth." },
  ],
  "care-of-pregnancy-loss": [
    { type: "MedicalCondition", name: "Miscarriage", alternateName: ["Pregnancy loss"], description: "Loss of a pregnancy, with care choices, recovery and support after repeated losses." },
  ],
  "pcos-management": [
    { type: "MedicalCondition", name: "Polycystic ovary syndrome", alternateName: ["PCOS"], description: "A hormone condition that can cause irregular periods, acne, weight changes, excess hair growth and fertility difficulty." },
  ],
  "fibroids-treatment-delhi": [
    { type: "MedicalCondition", name: "Uterine fibroids", alternateName: ["Fibroids"], description: "Non-cancerous growths of the womb muscle that can cause heavy bleeding, pressure symptoms or fertility problems.", bodyLocation: "Uterus" },
    { type: "MedicalCondition", name: "Adenomyosis", description: "A condition in which tissue similar to the womb lining is present in the womb muscle, often causing heavy or painful periods.", bodyLocation: "Uterus" },
    { type: "MedicalCondition", name: "Heavy menstrual bleeding", alternateName: ["Heavy periods"], description: "Period bleeding that is heavy enough to affect daily life or cause anaemia." },
  ],
  "endometriosis-treatment-delhi": [
    { type: "MedicalCondition", name: "Endometriosis", description: "A condition in which tissue similar to the womb lining grows outside the womb, often causing pelvic pain or fertility difficulty.", bodyLocation: "Pelvis" },
  ],
  "laparoscopic-surgery-delhi": [
    { type: "MedicalProcedure", name: "Laparoscopic gynaecological surgery", alternateName: ["Keyhole surgery", "Laparoscopy"], description: "Surgery inside the abdomen or pelvis through small cuts using a camera and fine instruments.", bodyLocation: "Female pelvic organs" },
  ],
  "hysteroscopic-surgery-delhi": [
    { type: "MedicalProcedure", name: "Hysteroscopy", alternateName: ["Hysteroscopic surgery"], description: "A thin camera passed through the cervix to look inside the womb and treat polyps, small fibroids, a septum or scar tissue.", bodyLocation: "Uterus" },
  ],
  "robotic-surgery-delhi": [
    { type: "MedicalProcedure", name: "Robot-assisted gynaecological surgery", alternateName: ["Robotic surgery", "Robot-assisted laparoscopic surgery"], description: "Keyhole surgery in which the surgeon controls wristed instruments from a console.", bodyLocation: "Female pelvic organs" },
  ],
  "family-planning-services": [
    { type: "MedicalProcedure", name: "Contraception care", alternateName: ["Family planning", "Birth control care"], description: "Counselling and provision or planning of contraception methods such as pills, condoms, injections, IUDs and sterilisation." },
  ],
  "womens-health-specialist-in-dwarka-delhi": [
    { type: "MedicalProcedure", name: "Menopause care", alternateName: ["Perimenopause care", "Midlife women's health care"], description: "Assessment and treatment of hot flushes, sleep and mood changes, bleeding changes, bone health and heart health around menopause." },
  ],
  "preventive-healthcare": [
    { type: "MedicalTest", name: "Cervical cancer screening", alternateName: ["Pap smear", "HPV test"], description: "Testing cells from the cervix or testing for HPV to find early changes before cancer develops.", bodyLocation: "Cervix" },
    { type: "MedicalProcedure", name: "HPV vaccination", alternateName: ["HPV vaccine"], description: "Vaccination against human papillomavirus to reduce the risk of cervical and other HPV-related cancers." },
  ],
};

function topicNodesForGuide(guide: Guide): JsonObject[] {
  const url = abs(guide.slug);
  const defs = GUIDE_TOPICS[guideSegment(guide.slug)] ?? [
    { type: "MedicalProcedure" as const, name: guide.name, description: guide.description },
  ];
  return defs.map((def, index) => ({
    "@type": def.type,
    "@id": `${url}#${index === 0 ? "topic" : `topic-${slugify(def.name)}`}`,
    name: def.name,
    ...(def.alternateName?.length ? { alternateName: def.alternateName } : {}),
    ...(def.description ? { description: def.description } : {}),
    ...(def.bodyLocation && def.type === "MedicalProcedure" ? { bodyLocation: def.bodyLocation } : {}),
    ...(def.bodyLocation && def.type === "MedicalCondition"
      ? { associatedAnatomy: { "@type": "AnatomicalStructure", name: def.bodyLocation } }
      : {}),
    url,
  }));
}

function videoNodeForGuide(guide: Guide): JsonObject | undefined {
  const video = videoForGuide(guide.slug);
  if (!video) return undefined;
  const pageUrl = abs(guide.slug);
  return {
    "@type": "VideoObject",
    "@id": `${pageUrl}#video`,
    url: `${pageUrl}#video`,
    name: video.youtubeTitle,
    alternateName: video.displayTitle,
    description: video.summary,
    uploadDate: video.uploadDate,
    duration: video.duration,
    thumbnailUrl: [videoThumbnailUrl(video)],
    embedUrl: videoEmbedUrl(video),
    isPartOf: ref(`${pageUrl}#webpage`),
    author: ref(IDS.doctor),
    creator: ref(IDS.doctor),
    publisher: ref(IDS.organization),
  };
}

export function guideSchemaNodes(guide: Guide): JsonObject[] {
  const url = abs(guide.slug);
  const topics = topicNodesForGuide(guide);
  const video = videoForGuide(guide.slug);
  const videoNode = videoNodeForGuide(guide);
  const socialImage = abs(`${guide.slug}opengraph-image/`);
  const images = guide.hero.photo ? [socialImage, abs(guide.hero.photo.src)] : [socialImage];
  return [
    medicalWebpageNode({
      url,
      name: guide.metaTitle,
      headline: `${guide.hero.h1} ${guide.hero.accent}`.replace(/\s+/g, " ").trim(),
      description: guide.description,
      image: images,
      topics,
      lastReviewed: isoDate(guide.reviewed),
      citations: guide.sources,
      extra: {
        abstract: guide.inShort,
        ...(video ? { video: ref(`${url}#video`) } : {}),
      },
    }),
    ...topics,
    ...(videoNode ? [videoNode] : []),
    faqNode(url, guide.faqs, { dateModified: isoDate(guide.reviewed) }),
    breadcrumbNode(url, [
      { name: "Areas of care", url: "/services/" },
      { name: guide.name, url: guide.slug },
    ]),
  ];
}

export function answerSchemaNodes(answer: AnswerArticle): JsonObject[] {
  const path = `/answers/${answer.slug}/`;
  const url = abs(path);
  const parsed = parseAnswerArticle(answer.body);
  const reviewed = answer.updated ?? answer.published;
  const topic = {
    "@type": answer.topicType,
    "@id": `${url}#topic`,
    name: answer.topic,
    url,
  };
  return [
    medicalWebpageNode({
      url: path,
      name: answer.metaTitle,
      headline: answer.title,
      description: answer.description,
      topics: [topic],
      lastReviewed: answer.published,
      dateModified: reviewed,
      citations: parsed.references.map((source) => ({ t: source, u: "" })),
      extra: {
        datePublished: answer.published,
        abstract: parsed.quickAnswer,
        keywords: answer.keyword,
      },
    }),
    topic,
    faqNode(path, parsed.faqs.map((faq) => ({ q: faq.q, a: faq.a.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "") })), { dateModified: reviewed }),
    breadcrumbNode(path, [
      { name: "Answers", url: "/answers/" },
      { name: answer.title, url: path },
    ]),
  ];
}

export function itemListNode(opts: {
  url: string;
  name: string;
  items: { name: string; url: string; description?: string }[];
}): JsonObject {
  const url = toAbs(opts.url);
  return {
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name: opts.name,
    numberOfItems: opts.items.length,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: opts.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: toAbs(item.url),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function howToNode(opts: {
  url: string;
  name: string;
  description?: string;
  steps: { h: string; accent?: string; p: string }[];
}): JsonObject {
  const url = toAbs(opts.url);
  return {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "en-IN",
    isPartOf: ref(`${url}#webpage`),
    step: opts.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `${step.h} ${step.accent ?? ""}`.replace(/\s+/g, " ").trim(),
      text: step.p,
    })),
  };
}

export function firstVisitTopic(urlInput = "/first-visit/"): JsonObject {
  const url = toAbs(urlInput);
  return {
    "@type": "MedicalProcedure",
    "@id": `${url}#topic`,
    name: "First gynaecological consultation",
    alternateName: ["First gynaecologist visit"],
    description: "A first consultation covering history, reports, examination when needed, tests and a follow-up plan.",
    url,
  };
}

export function legalPageGraph(doc: { slug: string; title: string; metaDescription: string }): JsonObject {
  const url = abs(doc.slug);
  return pageGraph(
    webpageNode({ url, name: doc.title, description: doc.metaDescription, dateModified: site.legalLastUpdated }),
    breadcrumbNode(url, [{ name: doc.title, url: doc.slug }]),
  );
}
