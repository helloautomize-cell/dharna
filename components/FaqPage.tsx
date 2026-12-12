"use client";
import { useMemo, useState } from "react";
import { route } from "@/lib/asset";
import { bookUrl, waUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site-config";
import type { FaqItem } from "@/lib/faq";
import { categoryAnchor, questionAnchor } from "@/lib/ids";
import type { IconName } from "@/lib/content";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const norm = (s: string) => s.toLowerCase().normalize("NFKD");

/* Static illustration: a speech bubble stack with a question and an answer card. No motion. */
function BubbleArt() {
  return (
    <svg viewBox="0 0 420 340" className="mx-auto w-full max-w-[440px]" aria-hidden="true">
      <defs>
        <linearGradient id="fq-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F3EEE9" /></linearGradient>
        <radialGradient id="fq-t" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#7CD3D2" /><stop offset=".6" stopColor="#138E8E" /><stop offset="1" stopColor="#045757" /></radialGradient>
        <radialGradient id="fq-r" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#FFF6F7" /><stop offset=".6" stopColor="#F8C9CF" /><stop offset="1" stopColor="#E29AA4" /></radialGradient>
        <filter id="fq-ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#023E3E" floodOpacity=".16" /></filter>
      </defs>
      <circle cx="330" cy="60" r="62" fill="#FAD3D8" opacity=".45" /><circle cx="70" cy="280" r="48" fill="#BFEAE9" opacity=".5" />
      <g filter="url(#fq-ds)">
        <path d="M70 60 H250 a24 24 0 0 1 24 24 V150 a24 24 0 0 1 -24 24 H120 L86 204 V174 H70 a24 24 0 0 1 -24 -24 V84 a24 24 0 0 1 24 -24 Z" fill="url(#fq-r)" />
        <text x="160" y="140" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="78" fill="#fff">?</text>
      </g>
      <g filter="url(#fq-ds)">
        <path d="M168 168 H352 a24 24 0 0 1 24 24 V268 a24 24 0 0 1 -24 24 H340 V320 L308 292 H168 a24 24 0 0 1 -24 -24 V192 a24 24 0 0 1 24 -24 Z" fill="url(#fq-w)" />
        <rect x="174" y="198" width="120" height="10" rx="5" fill="#414143" opacity=".75" />
        {[222, 240, 258].map((y, i) => <rect key={y} x="174" y={y} width={i === 2 ? 110 : 168} height="7" rx="3.5" fill="#D9D2CB" />)}
        <circle cx="336" cy="203" r="15" fill="url(#fq-t)" />
        <path d="M329 203 l5 5 l9 -10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function FaqPage({ items, cats }: { items: FaqItem[]; cats: { k: string; icon: IconName; line: string }[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
  const hits = useMemo(
    () => items.filter((f) => (cat === "All" || f.cat === cat) && words.every((w) => norm(f.q + " " + f.a).includes(w))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, cat, q],
  );
  const groups = cats.map((c) => ({ ...c, list: hits.filter((f) => f.cat === c.k) })).filter((g) => g.list.length);

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-8 lg:pb-20 lg:pt-12" aria-labelledby="fq-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(800px 500px at 90% 0%, rgba(244,185,167,.25), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(0,170,170,.12), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Questions</li></ol></nav>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow about-rise">{items.length} answers, reviewed by Dr. Gupta</p>
              <h1 id="fq-title" className="display about-rise mt-6 text-[clamp(2.8rem,1.6rem+5vw,5.6rem)] leading-[0.98]" style={{ ["--d" as string]: "80ms" }}>Ask it here <span className="accent">first.</span></h1>
              <p className="about-rise mt-6 max-w-[36rem] text-[1.14rem] leading-relaxed text-ink-2" style={{ ["--d" as string]: "200ms" }}>The questions women ask most often in the clinic, answered in plain words. Search, or pick a topic. If your question is not here, ask us on WhatsApp.</p>
              <label className="about-rise relative mt-9 block max-w-[40rem]" style={{ ["--d" as string]: "300ms" }}>
                <span className="sr-only">Search the questions</span>
                <Icon name="lens" size={22} duo="none" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-accent" />
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: fibroids, IVF, first visit, parking" className="h-16 w-full rounded-full bg-white pl-14 pr-6 text-[1.08rem] shadow-[0_18px_40px_-24px_rgba(2,62,62,.45)] outline-none ring-1 ring-line transition focus:ring-2 focus:ring-teal-700" />
              </label>
            </div>
            <div className="hidden lg:col-span-5 lg:block"><BubbleArt /></div>
          </div>
        </div>
      </section>

      <div className="sticky top-[72px] z-30 border-y border-line bg-paper/90 backdrop-blur">
        <div className={`${wrap} no-scrollbar flex gap-2 overflow-x-auto py-3`} role="tablist" aria-label="Topics">
          {["All", ...cats.map((c) => c.k)].map((k) => {
            const n = k === "All" ? items.length : items.filter((f) => f.cat === k).length;
            const on = cat === k;
            return (
              <button key={k} role="tab" aria-selected={on} onClick={() => setCat(k)} className={`inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full px-5 text-[0.98rem] font-semibold transition ${on ? "bg-teal-700 text-white" : "bg-white text-ink ring-1 ring-line hover:ring-teal-700/40"}`}>
                {k}<span className={`rounded-full px-2 text-[0.8rem] ${on ? "bg-white/20" : "bg-paper text-ink-2"}`}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-12 lg:py-24`} aria-live="polite">
        <div className="lg:col-span-8">
          {q && <p className="mb-8 text-[1rem] text-ink-2">{hits.length} {hits.length === 1 ? "answer" : "answers"} for &ldquo;{q}&rdquo;</p>}
          {groups.length === 0 && (
            <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-line">
              <p className="display text-[1.8rem]">No answer for that yet.</p>
              <p className="mx-auto mt-3 max-w-[30rem] text-[1.05rem] text-ink-2">Send it to us and the clinic team will reply. Good questions often become new answers here.</p>
              <a href={waUrl(`Hello ${site.doctor.name}, I have a question: ${q}`)} target="_blank" rel="noopener" className="btn btn-primary mt-6"><Icon name="whatsapp" size={18} duo="none" /> Ask on WhatsApp</a>
            </div>
          )}
          {groups.map((g) => (
            <div key={g.k} id={categoryAnchor(g.k)} className="mb-16 scroll-mt-36 last:mb-0">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={g.icon} size={28} /></span>
                <div><h2 className="display text-[clamp(1.6rem,1.2rem+1.4vw,2.2rem)] leading-tight">{g.k}</h2><p className="text-[0.98rem] text-ink-2">{g.line}</p></div>
              </div>
              <div className="mt-6">
                {g.list.map((f) => (
                  <details key={f.q} id={questionAnchor(f.q)} className="group scroll-mt-36 border-b border-line py-1">
                    <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[1.1rem] font-semibold">
                      {f.q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-line transition group-open:rotate-45 group-open:bg-teal-700 group-open:text-white"><Icon name="plus" size={18} duo="none" /></span>
                    </summary>
                    <div className="pb-6 pr-14">
                      <p className="text-[1.05rem] leading-relaxed text-ink-2">{f.a}</p>
                      {f.from && <a href={route(f.from.slug)} className="link-u mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[0.95rem] font-semibold text-accent">Read the full guide: {f.from.title} <Icon name="arrow" size={16} duo="none" /></a>}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-5 lg:sticky lg:top-44">
            <div className="rounded-3xl bg-panel p-8 text-panel-ink">
              <p className="eyebrow !text-teal-300">Still wondering?</p>
              <p className="display mt-3 text-[1.8rem] leading-tight">Some answers need a <span className="accent !text-teal-300">conversation.</span></p>
              <p className="mt-3 text-[1.02rem] text-panel-ink/80">Book a visit, bring your reports, and ask everything on your list.</p>
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split mt-6 !bg-white !text-ink">Book on WhatsApp <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
            </div>
            <a href={route("/services/")} className="flex min-h-[88px] items-center gap-4 rounded-3xl bg-white p-6 ring-1 ring-line transition hover:ring-teal-700/40">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name="path" size={24} /></span>
              <span><span className="block font-semibold">All areas of care</span><span className="text-[0.95rem] text-ink-2">Browse the 16 full treatment guides</span></span>
            </a>
            <a href={route("/first-visit/")} className="flex min-h-[88px] items-center gap-4 rounded-3xl bg-white p-6 ring-1 ring-line transition hover:ring-teal-700/40">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-700"><Icon name="notes" size={24} duo="rose" /></span>
              <span><span className="block font-semibold">Your first visit</span><span className="text-[0.95rem] text-ink-2">What to bring and what happens</span></span>
            </a>
            <div className="rounded-3xl bg-[#FFF1F1] p-6 ring-1 ring-rose-100">
              <p className="font-semibold text-rose-700">Medical emergency?</p>
              <p className="mt-1 text-[1rem] text-ink-2">Heavy bleeding, severe pain or reduced baby movements: call 108 or 112, or go to the nearest emergency department.</p>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
