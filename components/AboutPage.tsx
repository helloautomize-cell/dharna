"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { img, route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { bookUrl, askAbout } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import { CareDefs } from "./CareArt";
import { CountUp, spotHandlers, useInView, useReducedMotion } from "./hooks";
import { stationArt, beliefArt, ClinicScene, HospitalScene } from "./AboutArt";
import { credentials, road, beliefs, pillars, alsoSees, approaches, teaching, places, elsewhere, aboutFaqs } from "@/lib/doctor";
import { mapsDirectionsUrl } from "@/lib/site-config";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const tintBg = { teal: "bg-teal-50 text-teal-700", rose: "bg-rose-50 text-rose-700", sand: "bg-[#FBF1E4] text-[#8A5A1F]" } as const;

/* ============ 1. Hero ============ */
function Hero() {
  const ph = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 900);
        ph.current?.style.setProperty("transform", `translate3d(0, ${y * 0.12}px, 0) scale(${1 + y * 0.00008})`);
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [reduce]);

  return (
    <section className="relative overflow-hidden pb-20 pt-8 lg:pb-28 lg:pt-12" aria-labelledby="about-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(900px 520px at 85% 10%, rgba(0,170,170,.12), transparent 60%), radial-gradient(700px 500px at 0% 90%, rgba(244,185,167,.22), transparent 60%)" }} />
      <div className={`${wrap} relative`}>
        <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2">
          <ol className="flex flex-wrap items-center gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">About Dr. Gupta</li></ol>
        </nav>
        <div className="mt-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow about-rise" style={{ ["--d" as string]: "0ms" }}>Obstetrician and gynaecologist · Dwarka, New Delhi</p>
            <h1 id="about-title" className="display about-rise mt-6 text-[clamp(3.1rem,1.6rem+6vw,6.6rem)] leading-[0.95]" style={{ ["--d" as string]: "80ms" }}>
              Dr. Dharna <span className="relative inline-block">Gupta
                <svg aria-hidden="true" viewBox="0 0 300 30" className="about-swoosh absolute -bottom-3 left-0 h-[0.32em] w-full" preserveAspectRatio="none"><path d="M4 22 C80 6 180 4 296 14" stroke="#00AAAA" strokeWidth="5" strokeLinecap="round" fill="none" pathLength={1} /></svg>
              </span>
            </h1>
            <p className="about-rise mt-8 text-[clamp(1.35rem,1rem+1.4vw,2rem)] leading-snug" style={{ ["--d" as string]: "200ms" }}>
              <span className="display">Aapki doctor,</span> <span className="accent">jo samjhaaye, sune, aur saath chale.</span>
            </p>
            <p className="about-rise mt-2 text-[1rem] text-ink-2" style={{ ["--d" as string]: "260ms" }}>Your doctor, who explains, listens and walks with you.</p>
            <p className="about-rise mt-7 max-w-[36rem] text-[1.12rem] leading-relaxed text-ink-2" style={{ ["--d" as string]: "340ms" }}>
              Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital, Dwarka, and founder of Women Care Clinic. For more than 20 years, including training, residency and consultant practice, she has cared for women through pregnancy, surgery and midlife, with one aim: helping women understand their health and make informed decisions.
            </p>
            <div className="about-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "420ms" }}>
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split">Book a consultation <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
              <a href="#story" className="btn btn-ghost">Read her story <Icon name="arrow" size={18} duo="none" className="rotate-90" /></a>
            </div>
            <p className="about-rise mt-8 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ink-2" style={{ ["--d" as string]: "500ms" }}>{site.doctor.degreesShort} · DMC Reg. No. {site.doctor.registration.number}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px] lg:col-span-5 lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] border border-teal-200/70" />
            <div aria-hidden="true" className="absolute -right-4 -top-4 h-40 w-40 rounded-full bg-[#F4B9A7]/40 blur-2xl" />
            <div className="about-unveil relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-teal-100 shadow-[0_50px_90px_-40px_rgba(2,62,62,.6)]">
              <div ref={ph} className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
                <Image src={img("/images/dr-corridor-full.jpg")} alt="Dr. Dharna Gupta in her white coat in a hospital corridor" fill priority sizes="(min-width:1024px) 38vw, 90vw" className="object-cover object-[50%_22%]" />
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-teal-950/45 to-transparent" />
            </div>
            <div className="glass-light about-chip absolute -left-4 top-[14%] rounded-2xl px-4 py-3 shadow-lg sm:-left-10" style={{ ["--d" as string]: "700ms" }}>
              <p className="display text-[2.1rem] leading-none"><CountUp to={site.doctor.experienceYears} />+</p>
              <p className="mt-1 text-[0.8rem] text-ink-2">years in obstetrics<br />and gynaecology</p>
            </div>
            <div className="glass-light about-chip absolute -right-3 top-[52%] max-w-[12rem] rounded-2xl px-4 py-3 shadow-lg sm:-right-8" style={{ ["--d" as string]: "850ms" }}>
              <p className="eyebrow !text-[0.6rem]">Menopause credential</p>
              <p className="mt-1 text-[0.9rem] font-semibold leading-snug">CIMP, Indian Menopause Society</p>
            </div>
            <div className="glass-light about-chip absolute -bottom-6 left-[12%] flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg" style={{ ["--d" as string]: "1000ms" }}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name="shield" size={22} /></span>
              <p className="text-[0.86rem] leading-snug"><b className="font-semibold">Delhi Medical Council</b><br />Reg. No. {site.doctor.registration.number}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 2. Core message: words fill in as you scroll ============ */
function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(1);
  const reduce = useReducedMotion();
  const words = "Helping women understand their health and make informed decisions.".split(" ");
  useEffect(() => {
    if (reduce) { setP(1); return; }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = ref.current?.getBoundingClientRect(); if (!r) return;
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [reduce]);
  return (
    <section className="bg-panel py-24 text-white lg:py-36" aria-label="Her core message">
      <div className={wrap} ref={ref}>
        <p className="eyebrow !text-teal-300">What she is here for</p>
        <p className="display mt-8 max-w-[18ch] text-[clamp(2.4rem,1.2rem+5vw,5.6rem)] leading-[1.02]">
          {words.map((w, i) => {
            const on = p * words.length * 1.15 > i;
            return <span key={i} className="transition-[opacity,color] duration-500" style={{ opacity: on ? 1 : 0.18, color: on && (w === "understand" || w === "informed") ? "#7FDCDB" : undefined }}>{w} </span>;
          })}
        </p>
        <div className="mt-14 grid gap-6 border-t border-white/15 pt-10 text-[1.05rem] text-white/75 md:grid-cols-3">
          <p><b className="block font-semibold text-white">Authority without arrogance.</b> Clear advice from someone who has seen many cases like yours.</p>
          <p><b className="block font-semibold text-white">Clarity without oversimplifying.</b> The full picture, in words you can repeat to your family.</p>
          <p><b className="block font-semibold text-white">Reassurance without hiding anything.</b> Honest about risks, calm about next steps.</p>
        </div>
      </div>
    </section>
  );
}

/* ============ 3. The road to Dwarka: pinned route that draws as you scroll ============ */
const ROUTE = "M190 70 C330 70 430 120 420 200 C410 290 190 250 190 335 C190 420 420 385 420 470 C420 555 190 520 190 600 C190 670 330 700 420 700";
const STOPS: [number, number][] = [[190, 70], [420, 200], [190, 335], [420, 470], [190, 600], [420, 700]];

function Road() {
  const outer = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markRef = useRef<SVGGElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setPinned(mq.matches && !reduce);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [reduce]);

  useEffect(() => {
    if (!pinned) return;
    const path = pathRef.current!; const total = path.getTotalLength();
    // where each stop sits along the path, as a fraction of its length
    const samples = Array.from({ length: 601 }, (_, i) => { const pt = path.getPointAtLength((i / 600) * total); return [pt.x, pt.y]; });
    const fr = STOPS.map(([x, y]) => { let b = 0, bd = 1e9; samples.forEach(([sx, sy], i) => { const d = (sx - x) ** 2 + (sy - y) ** 2; if (d < bd) { bd = d; b = i; } }); return b / 600; });
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = outer.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      const s = p * (STOPS.length - 1);
      const i = Math.min(STOPS.length - 2, Math.floor(s));
      const k = s - i;
      const ease = k < 0.35 ? 0 : k > 0.85 ? 1 : (k - 0.35) / 0.5; // linger at each stop
      const f = fr[i] + (fr[i + 1] - fr[i]) * ease;
      path.style.strokeDashoffset = String(1 - f);
      const pt = path.getPointAtLength(f * total);
      markRef.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      setActive(Math.round(fr.reduce((best, v, j) => (Math.abs(v - f) < Math.abs(fr[best] - f) ? j : best), 0)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [pinned]);

  const Head = (
    <div>
      <p className="eyebrow">Her story</p>
      <h2 id="story-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">The road <span className="accent">to Dwarka.</span></h2>
    </div>
  );

  if (!pinned) {
    return (
      <section id="story" className="scroll-mt-24 py-20" aria-labelledby="story-title">
        <div className={wrap}>
          {Head}
          <ol className="relative mt-12 space-y-10 border-l-2 border-dashed border-teal-300 pl-8">
            {road.map((s) => (
              <li key={s.key} className="relative" data-reveal>
                <span aria-hidden="true" className="absolute -left-[2.6rem] top-1 grid h-8 w-8 place-items-center rounded-full bg-white ring-2 ring-teal-400"><span className="h-2.5 w-2.5 rounded-full bg-teal-500" /></span>
                <div className="flex items-start gap-4">
                  <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0 rounded-2xl bg-teal-50" aria-hidden="true">{stationArt[s.key]}</svg>
                  <div>
                    <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink-2">{s.year} · {s.place}</p>
                    <h3 className="display mt-1 text-[1.7rem] leading-tight">{s.h} <span className="accent">{s.accent}</span></h3>
                  </div>
                </div>
                <p className="mt-3 text-[1.05rem] text-ink-2">{s.p}</p>
                <ul className="mt-3 flex flex-wrap gap-2">{s.chips.map((c) => <li key={c} className="rounded-full bg-white px-3 py-1 text-[0.82rem] ring-1 ring-line">{c}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const s = road[active];
  return (
    <section id="story" ref={outer} className="relative scroll-mt-0" style={{ height: `${road.length * 80 + 40}vh` }} aria-labelledby="story-title">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-60" />
        <div className={`${wrap} relative grid w-full grid-cols-12 items-center gap-8`}>
          <div className="col-span-5">
            {Head}
            <div className="relative mt-10 min-h-[300px]">
              {road.map((r, i) => (
                <article key={r.key} aria-hidden={i !== active} className="absolute inset-0 transition-all duration-700" style={{ opacity: i === active ? 1 : 0, transform: `translateY(${i === active ? 0 : i < active ? -24 : 24}px)`, pointerEvents: i === active ? "auto" : "none" }}>
                  <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-teal-700">{r.year} · {r.place}</p>
                  <h3 className="display mt-3 text-[clamp(2rem,1.2rem+2vw,3rem)] leading-[1.05]">{r.h} <span className="accent">{r.accent}</span></h3>
                  <p className="mt-5 max-w-[32rem] text-[1.1rem] leading-relaxed text-ink-2">{r.p}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">{r.chips.map((c) => <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-[0.85rem] font-medium ring-1 ring-line">{c}</li>)}</ul>
                </article>
              ))}
            </div>
            <ol className="mt-4 flex gap-2" aria-label="Chapters">
              {road.map((r, i) => <li key={r.key} className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-teal-500 transition-all duration-500" style={{ width: i <= active ? "100%" : "0%" }} /></li>)}
            </ol>
            <p className="sr-only" aria-live="polite">{s.year}, {s.place}</p>
          </div>
          <div className="col-span-7">
            <svg viewBox="0 0 600 800" className="mx-auto h-[86vh] max-h-[820px] w-auto" aria-hidden="true">
              <path d={ROUTE} stroke="#fff" strokeWidth="26" strokeLinecap="round" fill="none" />
              <path d={ROUTE} stroke="#D8E6E6" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
              <path ref={pathRef} d={ROUTE} pathLength={1} stroke="#00AAAA" strokeWidth="6" strokeLinecap="round" fill="none" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
              {STOPS.map(([x, y], i) => {
                const key = road[i].key; const on = i <= active; const left = x < 260;
                return (
                  <g key={key} transform={`translate(${x} ${y})`}>
                    <g transform={`translate(${left ? -150 : 40} -55)`} style={{ opacity: on ? 1 : 0.45, transition: "opacity .6s" }}>
                      <rect x="0" y="0" width="110" height="110" rx="28" fill={on ? "#fff" : "#F3F6F6"} stroke={i === active ? "#00AAAA" : "#E3ECEC"} strokeWidth={i === active ? 3 : 1.5} />
                      <g transform="translate(5 5)">{stationArt[key]}</g>
                      <text x="55" y="134" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="12.5" letterSpacing="1.5" fill={on ? "#086F6F" : "#8C8C8E"}>{(key === "today" ? "TODAY" : road[i].place.toUpperCase())}</text>
                    </g>
                    <circle r="11" fill="#fff" stroke={on ? "#00AAAA" : "#C9D6D6"} strokeWidth="4" />
                  </g>
                );
              })}
              <g ref={markRef} transform={`translate(${STOPS[0][0]} ${STOPS[0][1]})`}>
                <circle r="16" fill="#00AAAA" opacity=".18" />
                <circle r="8" fill="#086F6F" stroke="#fff" strokeWidth="3" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 4. What the letters mean ============ */
function Letters() {
  const [open, setOpen] = useState(0);
  const c = credentials[open];
  return (
    <section id="letters" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="letters-title">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Qualifications</p>
            <h2 id="letters-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">What the letters <span className="accent">mean.</span></h2>
            <p className="mt-6 max-w-[30rem] text-[1.1rem] text-ink-2">Seven sets of letters follow her name. Tap each one to see what it stands for and where it was earned.</p>
          </div>
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Qualifications" className="flex flex-wrap gap-2.5" data-reveal>
              {credentials.map((x, i) => (
                <button key={x.k} role="tab" aria-selected={open === i} aria-controls="cred-panel" onClick={() => setOpen(i)}
                  className={`min-h-[52px] rounded-2xl px-5 font-mono text-[1rem] tracking-[0.08em] transition-all duration-300 ${open === i ? "bg-panel text-white shadow-[0_14px_30px_-14px_rgba(2,62,62,.7)] -translate-y-0.5" : "bg-paper ring-1 ring-line hover:ring-teal-400"}`}>{x.k}</button>
              ))}
            </div>
            <div id="cred-panel" role="tabpanel" aria-live="polite" className="relative mt-6 overflow-hidden rounded-[2rem] bg-paper p-8 ring-1 ring-line lg:p-10">
              <span aria-hidden="true" className="display pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] leading-none text-teal-500/10">{c.k}</span>
              <div key={c.k} className="about-swap relative">
                <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-teal-700">{c.k}</p>
                <h3 className="display mt-3 text-[clamp(1.7rem,1.2rem+1.4vw,2.4rem)] leading-tight">{c.full}</h3>
                <p className="mt-4 text-[1.08rem] text-ink-2">{c.what}</p>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.92rem] ring-1 ring-line"><Icon name="pin" size={18} duo="none" className="text-teal-700" />{c.where}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 5. Five beliefs: sticky illustration, beliefs scroll past ============ */
function Beliefs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="beliefs" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="beliefs-title">
      <div className={wrap}>
        <div className="max-w-[46rem]" data-reveal>
          <p className="eyebrow">How she practises</p>
          <h2 id="beliefs-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">Five things she <span className="accent">believes.</span></h2>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[5/4] w-full">
              {beliefArt.map((A, i) => (
                <div key={i} className="absolute inset-0 transition-all duration-700" style={{ opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1 : 0.96})` }}><A /></div>
              ))}
              <p className="absolute -bottom-12 left-0 font-mono text-[0.78rem] tracking-[0.14em] text-ink-2">0{active + 1} / 05</p>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {beliefs.map((b, i) => (
              <li key={i} data-i={i} ref={(el) => { refs.current[i] = el; }} className="border-t border-line py-10 lg:flex lg:min-h-[62vh] lg:items-center lg:py-0">
                <div>
                  <div className="mb-6 aspect-[5/4] w-full max-w-[420px] lg:hidden">{(() => { const A = beliefArt[i]; return <A />; })()}</div>
                  <p className="font-mono text-[0.8rem] tracking-[0.16em] text-teal-700">0{i + 1}</p>
                  <h3 className="display mt-3 text-[clamp(1.8rem,1.2rem+2vw,3rem)] leading-[1.08] transition-colors duration-700" style={{ opacity: i === active ? 1 : 0.38 }}>{b.h}</h3>
                  <p className="mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed text-ink-2">{b.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ============ 6. Areas of special focus ============ */
function Focus() {
  return (
    <section id="focus" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="focus-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Areas of special focus</p>
            <h2 id="focus-title" className="display mt-4 max-w-[16ch] text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">Where she spends <span className="accent">most of her time.</span></h2>
          </div>
          <p className="max-w-[26rem] text-[1.05rem] text-ink-2">Five areas, across every stage of life. Each links to plain-language guides she has reviewed.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <article key={p.key} {...spotHandlers(true)} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}
              className={`spot tilt group relative flex flex-col overflow-hidden rounded-[2rem] bg-paper p-7 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(2,62,62,.35)] lg:p-9 ${i === 0 ? "lg:row-span-2" : ""}`}>
              <span className={`grid h-16 w-16 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tintBg[p.tint]}`}><Icon name={p.icon} size={32} duo={p.tint} /></span>
              <p className="mt-6 font-mono text-[0.74rem] tracking-[0.16em] text-ink-2">0{i + 1}</p>
              <h3 className="display mt-2 text-[clamp(1.6rem,1.2rem+1vw,2.1rem)] leading-tight">{p.h}</h3>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-2">{p.p}</p>
              {i === 0 ? (
                <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.4rem]">
                  <Image src={img("/images/robotic-console-1.jpg")} alt="Dr. Dharna Gupta at the robotic surgery console" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover transition duration-[1.4s] group-hover:scale-105" />
                </div>
              ) : null}
              <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                {p.links.map(([l, h]) => <li key={l}><a href={route(h)} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-[0.9rem] font-medium ring-1 ring-line transition hover:bg-teal-700 hover:text-white">{l}<Icon name="arrow" size={15} duo="none" /></a></li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-teal-50/60 p-7 lg:p-9" data-reveal>
          <p className="eyebrow">She also sees women for</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {alsoSees.map(([l, h]) => <li key={l}><a href={route(h)} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-5 text-[0.95rem] ring-1 ring-line transition hover:ring-teal-500 hover:text-teal-700">{l}</a></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============ 7. In theatre: the right approach ============ */
function Theatre() {
  const [k, setK] = useState(1);
  const a = approaches[k];
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    <section id="surgery" className="scroll-mt-24 px-3 py-6 lg:px-4" aria-labelledby="theatre-title">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-panel px-5 py-20 text-white lg:px-14 lg:py-28">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal-500/15 blur-3xl" />
        <div className="relative grid items-center gap-14 lg:grid-cols-12">
          <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-[520px] lg:col-span-5 lg:h-[560px]">
            <div className="absolute left-0 top-0 h-[78%] w-[78%] overflow-hidden rounded-[2rem] shadow-2xl transition-all duration-[1.2s]" style={{ transform: seen ? "none" : "translateY(40px) rotate(-3deg)", opacity: seen ? 1 : 0 }}>
              <Image src={img("/images/surgery-robotic-team.jpg")} alt="Dr. Dharna Gupta with her surgical team in the operating theatre" fill sizes="(min-width:1024px) 30vw, 70vw" className="object-cover object-[50%_35%]" />
            </div>
            <div className="absolute bottom-0 right-0 h-[48%] w-[56%] overflow-hidden rounded-[1.6rem] ring-[6px] ring-panel shadow-2xl transition-all delay-300 duration-[1.2s]" style={{ transform: seen ? "none" : "translateY(60px) rotate(4deg)", opacity: seen ? 1 : 0 }}>
              <Image src={img("/images/robotic-console-open.jpg")} alt="Dr. Dharna Gupta at an open robotic surgery console" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow !text-teal-300">In the operating theatre</p>
            <h2 id="theatre-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">The right approach, <span className="accent !text-teal-300">not the newest one.</span></h2>
            <p className="mt-6 max-w-[38rem] text-[1.1rem] leading-relaxed text-white/75">Dr. Gupta performs laparoscopic, hysteroscopic and robot-assisted gynaecological surgery at Venkateshwar Hospital, including complex cases such as a large uterus, large fibroids and endometriosis. Many problems need no operation at all. When one is needed, she explains how the options compare for you.</p>
            <div role="tablist" aria-label="Surgical approaches" className="mt-9 flex flex-wrap gap-2">
              {approaches.map((x, i) => (
                <button key={x.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`min-h-[48px] rounded-full px-5 text-[0.95rem] font-medium transition ${k === i ? "bg-white text-panel" : "bg-white/10 text-white hover:bg-white/20"}`}>{x.name}</button>
              ))}
            </div>
            <div role="tabpanel" className="mt-5 rounded-[1.6rem] bg-white/[.07] p-7 ring-1 ring-white/15">
              <div key={a.k} className="about-swap grid gap-6 sm:grid-cols-3">
                <div><p className="eyebrow !text-[0.64rem] !text-teal-300">Cuts</p><p className="mt-2 text-[1.05rem] font-semibold">{a.cut}</p></div>
                <div className="sm:col-span-2"><p className="eyebrow !text-[0.64rem] !text-teal-300">Often considered for</p><p className="mt-2 text-[1.05rem]">{a.when}</p></div>
                <div className="sm:col-span-3 border-t border-white/10 pt-4 text-[0.95rem] text-white/70"><Icon name="clock" size={18} duo="none" className="mr-2 inline text-teal-300" />{a.stay}. Your own plan depends on your condition and health.</div>
              </div>
            </div>
            <p className="mt-6 text-[0.95rem] text-white/60">Benefits and risks depend on individual circumstances. Robot-assisted surgery is one option, not the right choice for everyone.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 8. Teacher and examiner: draggable photo strip ============ */
function Teaching() {
  const strip = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const drag = useRef<{ x: number; s: number } | null>(null);
  const onScroll = () => { const el = strip.current!; setProg(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)); };
  const by = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <section id="teaching" className="scroll-mt-24 overflow-hidden py-24 lg:py-32" aria-labelledby="teach-title">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">Teacher and examiner</p>
            <h2 id="teach-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">She teaches <span className="accent">other doctors, too.</span></h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6" data-reveal>
            {[["notes", "DNB thesis guide", "Guides young doctors through their postgraduate research."], ["check", "DNB examiner", "Practical and viva examiner for the national board exam."], ["chat", "Lectures", "Talks for doctors and multidisciplinary teams."]].map(([ic, h, p]) => (
              <div key={h} className="rounded-[1.4rem] bg-white p-5 ring-1 ring-line">
                <Icon name={ic as "notes"} size={26} className="text-teal-700" />
                <p className="mt-3 font-semibold">{h}</p>
                <p className="mt-1 text-[0.92rem] text-ink-2">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div ref={strip} onScroll={onScroll} tabIndex={0} aria-label="Photos of Dr. Gupta teaching, scroll sideways"
        onPointerDown={(e) => { if (e.pointerType !== "mouse") return; drag.current = { x: e.clientX, s: strip.current!.scrollLeft }; strip.current!.style.scrollSnapType = "none"; }}
        onPointerMove={(e) => { if (drag.current) strip.current!.scrollLeft = drag.current.s - (e.clientX - drag.current.x); }}
        onPointerUp={() => { drag.current = null; strip.current!.style.scrollSnapType = ""; }}
        onPointerLeave={() => { drag.current = null; if (strip.current) strip.current.style.scrollSnapType = ""; }}
        className="no-scrollbar mt-14 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 active:cursor-grabbing lg:px-8">
        <div aria-hidden="true" className="hidden shrink-0 lg:block" style={{ width: "max(0px, calc((100vw - 1320px) / 2 - 1.25rem))" }} />
        {teaching.map((t, i) => (
          <figure key={t.src} className={`group relative shrink-0 snap-start overflow-hidden rounded-[1.8rem] bg-teal-100 ${i % 3 === 0 ? "h-[420px] w-[300px] sm:w-[340px]" : i % 3 === 1 ? "h-[420px] w-[280px] sm:h-[360px] sm:w-[480px] sm:self-end" : "h-[420px] w-[300px]"}`}>
            <Image src={img(t.src)} alt={t.alt} fill sizes="480px" draggable={false} className="object-cover transition duration-[1.2s] group-hover:scale-105" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-white/85 px-4 py-2.5 text-[0.88rem] font-medium backdrop-blur">{t.cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className={`${wrap} mt-6 flex items-center gap-5`}>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-teal-500 transition-[width] duration-200" style={{ width: `${12 + prog * 88}%` }} /></div>
        <button onClick={() => by(-1)} aria-label="Previous photos" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-line-strong transition hover:bg-ink hover:text-white"><Icon name="arrow" size={18} duo="none" className="rotate-180" /></button>
        <button onClick={() => by(1)} aria-label="Next photos" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-line-strong transition hover:bg-ink hover:text-white"><Icon name="arrow" size={18} duo="none" /></button>
      </div>
    </section>
  );
}

/* ============ 9. Two places, one doctor ============ */
function Places() {
  const [k, setK] = useState(0);
  const p = places[k];
  return (
    <section id="where" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="places-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Where she sees you</p>
            <h2 id="places-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">Two places, <span className="accent">one doctor.</span></h2>
          </div>
          <div role="tablist" aria-label="Locations" className="flex rounded-full bg-paper p-1.5 ring-1 ring-line">
            {places.map((x, i) => <button key={x.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`min-h-[48px] rounded-full px-6 text-[0.95rem] font-medium transition ${k === i ? "bg-panel text-white shadow" : "text-ink-2 hover:text-ink"}`}>{x.k === "clinic" ? "The clinic" : "The hospital"}</button>)}
          </div>
        </div>
        <div role="tabpanel" className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div key={p.k + "a"} className="about-swap lg:col-span-6">{p.k === "clinic" ? <ClinicScene className="w-full" /> : <HospitalScene className="w-full" />}</div>
          <div key={p.k + "b"} className="about-swap lg:col-span-6">
            <h3 className="display text-[clamp(2rem,1.4rem+1.6vw,2.8rem)]">{p.name}</h3>
            <p className="mt-3 flex items-start gap-2 text-[1.02rem] text-ink-2"><Icon name="pin" size={20} duo="none" className="mt-0.5 shrink-0 text-teal-700" />{p.where}</p>
            <p className="mt-2 flex items-start gap-2 text-[1.02rem] text-ink-2"><Icon name="clock" size={20} duo="none" className="mt-0.5 shrink-0 text-teal-700" />{p.when}</p>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {p.items.map((it, i) => <li key={it} className="about-rise flex items-center gap-2.5 rounded-xl bg-paper px-4 py-3 text-[0.98rem] ring-1 ring-line" style={{ ["--d" as string]: `${i * 50}ms` }}><Icon name="check" size={18} duo="none" className="text-teal-700" />{it}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.k === "clinic" ? <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-ghost"><Icon name="pin" size={18} duo="none" /> Directions</a> : <a href={`tel:${site.phones[1].tel}`} className="btn btn-ghost"><Icon name="phone" size={18} duo="none" /> Hospital {site.phones[1].display}</a>}
              <a href={askAbout(p.k === "clinic" ? "an appointment at the clinic" : "seeing Dr. Gupta at Venkateshwar Hospital")} target="_blank" rel="noopener" className="btn btn-primary">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ 10. Elsewhere + verify + FAQ ============ */
const brandGlyph: Record<string, React.ReactNode> = {
  YouTube: <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" /><path d="M10 9l5 3-5 3z" fill="#fff" /></svg>,
  Quora: <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.4" fill="none" /><path d="M13 13l6 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>,
  LinkedIn: <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" /><path d="M7 10v7M7 7v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>,
};

function Elsewhere() {
  return (
    <section id="elsewhere" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="else-title">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal>Learn with her</p>
            <h2 id="else-title" className="display mt-4 text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]" data-reveal>Her answers, <span className="accent">beyond the clinic.</span></h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {elsewhere.map((e, i) => (
                <a key={e.name} href={e.url} target="_blank" rel="noopener" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }} className="group flex flex-col rounded-[1.6rem] bg-white p-6 ring-1 ring-line transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(2,62,62,.45)]">
                  <span className={e.name === "YouTube" ? "text-[#C4302B]" : e.name === "LinkedIn" ? "text-[#0A66C2]" : "text-[#A82400]"}>{brandGlyph[e.name]}</span>
                  <p className="mt-4 font-semibold">{e.name}</p>
                  <p className="font-mono text-[0.72rem] text-ink-2">{e.handle}</p>
                  <p className="mt-3 text-[0.93rem] text-ink-2">{e.p}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.92rem] font-semibold text-teal-700">Visit <Icon name="arrow" size={16} duo="none" className="transition group-hover:translate-x-1" /></span>
                </a>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5" data-reveal="scale" aria-label="Registration and credentials">
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-2xl"><Image src={img("/images/dr-headshot.jpg")} alt="" fill sizes="80px" className="object-cover object-top" /></div>
                <div><p className="display text-[1.5rem] leading-tight">{site.doctor.name}</p><p className="text-[0.9rem] text-ink-2">Obstetrician and gynaecologist</p></div>
              </div>
              <dl className="mt-7 divide-y divide-line text-[0.97rem]">
                {[["Registration", `Delhi Medical Council, Reg. No. ${site.doctor.registration.number}`], ["Qualifications", "MBBS, DGO, DNB (Obstetrics and Gynaecology), MNAMS, FMAS, FICOG, CIMP"], ["Hospital", "Associate Director, Obstetrics and Gynaecology, Venkateshwar Hospital, Dwarka"], ["Clinic", `${site.clinicName}, Sector 22, Dwarka`], ["Experience", "DMC since 2005; 20+ years including training and practice"]].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-3"><dt className="eyebrow !text-[0.64rem] pt-1">{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="mt-5 text-[0.85rem] text-ink-2">Information on this page is reviewed by Dr. Gupta. Last reviewed December 2026.</p>
            </div>
          </aside>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)]">About <span className="accent">Dr. Gupta.</span></h2>
          </div>
          <div className="lg:col-span-8">
            {aboutFaqs.map((f) => (
              <details key={f.q} className="group border-b border-line py-2" data-reveal>
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[1.12rem] font-semibold">
                  {f.q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-line transition group-open:rotate-45 group-open:bg-teal-700 group-open:text-white"><Icon name="plus" size={18} duo="none" /></span>
                </summary>
                <p className="pb-6 pr-14 text-[1.05rem] leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <CareDefs />
      <Hero />
      <Manifesto />
      <Road />
      <Letters />
      <Beliefs />
      <Focus />
      <Theatre />
      <Teaching />
      <Places />
      <Elsewhere />
    </>
  );
}
