"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { img, route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { bookUrl, waUrl } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import { CareDefs } from "./CareArt";
import { Placeholder } from "./Placeholder";
import { StatusChip } from "./StatusChip";
import { spotHandlers } from "./hooks";
import { BagArt, ClipArt } from "./VisitArt";
import type { IconName } from "@/lib/content";
import { checklist, reasons, steps, examTabs, examPromises, questionBank, visitTypes, afterVisit, firstVisitFaqs, glossary } from "@/lib/visit";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const tint = { teal: "bg-teal-50 text-teal-700", rose: "bg-rose-50 text-rose-700", sand: "bg-[#FBF1E4] text-[#8A5A1F]" } as const;
export const H2 = ({ id, eyebrow, a, b, light = false, className = "" }: { id: string; eyebrow: string; a: string; b: string; light?: boolean; className?: string }) => (
  <div className={className} data-reveal>
    <p className={`eyebrow ${light ? "!text-teal-300" : ""}`}>{eyebrow}</p>
    <h2 id={id} className="display mt-4 text-[clamp(2.3rem,1.4rem+3.4vw,4.2rem)] leading-[1.02]">{a} <span className={`accent ${light ? "!text-teal-300" : ""}`}>{b}</span></h2>
  </div>
);

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-8 lg:pb-28 lg:pt-12" aria-labelledby="fv-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(800px 520px at 90% 0%, rgba(244,185,167,.25), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(0,170,170,.12), transparent 60%)" }} />
      <div className={`${wrap} relative`}>
        <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Your first visit</li></ol></nav>
        <div className="mt-10 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow about-rise">A guide for new patients</p>
            <h1 id="fv-title" className="display about-rise mt-6 text-[clamp(3rem,1.6rem+5.6vw,6.2rem)] leading-[0.96]" style={{ ["--d" as string]: "80ms" }}>Your first visit, <span className="accent">without the guesswork.</span></h1>
            <p className="about-rise mt-7 max-w-[34rem] text-[1.14rem] leading-relaxed text-ink-2" style={{ ["--d" as string]: "200ms" }}>Seeing a gynaecologist for the first time, or after a long gap, can feel like a lot. Here is what to bring, what happens in the room, and what you take home, so you can walk in calm.</p>
            <div className="about-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "300ms" }}>
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split">Book your first visit <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
              <a href="#checklist" className="btn btn-ghost">Open the checklist <Icon name="arrow" size={18} duo="none" className="rotate-90" /></a>
            </div>
            <StatusChip className="about-rise mt-8" />
          </div>
          <div className="relative lg:col-span-6">
            <div className="about-unveil relative ml-auto aspect-[5/4] w-[88%] overflow-hidden rounded-[2.5rem] shadow-[0_50px_90px_-40px_rgba(2,62,62,.55)]">
              <Image src={img("/images/clinic-waiting.jpg")} alt="The waiting area at Women Care Clinic" fill priority sizes="(min-width:1024px) 44vw, 90vw" className="object-cover" />
            </div>
            <BagArt className="about-chip absolute -bottom-10 -left-2 w-[46%] max-w-[260px] drop-shadow-xl" />
            <ul className="absolute right-0 top-6 space-y-2.5 sm:-right-4">
              {[["chat", "Time to talk"], ["shield", "Nothing without consent"], ["path", "A clear next step"]].map(([ic, t], i) => (
                <li key={t} className="glass-light about-chip flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[0.9rem] font-semibold shadow-lg" style={{ ["--d" as string]: `${600 + i * 150}ms` }}>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name={ic as IconName} size={18} /></span>{t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Interactive checklist with progress ring ---------- */
function Checklist() {
  const all = checklist.flatMap((g) => g.items.map((i) => i.k));
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem("fv-check") || "[]")); } catch {} }, []);
  const toggle = (k: string) => setDone((d) => { const n = d.includes(k) ? d.filter((x) => x !== k) : [...d, k]; try { localStorage.setItem("fv-check", JSON.stringify(n)); } catch {} return n; });
  const pct = done.length / all.length;
  const C = 2 * Math.PI * 52;
  return (
    <section id="checklist" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="check-title">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <H2 id="check-title" eyebrow="Before you come" a="Your visit" b="checklist." />
              <p className="mt-6 text-[1.06rem] text-ink-2">Tick things off as you get ready. Your ticks stay on this phone or computer, and nobody else sees them.</p>
              <div className="mt-10 flex items-center gap-6">
                <div className="relative h-32 w-32 shrink-0">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" stroke="#E8F0F0" strokeWidth="10" fill="none" />
                    <circle cx="60" cy="60" r="52" stroke="#00AAAA" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} style={{ transition: "stroke-dashoffset .7s cubic-bezier(.2,.7,.2,1)" }} />
                  </svg>
                  <p className="absolute inset-0 grid place-items-center text-center"><span><span className="display block text-[2rem] leading-none">{done.length}</span><span className="text-[0.78rem] text-ink-2">of {all.length}</span></span></p>
                </div>
                <p className="text-[1rem] font-semibold" aria-live="polite">{pct === 1 ? "All set. See you soon." : pct > 0.5 ? "Nearly ready." : pct > 0 ? "Good start." : "Nothing ticked yet."}</p>
              </div>
              <ClipArt className="mt-8 hidden w-40 lg:block" />
              {done.length ? <button onClick={() => { setDone([]); try { localStorage.removeItem("fv-check"); } catch {} }} className="mt-4 text-[0.92rem] font-semibold text-teal-700 underline underline-offset-4">Clear my ticks</button> : null}
            </div>
          </div>
          <div className="space-y-10 lg:col-span-8">
            {checklist.map((g, gi) => (
              <fieldset key={g.group} data-reveal style={{ ["--d" as string]: `${gi * 80}ms` }}>
                <legend className="flex items-center gap-3 text-[1.25rem] font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700"><Icon name={g.icon as IconName} size={22} /></span>{g.group}</legend>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {g.items.map((it) => {
                    const on = done.includes(it.k);
                    return (
                      <li key={it.k}>
                        <label className={`group flex min-h-[88px] cursor-pointer items-start gap-4 rounded-[1.3rem] p-5 ring-1 transition-all duration-300 ${on ? "bg-teal-50 ring-teal-300" : "bg-paper ring-line hover:ring-teal-300"}`}>
                          <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(it.k)} />
                          <span aria-hidden="true" className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-all duration-300 peer-focus-visible:ring-4 peer-focus-visible:ring-teal-200 ${on ? "scale-110 bg-teal-600 text-white" : "bg-white ring-1 ring-line-strong"}`}>
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" style={{ strokeDasharray: 24, strokeDashoffset: on ? 0 : 24, transition: "stroke-dashoffset .35s ease .1s" }} /></svg>
                          </span>
                          <span><span className={`block font-semibold transition ${on ? "text-teal-800" : ""}`}>{it.t}</span><span className="mt-1 block text-[0.94rem] text-ink-2">{it.s}</span></span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reasons ---------- */
function Reasons() {
  return (
    <section className="py-24 lg:py-32" aria-labelledby="why-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="why-title" eyebrow="Not sure whether to come?" a="Common reasons women" b="book a first visit." />
          <p className="max-w-[24rem] text-[1.04rem] text-ink-2" data-reveal>A common symptom is not always a normal one. If something is bothering you, that is reason enough.</p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.h} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <a href={route(r.href)} {...spotHandlers(true)} className="spot tilt group flex h-full flex-col rounded-[1.8rem] bg-white p-7 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(2,62,62,.35)]">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tint[r.tint]}`}><Icon name={r.icon as IconName} size={28} duo={r.tint} /></span>
                <h3 className="display mt-6 text-[1.7rem] leading-tight">{r.h}</h3>
                <p className="mt-2 text-[1rem] text-ink-2">{r.p}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.94rem] font-semibold text-teal-700">Read the guide <Icon name="arrow" size={16} duo="none" className="transition group-hover:translate-x-1" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Step by step: sticky photo that changes as steps scroll ---------- */
function Steps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const Visual = ({ i }: { i: number }) => {
    const s = steps[i];
    return s.img ? <Image src={img(s.img)} alt={s.alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" /> : <Placeholder need="Ultrasound or sample collection at the clinic" spec="Landscape 4:3, equipment only, no patient visible" className="absolute inset-0" />;
  };
  return (
    <section id="steps" className="scroll-mt-24 bg-panel py-24 text-white lg:py-32" aria-labelledby="steps-title">
      <div className={wrap}>
        <H2 id="steps-title" eyebrow="In the clinic" a="What happens," b="step by step." light />
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] bg-teal-900">
                {steps.map((s, i) => (
                  <div key={s.k} className="absolute inset-0 transition-all duration-[900ms]" style={{ opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1 : 1.06})` }}><Visual i={i} /></div>
                ))}
              </div>
              <div className="mt-5 flex gap-2">{steps.map((s, i) => <span key={s.k} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"><span className="block h-full bg-teal-300 transition-all duration-500" style={{ width: i <= active ? "100%" : "0%" }} /></span>)}</div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {steps.map((s, i) => (
              <li key={s.k} data-i={i} ref={(el) => { refs.current[i] = el; }} className="border-t border-white/12 py-10 lg:flex lg:min-h-[60vh] lg:items-center lg:py-0">
                <div className="transition-opacity duration-700 lg:opacity-[var(--o)]" style={{ ["--o" as string]: i === active ? 1 : 0.35 }}>
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-[1.6rem] lg:hidden"><Visual i={i} /></div>
                  <p className="font-mono text-[0.8rem] tracking-[0.16em] text-teal-300">STEP 0{i + 1}</p>
                  <h3 className="display mt-3 text-[clamp(2rem,1.3rem+2vw,3.2rem)] leading-[1.05]">{s.h} <span className="accent !text-teal-300">{s.accent}</span></h3>
                  <p className="mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed text-white/75">{s.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- About the examination ---------- */
function Exam() {
  const [k, setK] = useState(0);
  return (
    <section id="exam" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="exam-title">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="exam-title" eyebrow="About the examination" a="Your body," b="your say." />
            <p className="mt-6 text-[1.06rem] text-ink-2" data-reveal>Many women worry most about this part. Knowing what each check is for makes it easier.</p>
            <ul className="mt-8 space-y-3">
              {examPromises.map((p, i) => (
                <li key={p} className="flex items-start gap-3 text-[1.02rem]" data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name="check" size={16} duo="none" /></span>{p}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7" data-reveal="scale">
            <div className="rounded-[2.2rem] bg-white p-6 ring-1 ring-line lg:p-10">
              <div role="tablist" aria-label="Types of examination" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {examTabs.map((x, i) => (
                  <button key={x.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`min-h-[52px] rounded-2xl px-3 text-[0.95rem] font-semibold transition ${k === i ? "bg-panel text-white shadow-lg" : "bg-paper ring-1 ring-line hover:ring-teal-400"}`}>{x.h}</button>
                ))}
              </div>
              <div role="tabpanel" className="relative mt-8 min-h-[220px] overflow-hidden rounded-[1.6rem] bg-paper p-8">
                <span aria-hidden="true" className="display pointer-events-none absolute -right-3 -top-8 select-none text-[10rem] leading-none text-teal-500/10">0{k + 1}</span>
                {examTabs.map((x, i) => (
                  <div key={x.k} hidden={i !== k} className="about-swap relative">
                    <h3 className="display text-[2rem] leading-tight">{x.h}</h3>
                    <p className="mt-4 max-w-[36rem] text-[1.08rem] leading-relaxed text-ink-2">{x.p}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[0.92rem] text-ink-2">Not every visit needs all, or any, of these. Dr. Gupta will tell you which ones help in your case.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Glossary: words you may hear ---------- */
function Glossary() {
  return (
    <section className="bg-[#FBF4EC] py-24 lg:py-32" aria-labelledby="gl-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="gl-title" eyebrow="Plain English" a="Words you" b="may hear." />
          <p className="max-w-[24rem] text-[1.04rem] text-ink-2" data-reveal>If a word on your report is new to you, it is probably here. If not, just ask.</p>
        </div>
        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {glossary.map((g, i) => (
            <div key={g.t} data-reveal style={{ ["--d" as string]: `${(i % 4) * 70}ms` }} className="group relative overflow-hidden rounded-[1.6rem] bg-white p-6 ring-1 ring-[#EFE4D2] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(138,90,31,.45)]">
              <span aria-hidden="true" className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#F4B9A7]/25 transition-transform duration-700 group-hover:scale-[2.4]" />
              <dt className="display relative text-[1.7rem] leading-none text-teal-800">{g.t}</dt>
              <dd className="relative mt-3 text-[0.98rem] leading-relaxed text-ink-2">{g.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Questions builder ---------- */
function Questions() {
  const topics = Object.keys(questionBank);
  const [topic, setTopic] = useState(topics[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const list = questionBank[topic];
  const toggle = (q: string) => setPicked((p) => (p.includes(q) ? p.filter((x) => x !== q) : [...p, q]));
  const text = `My questions for ${site.doctor.name}:\n` + picked.map((q, i) => `${i + 1}. ${q}`).join("\n");
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <section id="questions" className="scroll-mt-24 bg-white py-24 lg:py-32" aria-labelledby="q-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="q-title" eyebrow="Make the most of it" a="Questions worth" b="asking." />
          <p className="max-w-[26rem] text-[1.04rem] text-ink-2" data-reveal>Pick a topic, tap the questions you want to ask, and keep the list on your phone.</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Topics" className="flex flex-wrap gap-2">
              {topics.map((t) => <button key={t} role="tab" aria-selected={topic === t} onClick={() => setTopic(t)} className={`min-h-[48px] rounded-full px-5 text-[0.95rem] font-semibold transition ${topic === t ? "bg-panel text-white" : "bg-paper ring-1 ring-line hover:ring-teal-400"}`}>{t}</button>)}
            </div>
            <ul key={topic} className="mt-6 space-y-2.5">
              {list.map((q, i) => {
                const on = picked.includes(q);
                return (
                  <li key={q} className="about-rise" style={{ ["--d" as string]: `${i * 50}ms` }}>
                    <button onClick={() => toggle(q)} aria-pressed={on} className={`flex min-h-[60px] w-full items-center justify-between gap-4 rounded-2xl px-5 text-left text-[1.04rem] transition ${on ? "bg-teal-50 ring-1 ring-teal-300" : "bg-paper ring-1 ring-line hover:ring-teal-300"}`}>
                      {q}<span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${on ? "rotate-45 bg-teal-600 text-white" : "ring-1 ring-line-strong"}`}><Icon name="plus" size={16} duo="none" /></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rotate-[1.5deg] rounded-[1.8rem] bg-[#FFFCF6] p-7 shadow-[0_40px_70px_-40px_rgba(2,62,62,.5)] ring-1 ring-[#EFE4D2] transition hover:rotate-0 lg:sticky lg:top-28">
              <div aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-2deg] rounded-sm bg-teal-200/70" />
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-2">My questions</p>
              {picked.length ? (
                <ol className="mt-4 space-y-2.5">{picked.map((q, i) => <li key={q} className="about-swap flex gap-3 border-b border-dashed border-[#E6D9C3] pb-2.5 text-[1rem]"><span className="font-mono text-teal-700">{i + 1}.</span>{q}</li>)}</ol>
              ) : <p className="mt-4 text-[1rem] text-ink-2">Tap a question on the left to add it here.</p>}
              <div className="mt-6 flex flex-wrap gap-2">
                <button onClick={copy} disabled={!picked.length} className="btn btn-ghost disabled:opacity-40"><Icon name="notes" size={18} duo="none" />{copied ? "Copied" : "Copy list"}</button>
                <a href={picked.length ? waUrl(text) : bookUrl} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="whatsapp" size={18} duo="none" />Send to myself</a>
              </div>
              <p className="mt-3 text-[0.8rem] text-ink-2">"Send to myself" opens WhatsApp with the list. Choose your own chat to keep it.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Visit types ---------- */
function Types() {
  const [k, setK] = useState(0);
  return (
    <section id="types" className="scroll-mt-24 py-24 lg:py-32" aria-labelledby="types-title">
      <div className={wrap}>
        <H2 id="types-title" eyebrow="Coming for something specific?" a="A little extra" b="for your visit." className="max-w-[48rem]" />
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div role="tablist" aria-label="Visit types" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:px-0">
            {visitTypes.map((x, i) => (
              <button key={x.k} role="tab" aria-selected={k === i} onClick={() => setK(i)} className={`group flex min-h-[56px] shrink-0 items-center justify-between gap-4 rounded-2xl px-5 text-left text-[1.02rem] font-semibold transition lg:w-full ${k === i ? "bg-white shadow-[0_18px_40px_-24px_rgba(2,62,62,.5)] ring-1 ring-teal-300" : "ring-1 ring-line hover:bg-white"}`}>
                {x.label}<Icon name="arrow" size={16} duo="none" className={`hidden transition lg:block ${k === i ? "translate-x-0 text-teal-700" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
              </button>
            ))}
          </div>
          <div role="tabpanel" className="lg:col-span-8">
            {visitTypes.map((v, vi) => (
            <div key={v.k} hidden={vi !== k} className="about-swap rounded-[2rem] bg-white p-8 ring-1 ring-line lg:p-10">
              <h3 className="display text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)]">{v.h}</h3>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {v.items.map((it, i) => <li key={it} className="about-rise flex items-start gap-3 rounded-2xl bg-paper p-4 text-[1rem]" style={{ ["--d" as string]: `${i * 60}ms` }}><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white font-mono text-[0.75rem] text-teal-700 ring-1 ring-line">{i + 1}</span>{it}</li>)}
              </ul>
              <p className="mt-6 flex items-start gap-3 rounded-2xl bg-rose-50 p-4 text-[0.98rem] text-rose-900"><Icon name="sparkle" size={20} duo="none" className="mt-0.5 shrink-0 text-rose-700" />{v.note}</p>
            </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Family + after the visit ---------- */
function After() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="after-title">
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5" data-reveal="scale">
            <Placeholder need="Two chairs beside the doctor's desk, for you and a family member" spec="Portrait 4:5, warm light, no people in frame" className="aspect-[4/5] w-full rounded-[2.2rem]" />
            <div className="glass-light absolute -right-4 bottom-10 max-w-[15rem] rounded-2xl p-4 shadow-lg">
              <p className="text-[0.95rem] font-semibold">Family is welcome.</p>
              <p className="mt-1 text-[0.88rem] text-ink-2">And you can always ask for a few minutes alone with the doctor.</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <H2 id="after-title" eyebrow="After the visit" a="What you" b="take home." />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {afterVisit.map((a, i) => (
                <li key={a.h} className="rounded-[1.6rem] bg-paper p-6 ring-1 ring-line" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <Icon name={a.icon as IconName} size={28} className="text-teal-700" />
                  <p className="mt-4 text-[1.1rem] font-semibold">{a.h}</p>
                  <p className="mt-1.5 text-[0.98rem] text-ink-2">{a.p}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-4 rounded-[1.6rem] bg-rose-50 p-6 ring-1 ring-rose-200" data-reveal>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-rose-700"><Icon name="heartbeat" size={24} duo="rose" /></span>
              <p className="text-[1rem] text-rose-950"><b className="font-semibold">Something feels wrong after your visit?</b> Heavy bleeding, severe pain, fever or fainting need urgent care. Call 108 or 112, or go to Venkateshwar Hospital emergency, Sector 18A, Dwarka.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faqs({ items, title = "Questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="py-24 lg:py-32" aria-labelledby="faq-title">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4"><H2 id="faq-title" eyebrow="Good to know" a={title} b="answered." /></div>
        <div className="lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line py-2" data-reveal>
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[1.12rem] font-semibold">
                {f.q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-line transition group-open:rotate-45 group-open:bg-teal-700 group-open:text-white"><Icon name="plus" size={18} duo="none" /></span>
              </summary>
              <p className="pb-6 pr-14 text-[1.05rem] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FirstVisitPage() {
  return (
    <>
      <CareDefs />
      <Hero />
      <Checklist />
      <Reasons />
      <Steps />
      <Exam />
      <Glossary />
      <Questions />
      <Types />
      <After />
      <Faqs items={firstVisitFaqs} title="First visit questions," />
    </>
  );
}
