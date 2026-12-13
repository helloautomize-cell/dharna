"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { img, route } from "@/lib/asset";
import { askAbout, bookUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site-config";
import type { Guide } from "@/lib/guides/types";
import type { Service } from "@/lib/content";
import { questionAnchor } from "@/lib/ids";
import { videoForGuide } from "@/lib/videos";
import { Icon } from "./Icon";
import { GuideVideo } from "./GuideVideo";
import { CareDefs, careArt } from "./CareArt";
import { PortsDiagram, WombMap } from "./GuideArt";

function useSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => {
      const a = document.getElementById("article");
      if (!a) return;
      const r = a.getBoundingClientRect();
      setProg(Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))));
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [ids]);
  return { active, prog };
}

const Section = ({ id, n, eyebrow, title, accent, children }: { id: string; n: number; eyebrow: string; title: string; accent: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-28 border-t border-line py-14 first:border-t-0 first:pt-0 lg:py-20" aria-labelledby={`${id}-h`}>
    <p className="eyebrow">{String(n).padStart(2, "0")} · {eyebrow}</p>
    <h2 id={`${id}-h`} className="display mt-3 text-[clamp(2rem,1.4rem+2.2vw,3.2rem)] leading-[1.06]">{title} <span className="accent">{accent}</span></h2>
    <div className="mt-8">{children}</div>
  </section>
);

const Art = ({ k, className = "" }: { k: string; className?: string }) => {
  const A = careArt[k] ?? careArt.seed;
  return <A className={className} />;
};

const tint = { rose: "bg-rose-50 text-rose-700", teal: "bg-teal-50 text-teal-700", sand: "bg-[#FBF1E4] text-[#9A6B35]" } as const;
const duo = { rose: "rose", teal: "teal", sand: "sand" } as const;

export type RelatedCareLink = { slug: string; name: string; line: string; icon: Service["icon"]; tint: Service["tint"] };

export function TreatmentGuide({ g, related = [] }: { g: Guide; related?: RelatedCareLink[] }) {
  const video = videoForGuide(g.slug);
  const toc = useMemo(() => [
    { id: "what", label: "What it is" },
    ...(video ? [{ id: "video", label: "Watch" }] : []),
    ...(g.approach ? [{ id: "approach", label: "Dr. Gupta's approach" }] : []),
    ...(g.types ? [{ id: "types", label: g.types.title.replace(/,$/, "") + " " + g.types.accent.replace(/\.$/, "") }] : []),
    { id: "explore", label: g.explorer.eyebrow },
    ...(g.deep ? [{ id: "deep", label: (g.deep.title + " " + g.deep.accent).replace(/[,.]/g, "") }] : []),
    ...(g.compare ? [{ id: "compare", label: (g.compare.title + " " + g.compare.accent).replace(/[?.]$/, "") }] : []),
    { id: "journey", label: "Step by step" },
    { id: "timeline", label: (g.timeline.title + " " + g.timeline.accent).replace(/[,.]/g, "") },
    { id: "risks", label: (g.risks.title + " " + g.risks.accent).replace(/[,.]/g, "") },
    ...(g.myths ? [{ id: "myths", label: "Myths and facts" }] : []),
    { id: "warning", label: "When to call us" },
    { id: "faq", label: "Questions" },
  ], [g]);
  const ids = useMemo(() => toc.map((t) => t.id), [toc]);
  const { active, prog } = useSpy(ids);
  const n = (id: string) => ids.indexOf(id) + 1;
  const [flip, setFlip] = useState<number[]>([]);
  const [cond, setCond] = useState(g.explorer.items[0].key);
  const [step, setStep] = useState(0);
  const [val, setVal] = useState(g.timeline.start);
  const cur = g.explorer.items.find((x) => x.key === cond)!;
  const stage = [...g.timeline.stages].reverse().find((r) => val >= r.at) ?? g.timeline.stages[0];
  const last = g.journey.steps.length - 1;

  return (
    <>
      <CareDefs />
      <div className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-teal-500 to-rose-400" style={{ transform: `scaleX(${prog})` }} aria-hidden="true" />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-paper-2/70 to-paper pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-20 h-[460px] w-[460px] rounded-full bg-rose-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-2">
              <a href={route("/")} className="hover:text-accent">Home</a> <span aria-hidden="true">/</span> <a href={route("/services/")} className="hover:text-accent">Areas of care</a> <span aria-hidden="true">/</span> <span className="text-ink">{g.name}</span>
            </nav>
            <p className="eyebrow mt-8">{g.hero.eyebrow}</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,1.6rem+4.4vw,5.4rem)] leading-[0.98]">{g.hero.h1} <span className="accent">{g.hero.accent}</span></h1>
            <p className="mt-6 max-w-[34rem] text-[1.12rem] leading-relaxed text-ink-2">{g.hero.lede}</p>
            <aside aria-label="In short" className="mt-6 max-w-[34rem] rounded-[1.5rem] border-l-4 border-teal-700 bg-white/85 p-5 ring-1 ring-line">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">In short</p>
              <p className="mt-2 text-[1rem] leading-[1.7] text-ink">{g.inShort}</p>
            </aside>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={askAbout(g.cta.topic)} target="_blank" rel="noopener" className="btn btn-primary">Ask Dr. Gupta on WhatsApp</a>
              <a href="#journey" className="btn btn-ghost">See the steps</a>
            </div>
            <p className="mt-8 flex items-center gap-3 text-[0.9rem] text-ink-2">
              <Image src={img("/images/dr-headshot.jpg")} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
              <span>Written and medically reviewed by <b className="font-semibold text-ink">{site.doctor.name}</b>, {site.doctor.degreesShort}. DMC reg. {site.doctor.registration.number}. Reviewed {g.reviewed}.</span>
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
              {g.hero.visual === "ports" ? <PortsDiagram /> : (
                <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-50px_rgba(2,62,62,.55)] ring-1 ring-line"><Art k={g.icon} className="aspect-[5/4] w-full" /></div>
              )}
              {g.hero.photo && (
                <figure className={`absolute hidden w-[38%] overflow-hidden rounded-[1.6rem] shadow-2xl ring-4 ring-paper sm:block ${g.hero.visual === "ports" ? "-left-6 -top-8 rotate-[-3deg]" : "-bottom-10 -left-6 rotate-[-3deg]"}`}>
                  <div className="relative aspect-[4/3]"><Image src={img(g.hero.photo.src)} alt={g.hero.photo.alt} fill sizes="240px" className="object-cover" /></div>
                </figure>
              )}
            </div>
          </div>
        </div>
        <dl className="relative mx-5 mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[1.8rem] bg-line ring-1 ring-line lg:mx-auto lg:mt-24 lg:max-w-[1256px] lg:grid-cols-4">
          {g.facts.map((f) => (
            <div key={f.k} className="bg-white p-6">
              <dt className="eyebrow !text-[0.66rem]">{f.k}</dt>
              <dd className="display mt-2 text-[1.6rem] leading-tight">{f.v}</dd>
              <dd className="mt-1 text-[0.9rem] text-ink-2">{f.s}</dd>
            </div>
          ))}
        </dl>
        {g.factsNote && <p className="mx-auto mt-3 max-w-[1320px] px-5 text-[0.82rem] text-ink-2 lg:px-8">{g.factsNote}</p>}
      </section>

      {/* ARTICLE */}
      <div id="article" className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="eyebrow">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-line">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className={`-ml-px flex gap-3 border-l-2 py-2 pl-4 text-[0.95rem] transition ${active === t.id ? "border-teal-600 font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>
                    <span className="font-mono text-[0.72rem] text-ink-2/70">{String(i + 1).padStart(2, "0")}</span>{t.label}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl bg-teal-50 p-5">
              <p className="text-[0.95rem] font-semibold">Have a question first?</p>
              <p className="mt-1 text-[0.88rem] text-ink-2">Bring your reports. Every plan is made after an examination.</p>
              <a href={bookUrl} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">Book a visit <Icon name="arrow" size={16} duo="none" /></a>
            </div>
          </nav>
        </aside>

        <article className="min-w-0 lg:col-span-9 xl:col-span-8">
          <Section id="what" n={n("what")} eyebrow="The basics" title={g.intro.title} accent={g.intro.accent}>
            <div className="space-y-5 text-[1.08rem] leading-[1.75] text-ink/90">
              {g.intro.paras.map((p, i) => <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.85] first-letter:text-accent" : ""}>{p}</p>)}
            </div>
          </Section>

          {video && (
            <Section id="video" n={n("video")} eyebrow="Watch and read" title="A quick video," accent="then the detail.">
              <GuideVideo video={video} />
            </Section>
          )}

          {g.approach && (
            <Section id="approach" n={n("approach")} eyebrow="How she works" title="Dr. Gupta's" accent="approach.">
              <figure className="grid gap-6 rounded-[2rem] bg-paper-2/60 p-6 ring-1 ring-line sm:grid-cols-[140px_1fr] sm:p-8">
                <div className="relative mx-auto h-[140px] w-[140px] overflow-hidden rounded-[1.6rem] ring-4 ring-white">
                  <Image src={img("/images/dr-portrait-desk.jpg")} alt="Dr. Dharna Gupta at her desk" fill sizes="140px" className="object-cover object-top" />
                </div>
                <div className="space-y-4 text-[1.06rem] leading-[1.75] text-ink/90">
                  {g.approach.map((p, i) => <p key={i}>{p}</p>)}
                  <figcaption className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-2">{site.doctor.name} · {site.doctor.degreesShort}</figcaption>
                </div>
              </figure>
            </Section>
          )}

          {g.types && (
            <Section id="types" n={n("types")} eyebrow="At a glance" title={g.types.title} accent={g.types.accent}>
              <div className={`grid gap-5 ${g.types.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {g.types.items.map((t, i) => (
                  <div key={t.h} className={`flex flex-col rounded-[1.8rem] p-7 ring-1 ring-line ${["bg-teal-50/70", "bg-rose-50", "bg-[#FFF8EE]"][i % 3]}`}>
                    <p className={`font-mono text-[0.72rem] uppercase tracking-[0.16em] ${i % 2 ? "text-rose-700" : "text-accent"}`}>{t.accent}</p>
                    <h3 className="display mt-2 text-[1.6rem] leading-tight">{t.h}</h3>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-2">{t.p}</p>
                    <p className="mt-auto border-t border-line pt-4 text-[0.92rem] font-semibold">{t.note}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section id="explore" n={n("explore")} eyebrow={g.explorer.eyebrow} title={g.explorer.title} accent={g.explorer.accent}>
            <div role="tablist" aria-label={g.explorer.eyebrow} className="flex flex-wrap gap-2">
              {g.explorer.items.map((x) => (
                <button key={x.key} role="tab" aria-selected={cond === x.key} onClick={() => setCond(x.key)}
                  className={`min-h-[44px] rounded-full px-4 text-[0.95rem] transition ${cond === x.key ? "bg-ink text-white" : "bg-white ring-1 ring-line hover:ring-teal-600"}`}>{x.name}</button>
              ))}
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-start" role="tabpanel" aria-label={cur.name}>
              <div className="md:sticky md:top-28 md:col-span-5">
                {g.explorer.visual === "womb" ? <WombMap k={cond} /> : (
                  <div key={cond} className="pop overflow-hidden rounded-[1.6rem] ring-1 ring-line"><Art k={cur.art ?? g.icon} className="aspect-[4/3] w-full" /></div>
                )}
                {g.explorer.caption && <p className="mt-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-2">{g.explorer.caption}</p>}
              </div>
              {g.explorer.items.map((c) => (
                <div key={c.key} hidden={cond !== c.key} className="space-y-5 md:col-span-7">
                  <h3 className="display text-[1.8rem]">{c.name}</h3>
                  {[[g.explorer.labels[0], c.what], [g.explorer.labels[1], c.how], [g.explorer.labels[2], c.after]].map(([h, t], i) => (
                    <div key={h} className="pop" style={{ ["--d" as string]: `${i * 90}ms` }}>
                      <h4 className="text-[1.1rem] font-semibold">{h}</h4>
                      <p className="mt-1.5 text-[1.04rem] leading-[1.7] text-ink-2">{t}</p>
                    </div>
                  ))}
                  <a href={askAbout(`${g.cta.topic}: ${c.name.toLowerCase()}`)} target="_blank" rel="noopener" className="pop inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent" style={{ ["--d" as string]: "300ms" }}>Ask about {c.name.toLowerCase()} <Icon name="arrow" size={16} duo="none" /></a>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="display text-[1.45rem] leading-tight">{g.explorer.eyebrow} at a glance</h3>
              <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                {g.explorer.items.map((item) => (
                  <div key={`summary-${item.key}`}>
                    <dt className="font-semibold text-ink">{item.name}</dt>
                    <dd className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{item.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>

          {g.deep && (
            <Section id="deep" n={n("deep")} eyebrow="In more depth" title={g.deep.title} accent={g.deep.accent}>
              <div className="space-y-5 text-[1.08rem] leading-[1.75] text-ink/90">
                {g.deep.paras.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Section>
          )}

          {g.compare && (
            <Section id="compare" n={n("compare")} eyebrow="Choosing" title={g.compare.title} accent={g.compare.accent}>
              <p className="max-w-[44rem] text-[1.06rem] leading-[1.7] text-ink-2">{g.compare.intro}</p>
              <div className="mt-8 overflow-x-auto rounded-[1.6rem] ring-1 ring-line">
                <table className="w-full min-w-[560px] border-collapse bg-white text-left text-[0.98rem]">
                  <thead><tr className="bg-paper-2/70"><th className="p-4"><span className="sr-only">Feature</span></th><th className="p-4 text-accent">{g.compare.cols[0]}</th><th className="p-4">{g.compare.cols[1]}</th></tr></thead>
                  <tbody>
                    {g.compare.rows.map(([a, b, d]) => (
                      <tr key={a} className="border-t border-line align-top"><th scope="row" className="p-4 font-semibold">{a}</th><td className="bg-teal-50/40 p-4">{b}</td><td className="p-4 text-ink-2">{d}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {g.compare.note && <p className="mt-4 text-[0.95rem] text-ink-2">{g.compare.note}</p>}
            </Section>
          )}

          <Section id="journey" n={n("journey")} eyebrow="Step by step" title={g.journey.title} accent={g.journey.accent}>
            <ol className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${g.journey.steps.length}, minmax(0,1fr))` }} aria-label="Steps">
              <span className="absolute top-6 h-[2px] bg-line" style={{ left: `${50 / g.journey.steps.length}%`, right: `${50 / g.journey.steps.length}%` }} aria-hidden="true" />
              <span className="absolute top-6 h-[2px] origin-left bg-teal-600 transition-transform duration-700" style={{ left: `${50 / g.journey.steps.length}%`, width: `${100 - 100 / g.journey.steps.length}%`, transform: `scaleX(${step / last})` }} aria-hidden="true" />
              {g.journey.steps.map((j, i) => (
                <li key={j.h} className="relative text-center">
                  <button onClick={() => setStep(i)} aria-current={step === i ? "step" : undefined} aria-label={`Step ${i + 1}: ${j.h}`} className="mx-auto flex min-h-[48px] flex-col items-center">
                    <span className={`relative grid h-12 w-12 place-items-center rounded-full font-mono text-[0.85rem] transition ${i <= step ? "bg-teal-700 text-white" : "bg-white ring-1 ring-line"} ${step === i ? "scale-110 shadow-lg" : ""}`}>{i + 1}</span>
                    <span className={`mt-2 hidden font-mono text-[0.68rem] uppercase tracking-[0.12em] sm:block ${step === i ? "text-accent" : "text-ink-2"}`}>{j.when}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div key={step} className="mt-8 grid gap-6 rounded-[1.8rem] bg-white p-7 ring-1 ring-line md:grid-cols-12 md:items-center">
              <div className="md:col-span-9">
                <p className="pop font-mono text-[0.72rem] uppercase tracking-[0.16em] text-accent">Step {step + 1} of {last + 1} · {g.journey.steps[step].when}</p>
                <h3 className="pop display mt-2 text-[2rem]" style={{ ["--d" as string]: "80ms" }}>{g.journey.steps[step].h}</h3>
                <p className="pop mt-3 text-[1.04rem] leading-[1.7] text-ink-2" style={{ ["--d" as string]: "160ms" }}>{g.journey.steps[step].p}</p>
              </div>
              <div className="flex gap-2 md:col-span-3 md:justify-end">
                <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-line disabled:opacity-30" aria-label="Previous step"><Icon name="arrow" size={18} duo="none" className="rotate-180" /></button>
                <button onClick={() => setStep(Math.min(last, step + 1))} disabled={step === last} className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white disabled:opacity-30" aria-label="Next step"><Icon name="arrow" size={18} duo="none" /></button>
              </div>
            </div>
            {/* all steps in the HTML for readers without JavaScript and for search */}
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="display text-[1.45rem] leading-tight">All steps at a glance</h3>
              <ol className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                {g.journey.steps.map((j, i) => (
                  <li key={`${j.when}-${j.h}`} className="flex gap-4">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-50 font-mono text-[0.72rem] font-semibold text-teal-800">{i + 1}</span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent">{j.when}</p>
                      <h4 className="mt-1 text-[1.04rem] font-semibold leading-snug">{j.h}</h4>
                      <p className="mt-1 text-[0.94rem] leading-relaxed text-ink-2">{j.p}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <Section id="timeline" n={n("timeline")} eyebrow="Over time" title={g.timeline.title} accent={g.timeline.accent}>
            <p className="max-w-[44rem] text-[1.06rem] leading-[1.7] text-ink-2">{g.timeline.intro}</p>
            <div className="mt-8 rounded-[2rem] bg-gradient-to-br from-teal-50 to-rose-50 p-6 ring-1 ring-line sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <p className="display text-[3rem] leading-none">{g.timeline.unit} {val}</p>
                <p className="text-right font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-2">{stage.h}</p>
              </div>
              <input type="range" min={0} max={g.timeline.max} value={val} onChange={(e) => setVal(+e.target.value)} aria-label={`${g.timeline.unit} slider`} aria-valuetext={`${g.timeline.unit} ${val}, ${stage.h}`} className="range mt-6 w-full" style={{ ["--v" as string]: `${(val / g.timeline.max) * 100}%` }} />
              <div className="mt-2 flex justify-between font-mono text-[0.66rem] text-ink-2">{g.timeline.ticks.map((t) => <span key={t}>{t}</span>)}</div>
              <ul key={stage.h} className="mt-6 grid gap-3 sm:grid-cols-3">
                {stage.items.map((t, i) => (
                  <li key={t} className="pop rounded-2xl bg-white p-4 text-[0.98rem] leading-snug shadow-sm ring-1 ring-line" style={{ ["--d" as string]: `${i * 90}ms` }}>
                    <Icon name="check" size={20} duo="teal" className="mb-2 text-teal-700" />{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="display text-[1.45rem] leading-tight">Every stage at a glance</h3>
              <ol className="mt-5 space-y-4">
                {g.timeline.stages.map((s, i) => (
                  <li key={s.h} className="grid gap-2 sm:grid-cols-[150px_1fr]">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h4 className="text-[1.02rem] font-semibold leading-snug">{s.h}</h4>
                    </div>
                    <p className="text-[0.94rem] leading-relaxed text-ink-2">{s.items.join(". ")}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <Section id="risks" n={n("risks")} eyebrow="Honest answers" title={g.risks.title} accent={g.risks.accent}>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.8rem] bg-white p-7 ring-1 ring-line">
                <h3 className="text-[1.15rem] font-semibold">{g.risks.leftTitle}</h3>
                <ul className="mt-4 space-y-3">{g.risks.left.map((r) => <li key={r} className="flex gap-3 text-[1rem] leading-relaxed text-ink-2"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" />{r}</li>)}</ul>
              </div>
              <div className="rounded-[1.8rem] bg-white p-7 ring-1 ring-line">
                <h3 className="text-[1.15rem] font-semibold">{g.risks.rightTitle}</h3>
                <ul className="mt-4 space-y-3">{g.risks.right.map((r) => <li key={r} className="flex gap-3 text-[1rem] leading-relaxed text-ink-2"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-500" />{r}</li>)}</ul>
              </div>
            </div>
            {(g.risks.stat || g.risks.context) && (
              <div className="mt-6 flex flex-col gap-6 rounded-[1.8rem] bg-panel p-7 text-white sm:flex-row sm:items-center">
                {g.risks.stat?.dots && (
                  <div className="grid shrink-0 gap-[3px]" style={{ gridTemplateColumns: `repeat(${g.risks.stat.dots >= 400 ? 25 : 10}, 8px)` }} aria-hidden="true">
                    {Array.from({ length: g.risks.stat.dots }).map((_, i) => <span key={i} className={`h-2 w-2 rounded-full ${i === 0 ? "bg-rose-400" : "bg-white/20"}`} />)}
                  </div>
                )}
                <p className="text-[1rem] leading-relaxed text-panel-ink/90">{g.risks.stat && <><b className="text-white">{g.risks.stat.big}</b> {g.risks.stat.text} </>}{g.risks.context}</p>
              </div>
            )}
          </Section>

          {g.myths && (
            <Section id="myths" n={n("myths")} eyebrow="Clearing things up" title="Myths and" accent="facts.">
              <p className="mb-6 text-[1rem] text-ink-2">Tap a card to see the fact.</p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {g.myths.map((m, i) => {
                  const on = flip.includes(i);
                  return (
                    <li key={m.m} className="[perspective:1200px]">
                      <button onClick={() => setFlip((f) => (on ? f.filter((x) => x !== i) : [...f, i]))} aria-pressed={on}
                        className="relative block min-h-[200px] w-full text-left transition-transform duration-700 [transform-style:preserve-3d]" style={{ transform: on ? "rotateY(180deg)" : "none" }}>
                        <span className="absolute inset-0 flex flex-col justify-between rounded-[1.6rem] bg-white p-6 ring-1 ring-line [backface-visibility:hidden]">
                          <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-rose-700">Myth</span>
                          <span className="display text-[1.35rem] leading-snug">&ldquo;{m.m}&rdquo;</span>
                          <span className="text-[0.85rem] font-semibold text-accent">See the fact →</span>
                        </span>
                        <span className="absolute inset-0 flex flex-col gap-3 rounded-[1.6rem] bg-panel p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-teal-200">Fact</span>
                          <span className="text-[1rem] leading-relaxed text-panel-ink">{m.f}</span>
                        </span>
                      </button>
                      {/* readable without flipping, for search and screen readers */}
                      <p className="sr-only">Myth: {m.m} Fact: {m.f}</p>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}

          <Section id="warning" n={n("warning")} eyebrow="Safety" title="When to" accent="call us.">
            <div className="rounded-[1.8rem] border-2 border-alert/30 bg-[#FFF5F5] p-7">
              <p className="text-[1.05rem] font-semibold text-alert">{g.warning.intro}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">{g.warning.items.map((w) => <li key={w} className="flex gap-3 text-[1rem] leading-relaxed"><span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-alert text-[0.7rem] font-bold text-white">!</span>{w}</li>)}</ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${site.phones[0].tel}`} className="btn btn-primary">Call the clinic</a>
                <a href={`tel:${site.phones[1].tel}`} className="btn btn-ghost">Call Venkateshwar Hospital</a>
                <a href="tel:108" className="btn btn-ghost !text-alert">Emergency 108</a>
              </div>
            </div>
          </Section>

          <Section id="faq" n={n("faq")} eyebrow="Questions" title="What women" accent="usually ask.">
            <div className="divide-y divide-line border-y border-line">
              {g.faqs.map((f, i) => (
                <details key={f.q} id={questionAnchor(f.q)} className="group scroll-mt-36 py-2" open={i === 0}>
                  <summary className="flex min-h-[60px] items-center justify-between gap-6 py-3">
                    <h3 className="display text-[1.3rem] leading-snug">{f.q}</h3>
                    <span className="faq-plus grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-800 transition-transform duration-300"><Icon name="plus" size={20} duo="none" /></span>
                  </summary>
                  <p className="max-w-[44rem] pb-5 text-[1.02rem] leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </Section>

          {g.legal && <p className="mt-2 rounded-2xl bg-paper-2/60 p-5 text-[0.92rem] font-semibold text-ink">{g.legal}</p>}
          <div className="mt-6 rounded-[1.6rem] bg-paper-2/60 p-6 text-[0.9rem] text-ink-2">
            <p className="font-semibold text-ink">Sources</p>
            <ul className="mt-2 space-y-1">{g.sources.map((s) => <li key={s.u}><a href={s.u} target="_blank" rel="noopener" className="link-u">{s.t}</a></li>)}</ul>
            <p className="mt-3">This guide is general information and does not replace a consultation. Treatment is decided after examination.</p>
          </div>
        </article>
      </div>

      {related.length > 0 && (
        <section className="px-5 pb-16 lg:px-8" aria-labelledby="related-care-title">
          <div className="mx-auto max-w-[1320px] border-t border-line pt-12">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow">Keep reading</p>
                <h2 id="related-care-title" className="display mt-3 text-[clamp(2rem,1.4rem+2vw,3.1rem)] leading-[1.05]">Related <span className="accent">care.</span></h2>
                <p className="mt-4 max-w-[28rem] text-[1rem] leading-relaxed text-ink-2">Symptoms, treatment choices and life stages often overlap. These guides are the most useful next reads for this topic.</p>
                <a href={route("/services/")} className="link-u mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">All areas of care <Icon name="arrow" size={16} duo="none" /></a>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                {related.map((item) => (
                  <li key={item.slug}>
                    <a href={route(item.slug)} aria-label={`Read the guide about ${item.name.toLowerCase()}`} className="group flex h-full min-h-[112px] items-center gap-4 rounded-[1.5rem] bg-white p-4 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-36px_rgba(2,62,62,.5)] hover:ring-teal-700/40">
                      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${tint[item.tint]}`}>
                        <Icon name={item.icon} size={26} duo={duo[item.tint]} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1.04rem] font-semibold leading-tight text-ink">{item.name}</span>
                        <span className="mt-1 block text-[0.92rem] leading-snug text-ink-2">{item.line}</span>
                      </span>
                      <Icon name="arrow" size={18} duo="none" className="shrink-0 text-ink-2 transition group-hover:translate-x-1 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 pb-20 lg:px-8">
        <div className="relative mx-auto grid max-w-[1320px] gap-8 overflow-hidden rounded-[2.4rem] bg-panel p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-teal-200">Next step</p>
            <h2 className="display mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.4rem)] leading-[1.05]">{g.cta.h} <span className="accent !text-teal-200">{g.cta.accent}</span></h2>
            <p className="mt-4 max-w-[34rem] text-[1.05rem] text-panel-ink/85">{g.cta.p}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={askAbout(g.cta.topic)} target="_blank" rel="noopener" className="btn btn-primary !bg-white !text-ink">Book on WhatsApp</a>
              <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost !text-white !ring-white/30">Call {site.phones[0].display}</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem] lg:col-span-5">
            <Image src={img("/images/dr-studio-arms.jpg")} alt="Dr. Dharna Gupta in her white coat" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </section>
    </>
  );
}
