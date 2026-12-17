"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Concern, IconName } from "@/lib/content";
import { route } from "@/lib/asset";
import { askAbout, waUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site-config";
import { Icon } from "./Icon";

export type SearchItem = {
  kind: "Situation" | "Treatment" | "Answer" | "Page";
  label: string;
  sub: string;
  words: string;
  href?: string;
  id?: string;
  icon?: IconName;
};

const look: Record<string, { icon: IconName; short: string; tint: string }> = {
  conceive: { icon: "seed", short: "Trying for a baby", tint: "bg-rose-50 text-rose-700" },
  pregnant: { icon: "bump", short: "Just found out I'm pregnant", tint: "bg-[#FBF1E4] text-[#8A5A1F]" },
  highrisk: { icon: "heartbeat", short: "Pregnancy needs extra care", tint: "bg-rose-50 text-rose-700" },
  periods: { icon: "cycle", short: "Irregular or painful periods", tint: "bg-teal-50 text-teal-700" },
  surgery: { icon: "scope", short: "Told I need surgery", tint: "bg-[#FBF1E4] text-[#8A5A1F]" },
  loss: { icon: "leaf", short: "After a pregnancy loss", tint: "bg-teal-50 text-teal-700" },
  menopause: { icon: "moon", short: "Going through menopause", tint: "bg-rose-50 text-rose-700" },
  checkup: { icon: "steth", short: "Just a check-up", tint: "bg-teal-50 text-teal-700" },
};
const popular = ["IVF", "PCOS", "Fibroids", "Pap smear", "Timings"];
const kindIcon: Record<SearchItem["kind"], IconName> = { Situation: "sparkle", Treatment: "steth", Answer: "chat", Page: "arrow" };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ");

export function FinderClient({ concerns, index }: { concerns: Concern[]; index: SearchItem[] }) {
  const [id, setId] = useState(concerns[0].id);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
      .map((it) => {
        const label = norm(it.label);
        const hay = `${label} ${norm(it.words)}`;
        if (!words.every((w) => hay.includes(w))) return null;
        const score = words.reduce((s, w) => s + (label.includes(w) ? 3 : 1), 0) + (it.kind === "Situation" ? 1 : 0);
        return { it, score };
      })
      .filter(Boolean)
      .sort((a, b) => b!.score - a!.score)
      .slice(0, 7)
      .map((r) => r!.it);
  }, [q, index]);

  useEffect(() => setHi(0), [q]);
  useEffect(() => {
    const off = (e: MouseEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);

  const pick = (next: string) => {
    setId(next);
    // On small screens the answer sits below the tiles, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
    }
  };
  const choose = (it: SearchItem) => {
    setOpen(false);
    if (it.id) { setQ(""); pick(it.id); return; }
    if (it.href) window.location.href = route(it.href);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHi((h) => Math.min(h + 1, Math.max(results.length - 1, 0))); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Enter" && results[hi]) { e.preventDefault(); choose(results[hi]); }
    else if (e.key === "Escape") { setOpen(false); }
  };

  const c = concerns.find((x) => x.id === id) ?? concerns[0];
  const L = look[c.id] ?? { icon: "sparkle" as IconName, short: c.label, tint: "bg-teal-50 text-teal-700" };
  const showList = open && q.trim().length > 0;

  return (
    <section id="finder" className="relative px-3 py-20 lg:px-4 lg:py-28" aria-labelledby="finder-title">
      <div className="mx-auto max-w-[1320px] rounded-[2.5rem] bg-white px-5 py-12 shadow-[0_30px_80px_-50px_rgba(2,62,62,.35)] ring-1 ring-line/70 lg:px-14 lg:py-16">
        {/* Heading and search */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-6">
            <p className="eyebrow">Start here</p>
            <h2 id="finder-title" className="display mt-4 text-[clamp(2rem,1.2rem+3vw,3.8rem)] leading-[1.04]">
              Find the right care, <span className="accent">in one tap.</span>
            </h2>
            <p className="mt-4 max-w-[34rem] text-[1.08rem] leading-relaxed text-ink-2">Pick what is happening for you, or search for a symptom, treatment or question. You will see what the first visit looks like and where to read more.</p>
          </div>

          <div ref={boxRef} className="relative lg:col-span-6">
            <label htmlFor="finder-q" className="sr-only">Search symptoms, treatments or questions</label>
            <div className="relative">
              <Icon name="lens" size={22} duo="none" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-accent" />
              <input
                ref={inputRef} id="finder-q" type="text" inputMode="search" enterKeyHint="search" autoComplete="off" value={q}
                role="combobox" aria-expanded={showList} aria-controls={listId} aria-autocomplete="list"
                aria-activedescendant={showList && results[hi] ? `${listId}-${hi}` : undefined}
                onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
                placeholder="Search: IVF, heavy periods, Pap smear, timings"
                className="h-16 w-full rounded-full bg-paper pl-14 pr-14 text-[1.06rem] outline-none ring-1 ring-line transition placeholder:text-ink-2/70 focus:bg-white focus:ring-2 focus:ring-teal-700"
              />
              {q && (
                <button type="button" onClick={() => { setQ(""); inputRef.current?.focus(); }} aria-label="Clear search" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-2 hover:bg-paper hover:text-ink">
                  <Icon name="plus" size={18} duo="none" className="rotate-45" />
                </button>
              )}
            </div>

            {showList && (
              <div className="about-swap absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(2,62,62,.45)] ring-1 ring-line">
                {results.length ? (
                  <ul id={listId} role="listbox" aria-label="Search results" className="max-h-[26rem] overflow-y-auto p-2">
                    {results.map((it, i) => (
                      <li key={`${it.kind}-${it.label}`} id={`${listId}-${i}`} role="option" aria-selected={i === hi}>
                        <button type="button" onMouseEnter={() => setHi(i)} onClick={() => choose(it)} className={`flex w-full min-h-[60px] items-center gap-4 rounded-2xl px-3 py-2.5 text-left transition ${i === hi ? "bg-teal-50" : ""}`}>
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-teal-700 ring-1 ring-line"><Icon name={it.icon ?? (it.id ? look[it.id]?.icon : undefined) ?? kindIcon[it.kind]} size={20} /></span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold">{it.label}</span>
                            <span className="block truncate text-[0.9rem] text-ink-2">{it.sub}</span>
                          </span>
                          <span className="hidden shrink-0 rounded-full bg-paper px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-ink-2 sm:inline">{it.kind}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-6">
                    <p className="font-semibold">Nothing on the site matches &ldquo;{q}&rdquo; yet.</p>
                    <p className="mt-1 text-[0.98rem] text-ink-2">Ask the clinic directly and the team will reply.</p>
                    <a href={waUrl(`Hello ${site.doctor.name}, I have a question about: ${q}`)} target="_blank" rel="noopener" className="btn btn-primary mt-4"><Icon name="whatsapp" size={18} duo="none" /> Ask on WhatsApp</a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[0.9rem] text-ink-2">Popular:</span>
              {popular.map((p) => (
                <button key={p} type="button" onClick={() => { setQ(p); setOpen(true); inputRef.current?.focus(); }} className="inline-flex min-h-[40px] items-center rounded-full bg-paper px-3.5 text-[0.92rem] font-semibold text-ink ring-1 ring-line transition hover:ring-teal-700/50">
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Situations and the answer */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p id="finder-pick" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ink-2">Or choose what is happening</p>
            <div role="radiogroup" aria-labelledby="finder-pick" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
              {concerns.map((x) => {
                const l = look[x.id];
                const on = x.id === id;
                return (
                  <button
                    key={x.id} type="button" role="radio" aria-checked={on} onClick={() => pick(x.id)}
                    className={`group relative flex min-h-[132px] min-w-0 flex-col justify-between rounded-3xl p-4 text-left transition duration-300 ${on ? "bg-panel text-panel-ink shadow-[0_20px_40px_-24px_rgba(2,62,62,.8)]" : "bg-paper ring-1 ring-line hover:-translate-y-0.5 hover:bg-white hover:ring-teal-700/40"}`}
                  >
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl transition ${on ? "bg-white/15 text-white" : l?.tint ?? "bg-teal-50 text-teal-700"}`}>
                      <Icon name={l?.icon ?? "sparkle"} size={22} duo={on ? "none" : "teal"} />
                    </span>
                    <span className="mt-4 text-[0.98rem] font-semibold leading-snug">{l?.short ?? x.label}</span>
                    <span aria-hidden="true" className={`absolute right-4 top-4 grid h-6 w-6 place-items-center rounded-full transition ${on ? "bg-teal-300 text-panel" : "opacity-0 group-hover:opacity-100 text-accent"}`}>
                      <Icon name={on ? "check" : "arrow"} size={14} duo="none" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={panelRef} className="min-w-0 scroll-mt-24 lg:col-span-5" aria-live="polite">
            <article key={c.id} className="about-swap relative h-full overflow-hidden rounded-[2rem] bg-paper-2 p-7 lg:p-8">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-rose-100/80 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${L.tint}`}><Icon name={L.icon} size={20} /></span>
                <p className="eyebrow">{L.short}</p>
              </div>
              <p className="display relative mt-5 text-[1.45rem] leading-snug">{c.first}</p>
              <p className="relative mt-6 font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-2">What usually happens</p>
              <ol className="relative mt-3 space-y-3">
                {c.steps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white font-mono text-[0.72rem] text-teal-800 ring-1 ring-teal-200">0{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="relative mt-7 flex flex-wrap gap-2">
                {c.links.map((l) => (
                  <a key={l.href} href={route(l.href)} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-[0.92rem] font-semibold text-accent ring-1 ring-teal-200 hover:ring-teal-600">
                    {l.label} <Icon name="arrow" size={16} duo="none" />
                  </a>
                ))}
              </div>
              <a href={askAbout(c.topic)} target="_blank" rel="noopener" className="btn btn-primary relative mt-6 w-full justify-center">
                <Icon name="whatsapp" size={20} duo="none" /> Ask about this on WhatsApp
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
