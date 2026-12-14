import Image from "next/image";
import { img, route } from "@/lib/asset";
import { legalDocs } from "@/lib/legal";
import { Icon } from "./Icon";
import { MotherChildLine } from "./Illustrations";
import { StatusChip } from "./StatusChip";
import { LazyMap } from "./LazyMap";
import { faqs, type IconName } from "@/lib/content";
import { site, mapsDirectionsUrl } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";

const visitSteps: { icon: IconName; h: string; t: string }[] = [
  { icon: "whatsapp", h: "Message", t: "Tap Book. WhatsApp opens with your request written. Press Send." },
  { icon: "calendar", h: "Confirm", t: "The clinic replies with a time, by WhatsApp or phone." },
  { icon: "notes", h: "Bring", t: "Old reports, scans, medicines, and the date of your last period." },
  { icon: "chat", h: "Talk", t: "Time to talk with Dr. Gupta, then an examination if needed." },
  { icon: "path", h: "Next step", t: "You leave knowing what happens next, and how to ask a question later." },
];

export function FirstVisit() {
  return (
    <section id="first-visit" className="bg-paper-2/70 px-5 py-20 lg:px-8 lg:py-28" aria-labelledby="visit-steps-title">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center" data-reveal>
          <p className="eyebrow">Before you come</p>
          <h2 id="visit-steps-title" className="display h2 mx-auto mt-4 max-w-[16ch]">Five calm steps to your <span className="accent">first visit.</span></h2>
        </div>
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <svg aria-hidden="true" className="absolute left-0 right-0 top-9 hidden h-8 w-full lg:block" viewBox="0 0 1000 30" preserveAspectRatio="none" data-draw>
            <path d="M40 15 C140 -5 160 35 260 15 S420 -5 500 15 S660 35 740 15 S900 -5 960 15" stroke="#00AAAA" strokeWidth="1.5" strokeDasharray="4 7" fill="none" style={{ ["--len" as string]: 1100 }} />
          </svg>
          {visitSteps.map((s, i) => (
            <li key={s.h} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center" data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
              <span className={`relative grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-[1.6rem] bg-white shadow-[0_20px_40px_-25px_rgba(2,62,62,.5)] ring-1 ring-line ${i % 2 ? "text-rose-700" : "text-teal-700"}`}>
                <Icon name={s.icon} size={32} duo={i % 2 ? "rose" : "teal"} />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-[0.7rem] text-white">{i + 1}</span>
              </span>
              <div>
                <h3 className="display text-[1.45rem] lg:mt-5">{s.h}</h3>
                <p className="mt-1.5 text-[0.96rem] leading-relaxed text-ink-2">{s.t}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="px-5 py-20 lg:px-8 lg:py-28" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="display h2 mt-4">Before you <span className="accent">book.</span></h2>
          <dl className="mt-10 space-y-5 text-[0.98rem]">
            <div><dt className="eyebrow !text-[0.66rem]">Clinic</dt><dd className="mt-1">{site.address.line1}, {site.address.line2}, {site.address.city} {site.address.postcode}</dd></div>
            <div><dt className="eyebrow !text-[0.66rem]">Hours</dt><dd className="mt-1">{site.hours.display}</dd></div>
            <div><dt className="eyebrow !text-[0.66rem]">Phone and WhatsApp</dt><dd className="mt-1"><a className="link-u font-semibold text-accent" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a></dd></div>
            <div><dt className="eyebrow !text-[0.66rem]">Emergency</dt><dd className="mt-1">Call <a className="font-semibold text-alert" href="tel:108">108</a> or <a className="font-semibold text-alert" href="tel:112">112</a></dd></div>
          </dl>
        </div>
        <div className="lg:col-span-8">
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-2" open={i === 0}>
                <summary className="flex min-h-[64px] items-center justify-between gap-6 py-3">
                  <h3 className="display text-[1.3rem] leading-snug lg:text-[1.55rem]">{f.q}</h3>
                  <span className="faq-plus grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-800 transition-transform duration-300"><Icon name="plus" size={20} duo="none" /></span>
                </summary>
                <p className="max-w-[44rem] pb-5 text-[1.02rem] leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-3 text-[0.92rem] text-ink-2">
            <Image src={img("/images/dr-headshot.jpg")} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
            Medically reviewed by {site.doctor.name}, {site.doctor.registration.council} reg. no. {site.doctor.registration.number} · Last reviewed 11 December 2026
          </p>
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="px-3 py-6 lg:px-4" aria-labelledby="cta-title">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] px-5 py-16 lg:px-14 lg:py-24" style={{ background: "var(--brand-wash)" }}>
        <MotherChildLine className="pointer-events-none absolute -bottom-16 right-[34%] hidden w-[300px] opacity-40 xl:block" />
        <div className="relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">When you are ready</p>
            <h2 id="cta-title" className="display mt-4 text-[clamp(2.6rem,1.4rem+5vw,5.4rem)] leading-[1]">Start with a <span className="accent">conversation.</span></h2>
            <p className="mt-6 max-w-[32rem] text-[1.1rem] text-ink-2">Your next step can be a small one. Send a message, ask a question, or book a time that suits you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split">Book on WhatsApp <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
              <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost"><Icon name="phone" size={18} duo="none" /> Call the clinic</a>
            </div>
          </div>
          {/* consultation pass */}
          <div className="lg:col-span-5" data-reveal="scale">
            <div className="relative mx-auto max-w-[400px] rotate-[2deg] transition duration-700 hover:rotate-0">
              <div className="rounded-[1.8rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(2,62,62,.55)]">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-2">Consultation pass</p>
                  <Icon name="sparkle" size={22} duo="rose" className="text-rose-700" />
                </div>
                <p className="display mt-4 text-[1.7rem] leading-tight">{site.doctor.name}</p>
                <p className="text-[0.9rem] text-ink-2">{site.clinicName}</p>
                <StatusChip className="mt-5 !text-[0.8rem]" />
              </div>
              {/* perforation */}
              <div aria-hidden="true" className="relative mx-6 h-0 border-t-2 border-dashed border-line" />
              <div className="rounded-[1.8rem] bg-white p-7 pt-5 shadow-[0_40px_80px_-40px_rgba(2,62,62,.55)]">
                <dl className="grid grid-cols-2 gap-4 text-[0.9rem]">
                  <div><dt className="eyebrow !text-[0.6rem]">Where</dt><dd className="mt-1 font-semibold">Sector 22, Dwarka</dd></div>
                  <div><dt className="eyebrow !text-[0.6rem]">When</dt><dd className="mt-1 font-semibold">6:30 to 8:30 pm</dd></div>
                  <div><dt className="eyebrow !text-[0.6rem]">Days</dt><dd className="mt-1 font-semibold">Mon to Sat, plus Sun by appt.</dd></div>
                  <div><dt className="eyebrow !text-[0.6rem]">Bring</dt><dd className="mt-1 font-semibold">Old reports</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" className="px-5 py-20 lg:px-8 lg:py-28" aria-labelledby="visit-title">
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow">Find us</p>
          <h2 id="visit-title" className="display mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] leading-[1.08]">
            {site.address.line1}, <span className="accent">{site.address.line2}</span>
          </h2>
          <p className="mt-4 text-ink-2">{site.address.city} {site.address.postcode} · {site.address.landmark}</p>
          <StatusChip className="mt-6" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="pin" size={18} duo="none" /> Get directions</a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost"><Icon name="phone" size={18} duo="none" /> Call</a>
          </div>
          <div className="mt-10 rounded-2xl bg-white p-5 ring-1 ring-line">
            <p className="eyebrow !text-[0.66rem]">Surgery and deliveries</p>
            <p className="mt-1 font-semibold">{site.hospital.name}, {site.hospital.address}</p>
            <a href={`tel:${site.phones[1].tel}`} className="link-u text-[0.95rem] text-accent">{site.phones[1].display}</a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <LazyMap />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const e = site.email;
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 lg:px-8">
        <p className="display max-w-[24ch] text-[clamp(1.8rem,1.2rem+2.2vw,3rem)] leading-[1.1]">
          Good care starts with an <span className="accent">honest</span> conversation.
        </p>
        <div className="mt-14 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={img("/images/logo.jpg")} alt={`${site.doctor.name}, ${site.clinicName}`} width={2310} height={832} className="h-12 w-auto mix-blend-multiply" />
            <address className="mt-5 not-italic text-[0.96rem] leading-relaxed text-ink-2">
              {site.address.line1}<br />{site.address.line2}, {site.address.city} {site.address.postcode}<br />{site.address.landmark}
            </address>
            <p className="mt-3 text-[0.96rem] text-ink-2">{site.hours.display}</p>
            <p className="mt-3 text-[0.96rem]">
              <a className="link-u text-accent" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a><br />
              <span className="text-ink-2">{e.user}<span aria-hidden="true">&#8203;</span>&#64;{e.host}</span>
            </p>
            <a className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent" href={mapsDirectionsUrl} target="_blank" rel="noopener"><Icon name="pin" size={18} duo="none" /> See us on Google Maps</a>
          </div>
          <nav aria-label="Care" className="lg:col-span-3">
            <p className="eyebrow">Care</p>
            <ul className="mt-4 space-y-2 text-[0.96rem]">
              {[["All areas of care", "/services/"], ["Fertility care", "/services/infertility-treatment-in-delhi/"], ["High-risk pregnancy", "/services/high-risk-pregnancy-specialist-in-dwarka/"], ["Fibroids and heavy bleeding", "/services/fibroids-treatment-delhi/"], ["Endometriosis and pelvic pain", "/services/endometriosis-treatment-delhi/"], ["Robot-assisted surgery", "/services/robotic-surgery-delhi/"], ["Menopause", "/services/womens-health-specialist-in-dwarka-delhi/"]].map(([l, h]) => (
                <li key={h}><a className="link-u" href={route(h)}>{l}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Patient information" className="lg:col-span-2">
            <p className="eyebrow">Patients</p>
            <ul className="mt-4 space-y-2 text-[0.96rem]">
              {[["About Dr. Gupta", "/about-us/"], ["Your first visit", "/first-visit/"], ["Visit us", "/contact/"], ["Questions", "/faq/"], ["Answers", "/answers/"], ["Health notes", "/blog/"]].map(([l, h]) => <li key={h}><a className="link-u" href={route(h)}>{l}</a></li>)}
            </ul>
          </nav>
          <nav aria-label="Legal" className="lg:col-span-3">
            <p className="eyebrow">Legal</p>
            <ul className="mt-4 space-y-2 text-[0.96rem]">
              {legalDocs.map((d) => <li key={d.slug}><a className="link-u" href={route(d.slug)}>{d.title}</a></li>)}
              <li><a className="link-u" href={route("/privacy-policy/#cookies")}>Cookies</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 rounded-2xl bg-paper p-5 text-[0.92rem] ring-1 ring-line">
          <p className="font-semibold">Sex determination and sex selection are not done at this centre. They are punishable under the PC&amp;PNDT Act, 1994.</p>
          <p lang="hi" className="mt-1 text-ink-2">इस केंद्र पर भ्रूण के लिंग की जाँच और लिंग चयन नहीं किया जाता। यह पीसी एवं पीएनडीटी अधिनियम, 1994 के अंतर्गत दंडनीय अपराध है।</p>
          <p className="mt-2 text-[0.85rem] text-ink-2">PC&amp;PNDT registration <span className="confirm">CONFIRM</span> · ART Act registration <span className="confirm">CONFIRM</span></p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line py-6 text-[0.875rem] text-ink-2 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {site.clinicName}, {site.doctor.name}. Information on this site is for education and does not replace a consultation.</p>
          <p>
            Powered by{" "}
            <a href={site.agency.url} target="_blank" rel="noopener" className="inline-flex min-h-[48px] items-center font-semibold text-ink underline underline-offset-4 lg:min-h-0">{site.agency.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
