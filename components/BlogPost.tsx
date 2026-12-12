"use client";
import { useEffect, useState } from "react";
import { route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { services } from "@/lib/content";
import type { Post, Block } from "@/lib/blog";
import { Icon } from "./Icon";
import { Placeholder } from "./Placeholder";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Blueprint annotation: shown only on the template page, never on a real post. */
const Note = ({ show, children }: { show: boolean; children: React.ReactNode }) =>
  show ? <p className="mb-3 inline-flex flex-wrap items-center gap-2 rounded-full bg-[#FFF4E5] px-3 py-1 font-mono text-[0.78rem] text-[#8A5A1F] ring-1 ring-[#F1D7B4]">{children}</p> : null;

/** Placeholder lines standing in for body copy on the blueprint. */
const Lines = ({ words }: { words: number }) => {
  const n = Math.max(3, Math.round(words / 60));
  return <div aria-hidden="true" className="space-y-3">{Array.from({ length: n }).map((_, i) => <div key={i} className="h-3 rounded-full bg-line/80" style={{ width: `${i % 4 === 3 ? 62 : 92 + ((i * 7) % 8)}%` }} />)}</div>;
};

function RenderBlock({ b }: { b: Block }) {
  if (b.t === "p") return <p>{b.text}</p>;
  if (b.t === "list") return <ul className="space-y-2">{b.items.map((x, i) => <li key={i} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-700" />{x}</li>)}</ul>;
  if (b.t === "callout") {
    const tone = b.tone === "warn" ? "bg-[#FFF1F1] ring-rose-100 text-rose-700" : b.tone === "tip" ? "bg-[#F0FAF5] ring-[#CBEBD9] text-[#2F7A52]" : "bg-teal-50 ring-teal-100 text-teal-700";
    return <aside className={`rounded-2xl p-6 ring-1 ${tone}`}><p className="font-semibold">{b.title}</p><p className="mt-1 text-ink-2">{b.text}</p></aside>;
  }
  if (b.t === "figure") return <figure>{b.src ? <img src={b.src} alt={b.alt} className="w-full rounded-2xl" /> : <Placeholder need={b.alt} spec="1600 x 900, illustration or diagram" className="aspect-[16/9] rounded-2xl" />}<figcaption className="mt-2 text-[0.92rem] text-ink-2">{b.caption}</figcaption></figure>;
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-line">
      <table className="w-full min-w-[520px] text-left text-[0.98rem]">
        <thead className="bg-paper"><tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold text-ink">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function BlogPost({ post, blueprint = false }: { post: Post; blueprint?: boolean }) {
  const [active, setActive] = useState(post.sections[0]?.id);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    post.sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    const on = () => { const a = document.getElementById("post-body"); if (!a) return; const r = a.getBoundingClientRect(); setProgress(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))); };
    on(); addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", on); };
  }, [post]);
  const total = post.sections.reduce((a, s) => a + s.words, 0) + 150 + 100 + post.faqs.length * 60;
  const rel = services.filter((s) => post.related.services.includes(s.slug));

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-teal-700" style={{ transform: `scaleX(${progress})` }} />
      {blueprint && (
        <div className="border-b border-[#F1D7B4] bg-[#FFF4E5] text-[#8A5A1F]">
          <p className={`${wrap} py-3 text-[0.95rem]`}><strong>Blueprint, not an article.</strong> This page shows the structure every post follows: about {total.toLocaleString("en-IN")} words across {post.sections.length} sections. Grey bars stand for copy. It is hidden from search engines.</p>
        </div>
      )}
      <header className="relative overflow-hidden pb-12 pt-8 lg:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(700px 480px at 90% 0%, rgba(244,185,167,.22), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex flex-wrap gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li><a className="link-u hover:text-accent" href={route("/blog/")}>Health notes</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">{post.category}</li></ol></nav>
          <div className="mx-auto mt-10 max-w-[52rem] text-center">
            <Note show={blueprint}>H1 · 60 characters max · answer the search query</Note>
            <p className="eyebrow">{post.category}</p>
            <h1 className="display mt-5 text-[clamp(2.4rem,1.4rem+4vw,4.6rem)] leading-[1.02]">{post.title}</h1>
            <p className="mx-auto mt-6 max-w-[40rem] text-[1.18rem] leading-relaxed text-ink-2">{post.dek}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[0.95rem] text-ink-2">
              <span className="inline-flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name="steth" size={18} /></span>Reviewed by <strong className="text-ink">{site.doctor.name}</strong></span>
              <span>Published {fmt(post.published)}</span>
              {post.updated && <span>Updated {fmt(post.updated)}</span>}
              <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={16} duo="none" />{post.readMins} min read</span>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-[64rem]">
            <Note show={blueprint}>Hero image · 1600 x 900 · illustration, never a patient photo</Note>
            <Placeholder need="Article hero illustration" spec="1600 x 900, soft clay style to match the site" className="aspect-[16/8] rounded-[2rem]" />
          </div>
        </div>
      </header>

      <div id="post-body" className={`${wrap} grid gap-12 pb-24 lg:grid-cols-12`}>
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Contents" className="sticky top-28">
            <p className="eyebrow">Contents</p>
            <ol className="mt-4 space-y-1 border-l border-line">
              {post.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className={`-ml-px flex min-h-[44px] items-center border-l-2 pl-4 text-[0.96rem] transition ${active === s.id ? "border-teal-700 font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>{s.h2}</a></li>
              ))}
              <li><a href="#faqs" className="-ml-px flex min-h-[44px] items-center border-l-2 border-transparent pl-4 text-[0.96rem] text-ink-2 hover:text-ink">Questions</a></li>
            </ol>
          </nav>
        </aside>

        <article className="text-[1.1rem] leading-[1.75] text-ink-2 lg:col-span-7">
          <div className="rounded-3xl bg-teal-50 p-7 ring-1 ring-teal-100">
            <Note show={blueprint}>In brief · 3 to 5 points · about 100 words · answer first</Note>
            <p className="eyebrow">In brief</p>
            <ul className="mt-4 space-y-3 text-ink">{post.inBrief.map((x) => <li key={x} className="flex gap-3"><span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-700 text-white"><Icon name="check" size={12} duo="none" /></span>{x}</li>)}</ul>
          </div>
          <div className="mt-10">
            <Note show={blueprint}>Intro · about 150 words · who this is for, what she will learn</Note>
            {blueprint ? <Lines words={150} /> : null}
          </div>

          {post.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 pt-14" aria-labelledby={`${s.id}-h`}>
              <Note show={blueprint}>H2 · section {i + 1} · about {s.words} words</Note>
              <h2 id={`${s.id}-h`} className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)] leading-tight text-ink">{s.h2}</h2>
              {blueprint && <p className="mt-3 text-[1rem] italic">{s.purpose}</p>}
              <div className="mt-6 space-y-6">
                {s.h3?.length ? s.h3.map((h) => (
                  <div key={h}>
                    <h3 className="text-[1.25rem] font-semibold text-ink">{h}</h3>
                    {blueprint && <div className="mt-3"><Lines words={s.words / (s.h3!.length || 1)} /></div>}
                  </div>
                )) : blueprint ? <Lines words={s.words} /> : null}
                {s.blocks.map((b, j) => <div key={j}><Note show={blueprint}>{b.t === "callout" ? `Callout · ${b.tone}` : b.t === "figure" ? "Figure · illustration with caption" : b.t === "table" ? "Table · keep to 3 columns on mobile" : "List"}</Note><RenderBlock b={b} /></div>)}
              </div>
            </section>
          ))}

          {post.video && (
            <section className="pt-14" aria-label="Video">
              <Note show={blueprint}>Optional video · YouTube, privacy-enhanced, loads on tap</Note>
              <div className="grid aspect-video place-items-center rounded-3xl bg-panel text-panel-ink">
                <span className="flex flex-col items-center gap-3"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/15"><svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7Z" /></svg></span><span className="text-[1rem]">{post.video.title}</span></span>
              </div>
            </section>
          )}

          <section id="faqs" className="scroll-mt-28 pt-14" aria-labelledby="faqs-h">
            <Note show={blueprint}>FAQs · 4 to 8 · 40 to 80 words each · FAQPage schema</Note>
            <h2 id="faqs-h" className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)] text-ink">Questions</h2>
            <div className="mt-4">{post.faqs.map((f) => (
              <details key={f.q} className="group border-b border-line py-1">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink">{f.q}<span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition group-open:rotate-45"><Icon name="plus" size={16} duo="none" /></span></summary>
                <div className="pb-5">{blueprint ? <Lines words={60} /> : <p>{f.a}</p>}</div>
              </details>
            ))}</div>
          </section>

          <section className="mt-14 grid gap-6 rounded-3xl bg-white p-7 ring-1 ring-line sm:grid-cols-[auto_1fr]" aria-label="Medical review">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name="steth" size={32} /></span>
            <div>
              <Note show={blueprint}>Reviewer box · required on every medical page (NMC, E-E-A-T)</Note>
              <p className="font-semibold text-ink">Medically reviewed by {site.doctor.name}</p>
              <p className="mt-1 text-[1rem]">{site.doctor.degreesShort} · DMC Reg. No. 22969 · Last reviewed {fmt(post.updated ?? post.published)}</p>
              <p className="mt-3 text-[0.96rem]">This article is general information and does not replace a consultation. <a className="link-u text-accent" href={route("/editorial-policy/")}>How we write and review</a></p>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="src-h">
            <Note show={blueprint}>Sources · 3 to 8 · guidelines first, Indian sources where they exist</Note>
            <h2 id="src-h" className="eyebrow">Sources</h2>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-[0.96rem]">{post.sources.map((s) => <li key={s.label}><a className="link-u" href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ol>
          </section>
        </article>
      </div>

      <section className="border-t border-line bg-white py-20" aria-labelledby="rel-h">
        <div className={wrap}>
          <Note show={blueprint}>Related care · 2 to 3 service guides · then related posts</Note>
          <h2 id="rel-h" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.6rem)]">Related <span className="accent">care</span></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {rel.map((s) => <a key={s.slug} href={route(s.slug)} className="flex min-h-[88px] items-center gap-4 rounded-3xl bg-paper p-6 ring-1 ring-line transition hover:ring-teal-700/40"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={s.icon} size={24} /></span><span className="font-semibold">{s.title}</span></a>)}
          </div>
        </div>
      </section>
    </>
  );
}
