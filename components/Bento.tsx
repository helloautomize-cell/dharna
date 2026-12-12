"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { img } from "@/lib/asset";
import { Icon } from "./Icon";
import { WombSpot } from "./Illustrations";
import { CountUp, spotHandlers, useInView } from "./hooks";
import { services } from "@/lib/content";
import { site } from "@/lib/site-config";
import { clinicStatus, istNow, slotFor } from "@/lib/hours";

/* ---------- 1. Womb explorer ---------- */
const spots = [
  { id: "ovary", label: "Ovaries", x: 16, y: 44, t: "Make eggs and the hormones that run your cycle. PCOS and cysts start here." },
  { id: "tube", label: "Fallopian tubes", x: 84, y: 22, t: "Where egg and sperm meet. Blocked tubes are a common, treatable cause of delay." },
  { id: "lining", label: "Womb lining", x: 50, y: 40, t: "Thickens each month and sheds as a period. Fibroids and polyps can change it." },
  { id: "cervix", label: "Cervix", x: 50, y: 86, t: "The neck of the womb. A Pap smear and HPV test check it for early changes." },
];
function WombExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % spots.length), 3600);
    return () => clearInterval(t);
  }, [auto]);
  const s = spots[active];
  return (
    <div className="relative mt-6">
      <div className="relative mx-auto w-[92%] max-w-[400px]">
        <WombSpot className="w-full" />
        {spots.map((p, i) => (
          <button key={p.id} type="button" onClick={() => { setActive(i); setAuto(false); }} onMouseEnter={() => { setActive(i); setAuto(false); }}
            aria-pressed={active === i} aria-label={p.label}
            className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className={`absolute h-6 w-6 rounded-full ${active === i ? "a-ring bg-rose-400/50" : ""}`} aria-hidden="true" />
            <span className={`relative h-3.5 w-3.5 rounded-full ring-[3px] ring-white transition ${active === i ? "scale-125 bg-rose-700" : "bg-teal-600"}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div key={s.id} className="pop mt-3 rounded-2xl bg-white/90 p-4 shadow-sm ring-1 ring-rose-200" aria-live="polite">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-rose-800">{s.label}</p>
        <p className="mt-1 text-[0.95rem] leading-snug">{s.t}</p>
      </div>
      <p className="mt-3 text-center font-mono text-[0.66rem] uppercase tracking-[0.14em] text-rose-800">Tap a point to explore</p>
    </div>
  );
}

/* ---------- 2. Live clinic clock + week chart ---------- */
const WEEK = [{ d: 1, s: "Mon" }, { d: 2, s: "Tue" }, { d: 3, s: "Wed" }, { d: 4, s: "Thu" }, { d: 5, s: "Fri" }, { d: 6, s: "Sat" }, { d: 0, s: "Sun" }];
const AX0 = 10 * 60, AX1 = 22 * 60;
const m = (t: string) => { const [h, mm] = t.split(":").map(Number); return h * 60 + mm; };
function ClinicClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(istNow()); const t = setInterval(() => setNow(istNow()), 1000); return () => clearInterval(t); }, []);
  const st = now ? clinicStatus() : null;
  const h = now ? now.getHours() % 12 + now.getMinutes() / 60 : 0, mi = now ? now.getMinutes() + now.getSeconds() / 60 : 0, se = now ? now.getSeconds() : 0;
  const wait = st && !st.open && st.minsToOpen > 0 ? `${Math.floor(st.minsToOpen / 60)} h ${st.minsToOpen % 60} min` : null;
  return (
    <>
      <div className="mt-4 flex items-center gap-5">
        <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="var(--color-teal-200)" strokeWidth="2" />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 15} stroke="#8C8C8E" strokeWidth={i % 3 ? 1 : 2} transform={`rotate(${i * 30} 50 50)`} />)}
          <line x1="50" y1="50" x2="50" y2="27" stroke="#414143" strokeWidth="3.5" strokeLinecap="round" style={{ transform: `rotate(${h * 30}deg)`, transformOrigin: "50px 50px" }} />
          <line x1="50" y1="50" x2="50" y2="17" stroke="#414143" strokeWidth="2.2" strokeLinecap="round" style={{ transform: `rotate(${mi * 6}deg)`, transformOrigin: "50px 50px" }} />
          <line x1="50" y1="56" x2="50" y2="14" stroke="#D37B86" strokeWidth="1.2" strokeLinecap="round" style={{ transform: `rotate(${se * 6}deg)`, transformOrigin: "50px 50px", transition: "transform .3s cubic-bezier(.4,2,.6,1)" }} />
          <circle cx="50" cy="50" r="3" fill="#086F6F" />
        </svg>
        <div>
          <p className="flex items-center gap-2 font-semibold"><span className={`h-2.5 w-2.5 rounded-full ${st?.open ? "bg-success pulse-dot" : "bg-rose-500"}`} />{st ? (st.open ? "Open now" : "Closed now") : "Clinic hours"}</p>
          <p className="mt-1 text-[0.92rem] text-ink-2">{st ? st.text.replace(/^Closed now · /, "") : site.hours.displayShort}</p>
          {wait && <p className="mt-1 font-mono text-[0.72rem] text-teal-800">Opens in {wait} · India time</p>}
        </div>
      </div>
      <ul className="mt-5 space-y-1.5" aria-label="Clinic hours by day">
        {WEEK.map(({ d, s }) => {
          const slot = slotFor(d);
          const isToday = now?.getDay() === d;
          return (
            <li key={s} className="group/bar grid grid-cols-[2.6rem_1fr] items-center gap-2 text-[0.82rem]">
              <span className={`font-mono ${isToday ? "font-bold text-accent" : "text-ink-2"}`}>{s}</span>
              <span className="relative h-5 rounded-full bg-charcoal-100">
                {slot && (
                  <span className={`absolute inset-y-0 rounded-full transition-all duration-500 group-hover/bar:bg-teal-600 ${isToday ? "bg-teal-600" : d === 0 ? "bg-rose-300" : "bg-teal-300"}`}
                    style={{ left: `${((m(slot.open) - AX0) / (AX1 - AX0)) * 100}%`, width: `${Math.max(4, ((m(slot.close) - m(slot.open)) / (AX1 - AX0)) * 100)}%` }} />
                )}
                <span className="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[0.72rem] text-white opacity-0 transition group-hover/bar:opacity-100">{slot ? slot.label : "Closed"}</span>
                <span className="sr-only">{slot ? slot.label : "Closed"}</span>
                {isToday && now && m(`${now.getHours()}:${now.getMinutes()}`) >= AX0 && m(`${now.getHours()}:${now.getMinutes()}`) <= AX1 && (
                  <span aria-hidden="true" className="absolute -inset-y-1 w-[2px] rounded bg-rose-600" style={{ left: `${((now.getHours() * 60 + now.getMinutes() - AX0) / (AX1 - AX0)) * 100}%` }} />
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="mt-2 grid grid-cols-[2.6rem_1fr] gap-2 font-mono text-[0.66rem] text-ink-2">
        <span /><span className="flex justify-between"><span>10 am</span><span>1 pm</span><span>4 pm</span><span>7 pm</span><span>10 pm</span></span>
      </div>
    </>
  );
}

/* ---------- 3. Count + ticker ---------- */
function CareTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % services.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative mt-4 h-8 overflow-hidden" aria-hidden="true">
      {services.map((s, k) => (
        <p key={s.slug} className="accent absolute inset-x-0 text-[1.35rem] leading-8 !text-teal-200 transition-all duration-700"
          style={{ transform: `translateY(${(k - i) * 100}%)`, opacity: k === i ? 1 : 0 }}>{s.title}</p>
      ))}
    </div>
  );
}

/* ---------- 4. Journey ---------- */
const journey = [
  ["First visit", "You talk, she listens, and you are examined."],
  ["Tests", "Only the tests that answer a real question."],
  ["The plan", "Options explained. You choose, at your pace."],
  ["Treatment", "Medicines, a procedure or surgery, with the same doctor."],
  ["Follow-up", "Reports reviewed and next steps set, by the same doctor."],
];
function Journey() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!seen || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % journey.length), 2600);
    return () => clearInterval(t);
  }, [seen, auto]);
  return (
    <div ref={ref}>
      <ol className="relative mt-6 grid grid-cols-5 gap-1">
        <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-5 h-[2px] bg-teal-200" />
        <span aria-hidden="true" className="absolute left-[10%] top-5 h-[2px] bg-teal-600 transition-all duration-700" style={{ width: `${(i / (journey.length - 1)) * 80}%` }} />
        {journey.map(([j], k) => (
          <li key={j} className="relative flex flex-col items-center text-center">
            <button type="button" onClick={() => { setI(k); setAuto(false); }} aria-pressed={i === k}
              className={`relative grid h-10 w-10 place-items-center rounded-full font-mono text-[0.75rem] ring-2 transition duration-500 ${k <= i ? "bg-teal-700 text-white ring-teal-700" : "bg-white text-teal-800 ring-teal-300"} ${k === i ? "scale-110" : ""}`}>
              0{k + 1}
              {k === i && <span aria-hidden="true" className="a-ring absolute inset-0 rounded-full ring-2 ring-teal-500" />}
            </button>
            <span className={`mt-3 text-[0.82rem] font-semibold leading-tight sm:text-[0.95rem] ${k === i ? "text-accent" : ""}`}>{j}</span>
          </li>
        ))}
      </ol>
      <p key={i} className="pop mt-6 min-h-[3rem] text-[1rem]"><span className="font-semibold">{journey[i][0]}.</span> <span className="text-ink-2">{journey[i][1]}</span></p>
    </div>
  );
}

/* ---------- 5. Two places ---------- */
const places = [
  { k: "Clinic", name: "Women Care Clinic", where: "F 10, 1st Floor, Manish Global Mall, Sector 22", what: "Evening consultations, check-ups, scans and follow-ups", img: "/images/clinic-entrance.jpg", alt: "Entrance of Women Care Clinic in Manish Global Mall", pin: [30, 40] },
  { k: "Hospital", name: "Venkateshwar Hospital", where: "Sector 18A, Dwarka", what: "Surgery, deliveries, high-risk care and in-patient stays", img: "/images/robotic-console-1.jpg", alt: "Dr. Dharna Gupta at the robotic surgery console at Venkateshwar Hospital", pin: [72, 62] },
];
function TwoPlaces() {
  const [i, setI] = useState(0);
  const p = places[i];
  return (
    <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_1.1fr]">
      <div>
        <div role="tablist" aria-label="Where you will see Dr. Gupta" className="inline-flex rounded-full bg-charcoal-100 p-1">
          {places.map((pl, k) => (
            <button key={pl.k} role="tab" aria-selected={i === k} onClick={() => setI(k)}
              className={`min-h-[40px] rounded-full px-4 text-[0.9rem] font-semibold transition ${i === k ? "bg-white text-accent shadow" : "text-ink-2"}`}>{pl.k}</button>
          ))}
        </div>
        <div key={p.k} className="pop">
          <h3 className="display mt-4 text-[1.45rem]">{p.name}</h3>
          <p className="mt-1 text-[0.92rem] text-ink-2">{p.where}</p>
          <p className="mt-3 text-[0.95rem]">{p.what}</p>
        </div>
        {/* mini route map, decoration only (the real map is in Visit) */}
        <svg viewBox="0 0 100 70" className="mt-4 h-24 w-full" aria-hidden="true">
          <path d="M0 20 H100 M0 48 H100 M22 0 V70 M58 0 V70 M84 0 V70" stroke="var(--color-charcoal-200)" strokeWidth="1.2" />
          <path d="M30 40 C 44 40 50 52 72 62" stroke="#00AAAA" strokeWidth="1.6" fill="none" strokeDasharray="3 3" />
          {places.map((pl, k) => (
            <g key={pl.k}>
              {i === k && <circle cx={pl.pin[0]} cy={pl.pin[1]} r="6" fill="#D37B86" className="a-ring" />}
              <circle cx={pl.pin[0]} cy={pl.pin[1]} r="3.5" fill={i === k ? "#AA5C67" : "#078989"} stroke="#fff" strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      </div>
      <div className="relative min-h-[200px] overflow-hidden rounded-2xl">
        {places.map((pl, k) => (
          <Image key={pl.k} src={img(pl.img)} alt={pl.alt} fill sizes="(min-width:1024px) 22vw, 90vw" className={`object-cover transition duration-700 ${i === k ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------- 6. No rush checklist ---------- */
function NoRush() {
  const [ref, seen] = useInView<HTMLUListElement>({ threshold: 0.5 });
  return (
    <ul ref={ref} className="mt-4 space-y-2.5 text-[0.98rem]">
      {["Questions welcome", "Options explained", "Time to think at home", "Second opinions welcome"].map((t, k) => (
        <li key={t} className="flex items-center gap-2.5">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-teal-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12.5 4.2 4.2L19 7" pathLength={1} className={seen ? "a-draw-once" : ""} style={{ animationDelay: `${k * 350}ms`, strokeDasharray: 1, strokeDashoffset: seen ? undefined : 1 }} />
            </svg>
          </span>{t}
        </li>
      ))}
    </ul>
  );
}

export function Bento() {
  const h = spotHandlers(true);
  return (
    <section className="px-5 pb-20 lg:px-8 lg:pb-28" aria-labelledby="bento-title">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">Why women come here</p>
            <h2 id="bento-title" className="display h2 mt-4">Small clinic. <span className="accent">Serious</span> care.</h2>
          </div>
          <p className="text-ink-2 lg:col-span-5 lg:pb-2" data-reveal style={{ ["--d" as string]: "120ms" }}>
            One doctor sees you at every visit, from the first question to the last follow-up. Your plan is made after she has examined you, never before.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <article {...h} className="spot tilt overflow-hidden rounded-[2rem] bg-rose-50 p-8 lg:col-span-5 lg:row-span-2" data-reveal="scale">
            <p className="eyebrow !text-rose-800">How plans are made</p>
            <p className="display mt-4 text-[1.9rem] leading-[1.15] lg:text-[2.2rem]">Every plan is made by Dr. Gupta, <span className="accent">after</span> she has examined you.</p>
            <WombExplorer />
          </article>

          <article {...h} className="spot tilt rounded-[2rem] bg-white p-7 ring-1 ring-line lg:col-span-4" data-reveal="scale" style={{ ["--d" as string]: "80ms" }}>
            <div className="flex items-center justify-between"><p className="eyebrow">Clinic hours, live</p></div>
            <ClinicClock />
          </article>

          <article {...h} className="spot tilt relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-panel p-7 text-panel-ink on-panel lg:col-span-3" data-reveal="scale" style={{ ["--d" as string]: "160ms" }}>
            <div aria-hidden="true" className="breathe absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-teal-500/35 blur-2xl" />
            <p className="eyebrow">Areas of care</p>
            <div>
              <p className="display mt-3 text-[5rem] leading-none"><CountUp to={services.length} /></p>
              <p className="mt-2 text-[0.98rem] leading-snug text-panel-ink/85">kinds of care, including</p>
              <CareTicker />
            </div>
          </article>

          <article {...h} className="spot tilt rounded-[2rem] bg-paper-2 p-7 lg:col-span-7" data-reveal="scale" style={{ ["--d" as string]: "100ms" }}>
            <div className="flex items-center justify-between"><p className="eyebrow">One doctor, start to finish</p><Icon name="path" size={22} duo="teal" className="text-teal-700" /></div>
            <Journey />
          </article>

          <article {...h} className="spot rounded-[2rem] bg-white p-7 ring-1 ring-line lg:col-span-6" data-reveal="scale">
            <p className="eyebrow">Two places, one doctor</p>
            <TwoPlaces />
          </article>

          <article {...h} className="spot tilt rounded-[2rem] bg-[#F6EEE3] p-7 lg:col-span-3" data-reveal="scale" style={{ ["--d" as string]: "80ms" }}>
            <p className="eyebrow">No rush</p>
            <NoRush />
          </article>

          <article {...h} className="spot tilt flex flex-col justify-between rounded-[2rem] bg-white p-7 ring-1 ring-line lg:col-span-3" data-reveal="scale" style={{ ["--d" as string]: "160ms" }}>
            <div className="flex items-center justify-between"><p className="eyebrow">Registered doctor</p><Icon name="shield" size={24} duo="teal" className="text-teal-700" /></div>
            <div>
              <p className="display mt-4 text-[2.6rem] leading-none tracking-tight"><CountUp to={Number(site.doctor.registration.number)} duration={1800} /></p>
              <p className="mt-2 text-[0.92rem] text-ink-2">{site.doctor.registration.council}, {site.doctor.registration.year}</p>
              <a href="https://www.nmc.org.in/information-desk/indian-medical-register/" target="_blank" rel="noopener" className="link-u mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[0.9rem] font-semibold text-accent">Check the medical register <Icon name="arrow" size={16} duo="none" /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
