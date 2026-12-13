"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { img, route } from "@/lib/asset";
import { site, mapsDirectionsUrl } from "@/lib/site-config";
import { bookUrl, waUrl } from "@/lib/whatsapp";
import { clinicStatus, istNow } from "@/lib/hours";
import { Icon } from "./Icon";
import { CareDefs } from "./CareArt";
import { Placeholder } from "./Placeholder";
import { StatusChip } from "./StatusChip";
import { LazyMap } from "./LazyMap";
import { spotHandlers } from "./hooks";
import { RouteDiagram, HospitalMini } from "./VisitArt";
import { H2, Faqs } from "./FirstVisitPage";
import type { IconName } from "@/lib/content";
import { routes, wayfinding, inside, hospitalDoes, access, reasonsForMsg, visitFaqs, areas, whichPlace, beforeYouGo, hospitalStay, moreVisitFaqs } from "@/lib/visit";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}`;

/* ---------- Hero ---------- */
function Hero() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(fullAddress); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <section className="relative overflow-hidden pb-16 pt-8 lg:pb-24 lg:pt-12" aria-labelledby="visit-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(900px 520px at 100% 0%, rgba(0,170,170,.14), transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(244,185,167,.22), transparent 60%)" }} />
      <div className={`${wrap} relative`}>
        <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Visit us</li></ol></nav>
        <div className="mt-10 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow about-rise">Visit us · Dwarka, New Delhi</p>
            <h1 id="visit-title" className="display about-rise mt-6 text-[clamp(3rem,1.6rem+5.6vw,6.2rem)] leading-[0.96]" style={{ ["--d" as string]: "80ms" }}>Two places in Dwarka, <span className="accent">one doctor.</span></h1>
            <p className="about-rise mt-7 max-w-[34rem] text-[1.14rem] leading-relaxed text-ink-2" style={{ ["--d" as string]: "200ms" }}>Evening consultations at Women Care Clinic in Sector 22. Surgery, deliveries and hospital care at Venkateshwar Hospital in Sector 18A. Here is how to reach both, and what to expect when you arrive.</p>
            <div className="about-rise mt-8 rounded-[1.6rem] bg-white p-5 ring-1 ring-line" style={{ ["--d" as string]: "280ms" }}>
              <p className="eyebrow !text-[0.64rem]">Clinic address</p>
              <p className="mt-2 text-[1.08rem] font-semibold leading-snug">{fullAddress}</p>
              <p className="mt-1 text-[0.95rem] text-ink-2">{site.address.landmark}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="pin" size={18} duo="none" />Directions</a>
                <button onClick={copy} className="btn btn-ghost"><Icon name="notes" size={18} duo="none" />{copied ? "Address copied" : "Copy address"}</button>
              </div>
            </div>
            <StatusChip className="about-rise mt-6" />
          </div>
          <div className="relative lg:col-span-6">
            <div className="about-unveil relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[0_50px_90px_-40px_rgba(2,62,62,.55)] sm:aspect-[5/5]">
              <Image src={img("/images/clinic-entrance.jpg")} alt="The entrance of Women Care Clinic at Manish Global Mall" fill priority sizes="(min-width:1024px) 44vw, 90vw" className="object-cover" />
            </div>
            <div className="about-chip absolute -bottom-8 -right-3 w-[44%] overflow-hidden rounded-[1.6rem] ring-[6px] ring-paper shadow-2xl sm:-right-8" style={{ ["--d" as string]: "650ms" }}>
              <div className="relative aspect-[4/3]"><Image src={img("/images/clinic-signboard.jpg")} alt="The Women Care Clinic signboard" fill sizes="240px" className="object-cover object-top" /></div>
            </div>
            <div className="glass-light about-chip absolute -left-3 top-8 rounded-2xl px-4 py-3 shadow-lg" style={{ ["--d" as string]: "800ms" }}>
              <p className="eyebrow !text-[0.6rem]">Look for</p>
              <p className="mt-1 text-[0.95rem] font-semibold">Shop F-10, First Floor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact bento ---------- */
function Contact() {
  const e = site.email;
  const cards: { icon: IconName; h: string; v: string; href: string; ext?: boolean; tone: string }[] = [
    { icon: "whatsapp", h: "WhatsApp", v: "Book or ask a question", href: bookUrl, ext: true, tone: "bg-panel text-white" },
    { icon: "phone", h: "Call the clinic", v: site.phones[0].display, href: `tel:${site.phones[0].tel}`, tone: "bg-white" },
    { icon: "steth", h: "Venkateshwar Hospital", v: site.phones[1].display, href: `tel:${site.phones[1].tel}`, tone: "bg-white" },
    { icon: "chat", h: "Email", v: `${e.user}@${e.host}`, href: `mailto:${e.user}@${e.host}`, tone: "bg-white" },
  ];
  return (
    <section className="pb-24 pt-10 lg:pb-32" aria-labelledby="contact-title">
      <div className={wrap}>
        <h2 id="contact-title" className="sr-only">Contact</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <li key={c.h} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <a href={c.href} target={c.ext ? "_blank" : undefined} rel={c.ext ? "noopener" : undefined} {...spotHandlers(true)} className={`spot tilt group flex h-full min-h-[180px] flex-col justify-between rounded-[1.8rem] p-6 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(2,62,62,.4)] ${c.tone}`}>
                <span className="flex items-center justify-between"><Icon name={c.icon} size={30} duo={i === 0 ? "none" : "teal"} className={i === 0 ? "text-teal-300" : "text-teal-700"} /><Icon name="arrow" size={18} duo="none" className="-rotate-45 opacity-50 transition group-hover:rotate-0 group-hover:opacity-100" /></span>
                <span><span className="block text-[1.05rem] font-semibold">{c.h}</span><span className={`mt-1 block text-[0.96rem] ${i === 0 ? "text-white/70" : "text-ink-2"}`}>{c.v}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-center gap-2 rounded-2xl bg-rose-50 px-5 py-4 text-[0.98rem] text-rose-950 ring-1 ring-rose-200" data-reveal>
          <Icon name="heartbeat" size={20} duo="rose" className="shrink-0 text-rose-700" /><span><b className="font-semibold">Emergency?</b> Call <a className="font-semibold underline" href="tel:108">108</a> or <a className="font-semibold underline" href="tel:112">112</a>, or go straight to Venkateshwar Hospital emergency, Sector 18A, Dwarka.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Hours: week strip with today highlighted ---------- */
function Hours() {
  const [today, setToday] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  useEffect(() => { setToday(istNow().getDay()); setStatus(clinicStatus().text); }, []);
  const days = [1, 2, 3, 4, 5, 6, 0];
  const name = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return (
    <section id="hours" className="scroll-mt-24 bg-panel px-0 py-24 text-white lg:py-32" aria-labelledby="hours-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="hours-title" eyebrow="Clinic hours" a="Evenings," b="six days a week." light />
          <p className="max-w-[24rem] text-[1.04rem] text-white/70" data-reveal>{status || site.hours.displayShort}. Times are India time.</p>
        </div>
        <ol className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {days.map((d, i) => {
            const slot = site.hours.slots.find((s) => s.days.includes(d));
            const isToday = today === d;
            return (
              <li key={d} data-reveal style={{ ["--d" as string]: `${i * 60}ms` }} className={`relative flex min-h-[150px] flex-col justify-between rounded-[1.6rem] p-5 transition ${isToday ? "bg-white text-ink shadow-[0_24px_50px_-20px_rgba(0,0,0,.5)] lg:-translate-y-2" : "bg-white/[.07] ring-1 ring-white/15"}`}>
                <span className="flex items-center justify-between"><span className="font-mono text-[0.8rem] tracking-[0.16em]">{name[d].toUpperCase()}</span>{isToday ? <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[0.68rem] font-semibold text-white">Today</span> : null}</span>
                <span>
                  <span className="display block text-[1.5rem] leading-tight">{d === 0 ? "11:30 to 12:30" : "6:30 to 8:30"}</span>
                  <span className={`text-[0.86rem] ${isToday ? "text-ink-2" : "text-white/60"}`}>{d === 0 ? "am, by appointment" : "pm"}{slot ? "" : " · closed"}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 text-[0.98rem] text-white/70" data-reveal>At Venkateshwar Hospital, Dr. Gupta is listed for walk-in OPD on {site.hospital.opd.walkIn}. Hospital appointments are listed {site.hospital.opd.appointments}. Call <a href={`tel:${site.phones[1].tel}`} className="font-semibold text-white underline underline-offset-4">{site.phones[1].display}</a> or message us on WhatsApp before you go.</p>
      </div>
    </section>
  );
}

/* ---------- Getting here: tabs + schematic + live map ---------- */
function GettingHere() {
  const [k, setK] = useState(0);
  return (
    <section id="directions" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="dir-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="dir-title" eyebrow="Getting here" a="However you" b="travel." />
          <p className="max-w-[28rem] text-[1.04rem] text-ink-2" data-reveal>The clinic sits in the middle of Dwarka, close to two metro stations and the main roads. Choose how you are coming and the map shows the way. Evening traffic builds after 6 pm, so give yourself a little extra time.</p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Ways to travel" className="flex rounded-full bg-white p-1.5 ring-1 ring-line">
              {routes.map((x, i) => <button key={x.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`min-h-[48px] flex-1 rounded-full px-3 text-[0.95rem] font-semibold transition ${k === i ? "bg-panel text-white shadow" : "text-ink-2 hover:text-ink"}`}>{x.label}</button>)}
            </div>
            {routes.map((r, ri) => (
            <div role="tabpanel" key={r.k} hidden={ri !== k} className="about-swap mt-8">
              <h3 className="display text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)] leading-tight">{r.h}</h3>
              <p className="mt-4 text-[1.06rem] leading-relaxed text-ink-2">{r.p}</p>
              <ul className="mt-6 space-y-2.5">{r.tips.map((t, i) => <li key={t} className="about-rise flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 text-[0.98rem] ring-1 ring-line" style={{ ["--d" as string]: `${i * 60}ms` }}><Icon name="arrow" size={16} duo="none" className="mt-1 shrink-0 text-teal-700" />{t}</li>)}</ul>
            </div>
            ))}
          </div>
          <div className="lg:col-span-7" data-reveal="scale">
            <RouteDiagram active={routes[k].k} className="w-full drop-shadow-[0_30px_50px_rgba(2,62,62,.12)]" />
          </div>
        </div>
        <div className="mt-12 border-t border-line pt-8">
          <h3 className="display text-[1.6rem] leading-tight">All route options at a glance</h3>
          <div className="mt-6 grid gap-7 md:grid-cols-3">
            {routes.map((r) => (
              <div key={`${r.k}-summary`}>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent">{r.label}</p>
                <h4 className="mt-1 text-[1.05rem] font-semibold leading-snug">{r.h}</h4>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{r.p}</p>
                <ul className="mt-3 space-y-1.5 text-[0.92rem] leading-relaxed text-ink-2">
                  {r.tips.map((tip) => <li key={tip} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />{tip}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal><LazyMap /></div>
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-[1.8rem] bg-white p-6 ring-1 ring-line" data-reveal>
              <p className="eyebrow !text-[0.64rem]">Share with your driver</p>
              <p className="mt-2 text-[1.05rem] font-semibold">Manish Global Mall, Sector 22, Dwarka</p>
              <p className="text-[0.95rem] text-ink-2">Opposite Mount Carmel School</p>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-primary mt-5 w-full justify-center"><Icon name="pin" size={18} duo="none" />Open in Google Maps</a>
            </div>
            <Placeholder need="Manish Global Mall from the main road" spec="Landscape 3:2, daytime, mall name visible" className="min-h-[200px] flex-1 rounded-[1.8rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Coming from nearby areas ---------- */
function Areas() {
  const [k, setK] = useState(0);
  return (
    <section id="areas" className="scroll-mt-24 pb-24 lg:pb-32" aria-labelledby="areas-title">
      <div className={wrap}>
        <div className="rounded-[2.4rem] bg-white p-7 ring-1 ring-line lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <H2 id="areas-title" eyebrow="Coming from nearby" a="Where are you" b="travelling from?" />
              <div role="tablist" aria-label="Areas" className="mt-8 flex flex-wrap gap-2">
                {areas.map((a, i) => <button key={a.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`min-h-[48px] rounded-full px-5 text-[0.95rem] font-semibold transition ${k === i ? "bg-panel text-white" : "bg-paper ring-1 ring-line hover:ring-teal-400"}`}>{a.name}</button>)}
              </div>
            </div>
            <div className="relative lg:col-span-7">
              {areas.map((a, i) => (
                <div key={a.k} role="tabpanel" hidden={i !== k} className="about-swap relative h-full rounded-[1.8rem] bg-paper p-8">
                  <Icon name="path" size={34} className="text-teal-700" />
                  <h3 className="display mt-5 text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)]">From {a.name}</h3>
                  <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-2">{a.p}</p>
                  <p className="mt-6 text-[0.86rem] text-ink-2">Routes are a guide. Check Google Maps for live traffic before you leave.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 border-t border-line pt-8">
            <h3 className="display text-[1.6rem] leading-tight">Directions from each area at a glance</h3>
            <dl className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
              {areas.map((a) => (
                <div key={`${a.k}-summary`}>
                  <dt className="font-semibold text-ink">{a.name}</dt>
                  <dd className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{a.p}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Which place? ---------- */
function WhichPlace() {
  return (
    <section className="pb-24 lg:pb-32" aria-labelledby="which-title">
      <div className={wrap}>
        <H2 id="which-title" eyebrow="Clinic or hospital?" a="Which place" b="is right for you." className="max-w-[46rem]" />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {([["clinic", "Women Care Clinic", "Sector 22 · evenings", "bg-white ring-1 ring-line", "text-teal-700"], ["hospital", "Venkateshwar Hospital", "Sector 18A · day and night", "bg-panel text-white", "text-teal-300"]] as const).map(([k, h, sub, tone, ic], j) => (
            <div key={k} className={`rounded-[2rem] p-8 lg:p-10 ${tone}`} data-reveal style={{ ["--d" as string]: `${j * 120}ms` }}>
              <p className={`font-mono text-[0.75rem] tracking-[0.16em] ${j ? "text-teal-300" : "text-ink-2"}`}>{sub.toUpperCase()}</p>
              <h3 className="display mt-2 text-[2.2rem]">{h}</h3>
              <ul className="mt-6 space-y-3">{whichPlace[k].map((x) => <li key={x} className="flex items-start gap-3 text-[1.02rem]"><Icon name="check" size={18} duo="none" className={`mt-1 shrink-0 ${ic}`} />{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beforeYouGo.map((b, i) => (
            <li key={b.h} className="rounded-[1.6rem] bg-[#FBF4EC] p-6" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <Icon name={b.icon as IconName} size={26} className="text-[#8A5A1F]" duo="sand" />
              <p className="mt-4 font-semibold">{b.h}</p>
              <p className="mt-1.5 text-[0.96rem] text-ink-2">{b.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Wayfinding: five steps from the road to the door ---------- */
function Wayfinding() {
  const [i, setI] = useState(0);
  const w = wayfinding[i];
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % wayfinding.length), 5200); return () => clearInterval(t); }, [i]);
  return (
    <section id="find" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="find-title">
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="find-title" eyebrow="Inside the mall" a="From the road" b="to our door." />
            <ol className="mt-10 space-y-2">
              {wayfinding.map((x, j) => (
                <li key={x.h}>
                  <button onClick={() => setI(j)} aria-current={i === j} className={`group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl p-4 text-left transition ${i === j ? "bg-paper ring-1 ring-teal-300" : "hover:bg-paper"}`}>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-[0.8rem] transition ${i === j ? "bg-teal-600 text-white" : "ring-1 ring-line-strong"}`}>{j + 1}</span>
                    <span><span className="block font-semibold">{x.h}</span><span className={`block text-[0.95rem] text-ink-2 transition-all ${i === j ? "mt-1 max-h-20 opacity-100" : "max-h-0 opacity-0"}`}>{x.p}</span></span>
                    {i === j ? <span key={i} aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] bg-teal-500" style={{ animation: "fv-bar 5.2s linear forwards" }} /> : null}
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="display text-[1.5rem] leading-tight">Every step at a glance</h3>
              <ol className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-ink-2">
                {wayfinding.map((x, j) => <li key={`${x.h}-summary`} className="flex gap-3"><span className="font-mono text-[0.78rem] text-accent">{String(j + 1).padStart(2, "0")}</span><span><b className="font-semibold text-ink">{x.h}.</b> {x.p}</span></li>)}
              </ol>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.4rem] bg-teal-50 shadow-[0_50px_90px_-50px_rgba(2,62,62,.55)]">
              {wayfinding.map((x, j) => (
                <div key={x.h} className="absolute inset-0 transition-all duration-[900ms]" style={{ opacity: i === j ? 1 : 0, transform: `scale(${i === j ? 1 : 1.05})` }} aria-hidden={i !== j}>
                  {"img" in x && x.img ? <Image src={img(x.img)} alt={"alt" in x ? x.alt : ""} fill sizes="(min-width:1024px) 52vw, 90vw" className="object-cover" /> : <Placeholder need={"need" in x ? x.need : ""} spec={"spec" in x ? x.spec : ""} className="absolute inset-0" />}
                </div>
              ))}
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[0.74rem] tracking-[0.14em] backdrop-blur">STEP {i + 1} OF {wayfinding.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Inside the clinic: mosaic ---------- */
function Inside() {
  return (
    <section className="py-24 lg:py-32" aria-labelledby="inside-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="inside-title" eyebrow="Inside the clinic" a="A calm room," b="a closed door." />
          <ul className="flex flex-wrap gap-2" data-reveal>
            {access.map((a) => <li key={a.h} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.92rem] ring-1 ring-line"><Icon name={a.icon as IconName} size={18} duo="none" className="text-teal-700" /><b className="font-semibold">{a.h}</b><span className="text-ink-2">{a.p}</span></li>)}
          </ul>
        </div>
        <p className="mt-6 max-w-[44rem] text-[1.06rem] leading-relaxed text-ink-2" data-reveal>The clinic is small on purpose. There is a waiting area for family, a private consultation room where you talk with Dr. Gupta, and a separate examination room with a screened couch. Only you, and anyone you choose to bring, are in the room with her.</p>
        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {inside.map((p, i) => (
            <figure key={p.img} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }} className={`group relative overflow-hidden rounded-[1.8rem] bg-teal-50 ${i === 0 ? "col-span-2 row-span-2" : i === 1 ? "row-span-2" : ""}`}>
              <Image src={img(p.img)} alt={p.alt} fill sizes="(min-width:1024px) 40vw, 50vw" className="object-cover transition duration-[1.4s] group-hover:scale-105" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.85rem] font-semibold backdrop-blur">{p.cap}</figcaption>
            </figure>
          ))}
          <Placeholder need="Dr. Gupta's desk with patient leaflets" spec="Square, no patient visible" className="rounded-[1.8rem]" />
        </div>
      </div>
    </section>
  );
}

/* ---------- The hospital ---------- */
function Hospital() {
  return (
    <section id="hospital" className="scroll-mt-24 px-3 py-6 lg:px-4" aria-labelledby="hosp-title">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] px-5 py-20 lg:px-14 lg:py-24" style={{ background: "var(--brand-wash)" }}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <H2 id="hosp-title" eyebrow="For surgery and deliveries" a="Venkateshwar" b="Hospital." />
            <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-relaxed text-ink-2" data-reveal>Dr. Gupta is Associate Director of Obstetrics and Gynaecology here. When you need an operation, a delivery or a hospital stay, your care continues with her at {site.hospital.address}.</p>
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">{hospitalDoes.map((h, i) => <li key={h} className="flex items-center gap-2.5 rounded-xl bg-white/80 px-4 py-3 text-[0.98rem] ring-1 ring-white" data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}><Icon name="check" size={18} duo="none" className="text-teal-700" />{h}</li>)}</ul>
            <dl className="mt-8 space-y-4">{hospitalStay.map((h) => <div key={h.h} className="rounded-2xl bg-white/70 p-5" data-reveal><dt className="font-semibold">{h.h}</dt><dd className="mt-1 text-[0.97rem] text-ink-2">{h.p}</dd></div>)}</dl>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal>
              <a href={`tel:${site.phones[1].tel}`} className="btn btn-primary"><Icon name="phone" size={18} duo="none" />{site.phones[1].display}</a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Venkateshwar Hospital, Sector 18A, Dwarka, New Delhi")}`} target="_blank" rel="noopener" className="btn btn-ghost"><Icon name="pin" size={18} duo="none" />Directions</a>
            </div>
          </div>
          <div className="relative lg:col-span-6" data-reveal="scale">
            <Placeholder need="Venkateshwar Hospital entrance, Sector 18A" spec="Landscape 4:3, building and signage, no patients" className="aspect-[4/3] w-full rounded-[2rem]" />
            <HospitalMini className="absolute -right-4 -top-10 w-40 drop-shadow-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Message composer (opens WhatsApp; nothing is stored) ---------- */
function Composer() {
  const [name, setName] = useState("");
  const [why, setWhy] = useState<string>(reasonsForMsg[0]);
  const [when, setWhen] = useState("Any evening this week");
  const msg = `Hello ${site.doctor.name}, ${name ? `this is ${name}. ` : ""}I would like to book: ${why}. Preferred time: ${when}. Sent from ${site.domain}`;
  return (
    <section id="message" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="msg-title">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <H2 id="msg-title" eyebrow="Book in a minute" a="Write your" b="message." />
          <p className="mt-6 text-[1.06rem] text-ink-2" data-reveal>Fill this in and tap send. WhatsApp opens with your message ready, and the clinic replies with a time. Nothing you type here is saved on this website.</p>
        </div>
        <form className="lg:col-span-7" onSubmit={(e) => { e.preventDefault(); window.open(waUrl(msg), "_blank", "noopener"); }} data-reveal="scale">
          <div className="grid gap-6 rounded-[2.2rem] bg-white p-7 ring-1 ring-line lg:grid-cols-2 lg:p-10">
            <label className="block lg:col-span-2"><span className="text-[0.95rem] font-semibold">Your first name (optional)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" className="mt-2 block min-h-[52px] w-full rounded-2xl bg-paper px-4 text-[1.05rem] ring-1 ring-line outline-none focus:ring-2 focus:ring-teal-500" /></label>
            <fieldset className="lg:col-span-2"><legend className="text-[0.95rem] font-semibold">What is it for?</legend>
              <div className="mt-2 flex flex-wrap gap-2">{reasonsForMsg.map((r) => <button type="button" key={r} aria-pressed={why === r} onClick={() => setWhy(r)} className={`min-h-[46px] rounded-full px-4 text-[0.94rem] transition ${why === r ? "bg-panel text-white" : "bg-paper ring-1 ring-line hover:ring-teal-400"}`}>{r}</button>)}</div></fieldset>
            <label className="block lg:col-span-2"><span className="text-[0.95rem] font-semibold">When suits you?</span>
              <select value={when} onChange={(e) => setWhen(e.target.value)} className="mt-2 block min-h-[52px] w-full rounded-2xl bg-paper px-4 text-[1.05rem] ring-1 ring-line outline-none focus:ring-2 focus:ring-teal-500">
                {["Any evening this week", "Today, if possible", "Tomorrow evening", "This Sunday morning", "Next week"].map((o) => <option key={o}>{o}</option>)}
              </select></label>
            <div className="rounded-2xl bg-[#E7F7EE] p-4 text-[0.95rem] text-[#14532D] lg:col-span-2" aria-live="polite"><p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] opacity-70">Preview</p><p className="mt-1">{msg}</p></div>
            <button type="submit" className="btn btn-primary btn-split justify-between lg:col-span-2">Open WhatsApp <span className="orb"><Icon name="whatsapp" size={18} duo="none" /></span></button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function VisitPage() {
  return (
    <>
      <CareDefs />
      <Hero />
      <Contact />
      <Hours />
      <GettingHere />
      <Areas />
      <WhichPlace />
      <Wayfinding />
      <Inside />
      <Hospital />
      <Composer />
      <Faqs items={[...visitFaqs, ...moreVisitFaqs]} title="Visiting questions," />
    </>
  );
}
