"use client";
import { useState } from "react";
import { concerns } from "@/lib/content";
import { askAbout } from "@/lib/whatsapp";
import { Icon } from "./Icon";

export function Finder() {
  const [id, setId] = useState(concerns[0].id);
  return (
    <section id="finder" className="relative px-3 py-20 lg:px-4 lg:py-28" aria-labelledby="finder-title">
      <div className="mx-auto max-w-[1320px] rounded-[2.5rem] bg-white px-5 py-12 shadow-[0_30px_80px_-50px_rgba(2,62,62,.35)] ring-1 ring-line/70 lg:px-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">Start here</p>
            <h2 id="finder-title" className="display mt-4 text-[clamp(1.9rem,1.2rem+2.8vw,3.6rem)] leading-[1.12]">
              Right now,{" "}
              <label htmlFor="concern" className="sr-only">Choose what is happening</label>
              <span className="relative inline-block border-b-2 border-dashed border-teal-500 pr-9 align-baseline has-[select:focus-visible]:border-solid">
                <span className="accent" aria-hidden="true">{concerns.find((c) => c.id === id)?.label}</span>
                <select
                  id="concern" value={id} onChange={(e) => setId(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
                >
                  {concerns.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
                <svg aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-teal-700" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
              </span>
              . Here is where to start.
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Or pick a situation">
              {concerns.map((c) => (
                <li key={c.id}>
                  <button
                    type="button" onClick={() => setId(c.id)} aria-pressed={id === c.id}
                    className={`min-h-[44px] rounded-full border px-4 text-[0.92rem] transition ${id === c.id ? "border-teal-700 bg-teal-700 text-white" : "border-line-strong/50 hover:border-teal-700 hover:text-accent"}`}
                  >
                    {c.label.replace(/^(I|we|my) /i, (m) => m.charAt(0).toUpperCase() + m.slice(1))}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5" aria-live="polite">
            {concerns.map((c) => (
              <article key={c.id} hidden={c.id !== id} className="finder-panel relative overflow-hidden rounded-[2rem] bg-paper-2 p-7 lg:p-8">
                <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-rose-100/80 blur-2xl" />
                <p className="eyebrow relative">What usually happens first</p>
                <p className="display relative mt-3 text-[1.45rem] leading-snug">{c.first}</p>
                <ol className="relative mt-6 space-y-3">
                  {c.steps.map((s, i) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white font-mono text-[0.72rem] text-teal-800 ring-1 ring-teal-200">0{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
                <div className="relative mt-7 flex flex-wrap gap-2">
                  {c.links.map((l) => (
                    <a key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-[0.92rem] font-semibold text-accent ring-1 ring-teal-200 hover:ring-teal-600">
                      {l.label} <Icon name="arrow" size={16} duo="none" />
                    </a>
                  ))}
                </div>
                <a href={askAbout(c.topic)} target="_blank" rel="noopener" className="btn btn-primary relative mt-6 w-full justify-center">
                  <Icon name="whatsapp" size={20} duo="none" /> Ask about this on WhatsApp
                </a>
              </article>
            ))}
            <noscript><style>{`.finder-panel[hidden]{display:block!important;margin-top:1rem}`}</style></noscript>
          </div>
        </div>
      </div>
    </section>
  );
}
