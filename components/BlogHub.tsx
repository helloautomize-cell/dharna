"use client";
import { useState } from "react";
import { route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { blogCats, plannedTopics, posts } from "@/lib/blog";
import { Icon } from "./Icon";
import { careArt, CareDefs } from "./CareArt";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const artFor: Record<string, string> = { "Periods and PCOS": "cycle", Fertility: "seed", Pregnancy: "bump", "Surgery explained": "scope", "Midlife and menopause": "moon", Screening: "steth" };

export function BlogHub() {
  const [cat, setCat] = useState("All");
  const list = plannedTopics.filter((t) => cat === "All" || t.cat === cat);
  return (
    <>
      <CareDefs />
      <section className="relative overflow-hidden pb-14 pt-8 lg:pb-20 lg:pt-12" aria-labelledby="bl-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(800px 500px at 90% 0%, rgba(244,185,167,.25), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(0,170,170,.12), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Health notes</li></ol></nav>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow about-rise">Health notes · written for women, reviewed by a doctor</p>
              <h1 id="bl-title" className="display about-rise mt-6 text-[clamp(2.8rem,1.6rem+5vw,5.8rem)] leading-[0.98]" style={{ ["--d" as string]: "80ms" }}>Read it slowly. <span className="accent">Ask us anything.</span></h1>
            </div>
            <p className="about-rise text-[1.1rem] leading-relaxed text-ink-2 lg:col-span-4" style={{ ["--d" as string]: "200ms" }}>Clear articles on periods, fertility, pregnancy, surgery and midlife, each reviewed by {site.doctor.name} and dated, with sources you can check.</p>
          </div>

          {/* Featured slot: shows the blueprint until the first post is published */}
          <a href={route("/blog/example-post-blueprint/")} className="about-rise group mt-14 grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-line transition hover:ring-teal-700/40 lg:grid-cols-12" style={{ ["--d" as string]: "300ms" }}>
            <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto">
              {careArt.lens({ className: "absolute inset-0 h-full w-full" })}
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[0.78rem] uppercase tracking-wider text-ink">Blueprint</span>
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-12">
              <p className="eyebrow">Featured · {posts.length ? "Latest" : "How every article is built"}</p>
              <h2 className="display mt-4 text-[clamp(1.8rem,1.3rem+1.8vw,2.7rem)] leading-tight">The structure of a <span className="accent">3,000-word</span> health article</h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-2">In brief box, contents, eight sections with word budgets, tables, callouts, FAQs, sources and the doctor&rsquo;s review box. Open it to see the template.</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent">Open the blueprint <Icon name="arrow" size={18} duo="none" className="transition group-hover:translate-x-1" /></span>
            </div>
          </a>
        </div>
      </section>

      <div className="sticky top-[72px] z-30 border-y border-line bg-paper/90 backdrop-blur">
        <div className={`${wrap} no-scrollbar flex gap-2 overflow-x-auto py-3`} role="tablist" aria-label="Topics">
          {[{ k: "All", icon: "sparkle" as const }, ...blogCats].map((c) => (
            <button key={c.k} role="tab" aria-selected={cat === c.k} onClick={() => setCat(c.k)} className={`inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full px-5 text-[0.98rem] font-semibold transition ${cat === c.k ? "bg-teal-700 text-white" : "bg-white ring-1 ring-line hover:ring-teal-700/40"}`}>
              <Icon name={c.icon} size={18} duo="none" />{c.k}
            </button>
          ))}
        </div>
      </div>

      <section className={`${wrap} py-16 lg:py-24`} aria-labelledby="bl-soon">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="bl-soon" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)]">Coming <span className="accent">soon</span></h2>
          <p className="text-[1rem] text-ink-2">Two new articles a month. Each one reviewed and dated.</p>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => {
            const A = careArt[t.art ?? artFor[t.cat]] ?? careArt.seed;
            return (
              <li key={t.title} className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line" data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
                <div className="relative aspect-[16/9]">
                  <A className="absolute inset-0 h-full w-full" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.82rem] font-semibold text-ink">{t.cat}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[1.18rem] font-semibold leading-snug">{t.title}</h3>
                  <p className="mt-auto flex items-center gap-3 pt-5 text-[0.9rem] text-ink-2"><span className="inline-flex items-center gap-1.5"><Icon name="clock" size={16} duo="none" />{t.mins} min read</span><span className="rounded-full bg-[#FFF4E5] px-2.5 py-0.5 text-[#8A5A1F]">In writing</span></p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-white py-20" aria-labelledby="bl-promise">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <h2 id="bl-promise" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)] leading-tight lg:col-span-4">How we <span className="accent">write</span></h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {[["check", "Reviewed by the doctor", "Every article is checked by Dr. Gupta before it goes live, and shows the review date."], ["notes", "Sources you can check", "Guidelines from NICE, RCOG, FOGSI, ICMR and WHO, listed at the end."], ["hands", "Plain words", "Medical terms explained the first time. Short sentences. No fear, no hype."], ["shield", "No ads, no brands", "No sponsored content and no medicine or device brand names."]].map(([i, h, p]) => (
              <li key={h} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={i as "check"} size={24} /></span><span><span className="block text-[1.08rem] font-semibold">{h}</span><span className="mt-1 block text-[1rem] text-ink-2">{p}</span></span></li>
            ))}
          </ul>
        </div>
        <div className={`${wrap} mt-10`}><a className="link-u font-semibold text-accent" href={route("/editorial-policy/")}>Read our editorial and medical review policy</a></div>
      </section>
    </>
  );
}
