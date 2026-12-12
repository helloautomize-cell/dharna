"use client";
import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "./hooks";
import { askAbout } from "@/lib/whatsapp";

const STEP_MS = 7000;

const steps = [
  { key: "listen", tab: "Listen", time: "First 10 to 15 min", h: "You talk. She", accent: "listens.", p: "The first minutes are yours. When it started, what worries you, what you have tried. Nothing is too small or too awkward to say." },
  { key: "look", tab: "Look", time: "If needed, same visit", h: "A careful", accent: "look.", p: "An examination and, where needed, an ultrasound and a few tests. Old reports are read, not repeated, unless something has changed." },
  { key: "plan", tab: "Plan", time: "Before you leave", h: "Options, in plain", accent: "words.", p: "What is happening, what can be done, and what each choice involves. You decide, at your own pace. Questions on WhatsApp are welcome afterwards." },
] as const;

/* Example conversations: tap a topic and the scene re-plays */
const topics = {
  "Irregular periods": { you: ["My periods have been irregular for months.", "Sometimes 45 days apart."], note: ["cycles irregular, ~8 months", "check thyroid, hormones", "pelvic ultrasound"] },
  "Trying to conceive": { you: ["We have been trying for a year.", "Is something wrong?"], note: ["trying 1 year, cycles regular", "both partners to be checked", "ovulation tracking"] },
  "Pregnancy check": { you: ["My test came positive!", "What should I do first?"], note: ["first visit, ~6 weeks", "dating scan, folic acid", "routine blood tests"] },
  "Pelvic pain": { you: ["Periods are very painful.", "Painkillers barely help."], note: ["pain with periods, 2 years", "rule out endometriosis", "ultrasound, then discuss"] },
} as const;
type Topic = keyof typeof topics;

function Listen({ topic, setTopic }: { topic: Topic; setTopic: (t: Topic) => void }) {
  const t = topics[topic];
  return (
    <div className="relative h-full w-full p-5 sm:p-7" key={topic}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pick a reason for your visit">
        {(Object.keys(topics) as Topic[]).map((k) => (
          <button key={k} onClick={() => setTopic(k)} aria-pressed={k === topic}
            className={`min-h-[40px] rounded-full px-3.5 text-[0.82rem] font-semibold transition ${k === topic ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line hover:ring-teal-500"}`}>{k}</button>
        ))}
      </div>
      <div className="mt-5 space-y-2.5">
        {t.you.map((m, i) => (
          <div key={m} className="relative">
            {/* typing dots first, then the bubble */}
            <span className="absolute left-0 top-0 inline-flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 opacity-0 shadow-sm" style={{ animation: `pop-in .3s forwards ${i * 1400}ms, fade-out .2s forwards ${i * 1400 + 900}ms` }} aria-hidden="true">
              {[0, 1, 2].map((d) => <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-2" style={{ animationDelay: `${d * 150}ms` }} />)}
            </span>
            <p className="pop relative inline-block max-w-[80%] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[0.95rem] shadow-md" style={{ ["--d" as string]: `${i * 1400 + 950}ms` }}>&ldquo;{m}&rdquo;</p>
          </div>
        ))}
        <p className="pop ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-teal-700 px-4 py-2.5 text-[0.95rem] text-white shadow-md" style={{ ["--d" as string]: "3000ms" }}>Tell me more. When did it start?</p>
      </div>
      {/* doctor's note writes itself */}
      <div className="pop absolute bottom-5 right-5 w-[58%] max-w-[280px] rotate-[-2deg] rounded-xl bg-[#FFFDF6] p-4 font-mono text-[0.74rem] leading-relaxed text-ink shadow-xl ring-1 ring-line" style={{ ["--d" as string]: "3500ms" }}>
        <p className="text-[0.6rem] uppercase tracking-[0.16em] text-ink-2">Doctor&rsquo;s note · example</p>
        {t.note.map((n, i) => (
          <p key={n} className="write mt-1 overflow-hidden whitespace-nowrap" style={{ ["--d" as string]: `${3900 + i * 700}ms` }}>· {n}</p>
        ))}
        <svg viewBox="0 0 120 14" className="mt-2 h-3 w-24" aria-hidden="true"><path d="M2 10 C20 2 30 14 48 6 S80 2 118 8" pathLength={1} className="a-draw-once" stroke="#BE4C6E" strokeWidth="1.6" fill="none" style={{ animationDelay: "6000ms" }} /></svg>
      </div>
      {/* listening waveform */}
      <div className="absolute bottom-6 left-6 flex h-10 items-end gap-1" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="wave w-1.5 rounded-full bg-teal-500/70" style={{ animationDelay: `${i * 110}ms` }} />
        ))}
      </div>
    </div>
  );
}

const checks = ["Womb lining measured", "Ovaries and follicles seen", "Thyroid and sugar checked", "Old reports reviewed"];

function Look() {
  return (
    <div className="relative grid h-full w-full grid-rows-[1fr_auto] gap-4 p-5 sm:p-7">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#0b2a2a] shadow-inner">
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="us-fan" cx="50%" cy="0%" r="100%"><stop offset="0" stopColor="#7fd6d6" stopOpacity=".45" /><stop offset="1" stopColor="#0b2a2a" stopOpacity="0" /></radialGradient>
            <clipPath id="us-clip"><path d="M200 18 L60 240 A190 190 0 0 0 340 240 Z" /></clipPath>
          </defs>
          <path d="M200 18 L60 240 A190 190 0 0 0 340 240 Z" fill="url(#us-fan)" stroke="#2c6b6b" />
          <g clipPath="url(#us-clip)">
            {/* grain */}
            {Array.from({ length: 40 }).map((_, i) => (
              <circle key={i} cx={80 + ((i * 53) % 240)} cy={50 + ((i * 37) % 190)} r={0.8 + (i % 3) * 0.6} fill="#bfeaea" opacity={0.15 + (i % 4) * 0.08} />
            ))}
            {/* womb outline */}
            <path d="M150 150 C150 110 250 110 250 150 C250 190 222 205 200 205 C178 205 150 190 150 150 Z" fill="none" stroke="#bfeaea" strokeWidth="2" pathLength={1} className="a-draw-once" style={{ animationDelay: "400ms" }} />
            <path d="M170 152 C185 140 215 140 230 152" stroke="#F4B6C6" strokeWidth="3" fill="none" pathLength={1} className="a-draw-once" style={{ animationDelay: "1200ms" }} />
            {/* follicles */}
            {[[110, 120, 10], [122, 140, 7], [292, 125, 9], [280, 146, 6]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#08302f" stroke="#bfeaea" className="pop" style={{ ["--d" as string]: `${1600 + i * 250}ms`, transformBox: "fill-box", transformOrigin: "center" }} />
            ))}
            {/* measurement */}
            <g className="pop" style={{ ["--d" as string]: "2700ms" }}>
              <line x1="150" y1="226" x2="250" y2="226" stroke="#F4B6C6" strokeDasharray="3 3" />
              <circle cx="150" cy="226" r="3" fill="#F4B6C6" /><circle cx="250" cy="226" r="3" fill="#F4B6C6" />
              <text x="200" y="246" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#F4B6C6">7.2 mm · example</text>
            </g>
            {/* sweeping beam */}
            <g className="a-sweep" style={{ transformOrigin: "200px 18px", transformBox: "view-box" }}>
              <path d="M200 18 L186 250 L214 250 Z" fill="#bfeaea" opacity=".14" />
            </g>
          </g>
          <circle cx="200" cy="18" r="6" fill="#00AAAA" className="a-pulse" />
          <text x="16" y="24" fontFamily="monospace" fontSize="10" fill="#7fd6d6">PELVIC SCAN · EXAMPLE</text>
          <g className="a-blink"><circle cx="372" cy="20" r="4" fill="#BE4C6E" /></g>
        </svg>
      </div>
      <ul className="grid grid-cols-2 gap-2">
        {checks.map((c, i) => (
          <li key={c} className="pop flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[0.86rem] shadow-sm ring-1 ring-line" style={{ ["--d" as string]: `${900 + i * 650}ms` }}>
            <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#E8F9F9" /><path d="M6 10.5 L9 13 L14 7" stroke="#086F6F" strokeWidth="2" fill="none" strokeLinecap="round" pathLength={1} className="a-draw-once" style={{ animationDelay: `${1200 + i * 650}ms` }} /></svg>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

const options = [
  { l: "A", t: "Cycle tracking and timing", d: "Track ovulation for 2 to 3 cycles with simple scans. No medicines yet.", c: "#00AAAA" },
  { l: "B", t: "Medicines to help ovulation", d: "Tablets for a few cycles, with scans to see how the ovaries respond.", c: "#BE4C6E" },
  { l: "C", t: "More tests, then IUI if needed", d: "A tube test and semen analysis first. IUI is discussed only if results point to it.", c: "#6B5BA8" },
];

function Plan() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="relative h-full w-full p-5 sm:p-7">
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none">
        {[70, 150, 230].map((y, i) => (
          <path key={y} d={`M70 150 C150 150 150 ${y} 210 ${y}`} stroke={options[i].c} strokeWidth={pick === i ? 3 : 1.6} strokeDasharray={pick === null || pick === i ? undefined : "4 5"} fill="none" pathLength={1} className="a-draw-once" style={{ animationDelay: `${300 + i * 400}ms`, opacity: pick === null || pick === i ? 1 : 0.35, transition: "opacity .4s" }} />
        ))}
      </svg>
      <div className="absolute left-[4%] top-1/2 -translate-y-1/2"><div className="pop relative grid h-24 w-24 place-items-center rounded-full bg-ink text-center text-white shadow-xl">
        <span className="absolute inset-0 rounded-full ring-2 ring-teal-400 a-ring" aria-hidden="true" />
        <span className="font-mono text-[0.62rem] uppercase leading-tight tracking-[0.14em]">You<br />decide</span>
      </div></div>
      <div className="absolute inset-y-0 right-[4%] w-[52%]">
        {options.map((o, i) => (
          <div key={o.l} className="absolute left-0 right-0 -translate-y-1/2" style={{ top: `${[23, 50, 77][i]}%`, zIndex: pick === i ? 2 : 1 }}><div className="pop" style={{ ["--d" as string]: `${900 + i * 400}ms` }}><button onClick={() => setPick(pick === i ? null : i)} aria-expanded={pick === i}
            className={`group w-full rounded-2xl bg-white px-4 py-3 text-left shadow-md ring-1 transition ${pick === i ? "ring-2 scale-[1.03]" : "ring-line hover:-translate-y-0.5"}`}
            style={pick === i ? { ["--tw-ring-color" as string]: o.c } : undefined}>
            <span className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em]" style={{ color: o.c }}>Option {o.l}<span className="text-ink-2">{pick === i ? "−" : "+"}</span></span>
            <span className="mt-0.5 block text-[0.92rem] font-semibold leading-snug">{o.t}</span>
            <span className={`grid text-[0.84rem] text-ink-2 transition-all duration-500 ${pick === i ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><span className="overflow-hidden">{o.d}</span></span>
          </button></div></div>
        ))}
      </div>
      <p className="absolute bottom-3 left-0 right-0 text-center font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-2">Example only · tap an option · every choice explained</p>
    </div>
  );
}

export function ConsultStory() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [topic, setTopic] = useState<Topic>("Irregular periods");
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.35 }, false);
  const reduced = useReducedMotion();
  const playing = auto && inView && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, active]);

  const go = (i: number) => { setActive(i); setAuto(false); };
  const s = steps[active];

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-paper-2/60 py-20 lg:py-28" aria-labelledby="story-title">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-rose-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <p className="eyebrow">Your first visit</p>
          <h2 id="story-title" className="display h2 mt-4">Every story <span className="accent">matters.</span></h2>
          <p className="mt-5 max-w-[30rem] text-[1.05rem] text-ink-2">About 30 to 40 unhurried minutes, in three parts. Tap through, or watch it play.</p>

          <div className="mt-8 space-y-2" role="tablist" aria-label="Consultation steps">
            {steps.map((st, i) => (
              <button key={st.key} role="tab" aria-selected={active === i} onClick={() => go(i)}
                className={`relative block w-full overflow-hidden rounded-2xl px-5 py-4 text-left transition ${active === i ? "bg-white shadow-[0_20px_50px_-30px_rgba(2,62,62,.5)] ring-1 ring-line" : "hover:bg-white/60"}`}>
                <span className="flex items-baseline justify-between gap-4">
                  <span className="flex items-baseline gap-3">
                    <span className={`font-mono text-[0.78rem] ${active === i ? "text-accent" : "text-ink-2"}`}>0{i + 1}</span>
                    <span className="display text-[1.5rem] leading-none">{st.tab}</span>
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-2">{st.time}</span>
                </span>
                {active === i && (
                  <span className="mt-3 block">
                    <span className="pop block text-[1.15rem] font-semibold leading-snug">{st.h} <span className="accent">{st.accent}</span></span>
                    <span className="pop mt-1.5 block text-[0.98rem] text-ink-2" style={{ ["--d" as string]: "120ms" }}>{st.p}</span>
                  </span>
                )}
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-line/60" aria-hidden="true">
                  {active === i && <span key={`${active}-${playing}`} className="block h-full origin-left bg-teal-600" style={playing ? { animation: `fill-x ${STEP_MS}ms linear forwards` } : { transform: "scaleX(1)" }} />}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={askAbout("a first consultation")} className="btn btn-primary">Book a first visit</a>
            <button onClick={() => setAuto((a) => !a)} className="min-h-[48px] font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink-2 hover:text-ink">{auto ? "❚❚ Pause" : "▶ Play"}</button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto h-[600px] w-full max-w-[620px] sm:h-auto sm:aspect-[6/5] overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-white to-rose-50 shadow-[0_40px_90px_-50px_rgba(2,62,62,.55)] ring-1 ring-line sm:aspect-[6/5]">
            <div className="absolute left-5 top-4 z-10 flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-rose-500 a-blink" /> Step 0{active + 1} · {s.tab}
            </div>
            <div key={active} className="absolute inset-0 pt-8" role="tabpanel" aria-label={s.tab}>
              {s.key === "listen" && <Listen topic={topic} setTopic={(t) => { setTopic(t); setAuto(false); }} />}
              {s.key === "look" && <Look />}
              {s.key === "plan" && <Plan />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
