"use client";
import { useEffect, useState } from "react";
import { useInView } from "./hooks";
import { chapters } from "@/lib/content";
import { chapterScenes, ChapterDefs } from "./ChapterArt";
import { Icon } from "./Icon";

export function Chapters() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.4 }, false);
  useEffect(() => {
    if (!auto || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % chapters.length), 7000);
    return () => clearTimeout(t);
  }, [i, auto, seen]);
  const onKey = (e: React.KeyboardEvent) => {
    setAuto(false);
    if (e.key === "ArrowRight") setI((v) => (v + 1) % chapters.length);
    if (e.key === "ArrowLeft") setI((v) => (v - 1 + chapters.length) % chapters.length);
  };
  return (
    <section id="chapters" className="px-3 py-6 lg:px-4" aria-labelledby="chapters-title">
      <ChapterDefs />
      <div ref={ref} className="on-panel relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-panel text-panel-ink">
        <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 60% at 20% 30%, rgba(0,170,170,.35), transparent 70%), radial-gradient(40% 50% at 90% 90%, rgba(211,123,134,.25), transparent 70%)" }} />
        <div className="relative px-5 pt-16 pb-8 lg:px-14 lg:pt-20">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow">Inside a woman&rsquo;s health</p>
              <h2 id="chapters-title" className="display h2 mt-4">A life, in six <span className="accent">chapters.</span></h2>
            </div>
            <p className="text-panel-ink/80 lg:col-span-5 lg:pb-2" data-reveal>
              The body changes across a lifetime, and so does the care it needs. Watch each chapter, or pick one to see what happens and where Dr. Gupta can help.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* illustration */}
            <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:col-span-6 lg:max-w-[520px]">
              {chapters.map((c, idx) => {
                const Art = chapterScenes[c.id as keyof typeof chapterScenes];
                const on = i === idx;
                return (
                  <div key={c.id} className="frame absolute inset-0" data-active={on} aria-hidden={!on}>
                    {on && <Art />}
                    {/* leader lines */}
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                      {c.pills.map((p, k) => (
                        <line key={p.text} x1={p.ax} y1={p.ay} x2={p.x + 3} y2={p.y + 4} stroke="rgba(244,251,251,.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="3 3"
                          pathLength={1} className={on ? "a-draw-once" : ""} style={{ animationDelay: `${300 + k * 200}ms` }} />
                      ))}
                    </svg>
                    {c.pills.map((p, k) => (
                      <span key={p.text}>
                        <span aria-hidden="true" className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-teal-400/40" style={{ left: `${p.ax}%`, top: `${p.ay}%` }} />
                        <span className={`glass absolute flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.78rem] text-white sm:text-[0.86rem] ${on ? "pop" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%`, ["--d" as string]: `${500 + k * 200}ms` }}>
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />{p.text}
                        </span>
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>

            {/* text */}
            <div className="relative min-h-[360px] lg:col-span-6">
              {chapters.map((c, idx) => (
                <div key={c.id} id={`chapter-${c.id}`} role="tabpanel" aria-labelledby={`tab-${c.id}`} aria-hidden={i !== idx || undefined} className="frame absolute inset-0" data-active={i === idx}>
                  <p className="eyebrow">{c.eyebrow}</p>
                  <h3 className={`display mt-4 text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)] leading-[1.05] ${i === idx ? "pop" : ""}`} style={{ ["--d" as string]: "120ms" }}>{c.heading} <span className="accent">{c.accent}</span></h3>
                  <p className={`mt-5 max-w-[32rem] text-[1.08rem] leading-relaxed text-panel-ink/85 ${i === idx ? "pop" : ""}`} style={{ ["--d" as string]: "240ms" }}>{c.body}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {c.links.map((l) => (
                      <a key={l.href} href={l.href} tabIndex={i === idx ? 0 : -1} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-4 text-[0.95rem] hover:border-teal-300 hover:text-teal-200">
                        {l.label} <Icon name="arrow" size={16} duo="none" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* chapter tab bar */}
        <div className="relative border-t border-white/10 px-3 lg:px-10">
          <div role="tablist" aria-label="Chapters" onKeyDown={onKey} className="flex snap-x gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {chapters.map((c, idx) => (
              <button
                key={c.id} id={`tab-${c.id}`} role="tab" aria-selected={i === idx} aria-controls={`chapter-${c.id}`} tabIndex={i === idx ? 0 : -1}
                onClick={() => { setI(idx); setAuto(false); }}
                className={`relative min-h-[52px] shrink-0 snap-start rounded-full px-5 text-[0.95rem] transition lg:flex-1 ${i === idx ? "bg-white text-panel" : "text-panel-ink/75 hover:text-white"}`}
              >
                <span className={`mr-2 font-mono text-[0.7rem] ${i === idx ? "text-teal-800" : "text-panel-ink/85"}`}>0{idx + 1}</span>{c.tab}
                {i === idx && auto && seen && <span aria-hidden="true" key={`bar-${i}`} className="absolute inset-x-5 bottom-1.5 h-[2px] origin-left rounded bg-teal-500" style={{ animation: "fill-x 7s linear forwards" }} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <noscript><style>{`#chapters .frame{position:relative!important;opacity:1!important}`}</style></noscript>
    </section>
  );
}
