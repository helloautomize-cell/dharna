"use client";
import { useEffect, useMemo, useState } from "react";
import { route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { askAbout } from "@/lib/whatsapp";
import { services, type IconName } from "@/lib/content";
import { answers, type AnswerArticle as AnswerArticleType } from "@/lib/answers";
import { parseAnswerArticle, type AnswerBlock, type AnswerSection } from "@/lib/answer-markdown";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function renderInline(text: string) {
  const out: React.ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[2] && match[3]) {
      const href = match[3];
      const external = /^https?:\/\//.test(href);
      out.push(
        <a key={key++} className="link-u font-medium text-accent" href={external ? href : route(href)} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
          {match[2]}
        </a>,
      );
    } else {
      out.push(<strong key={key++} className="font-semibold text-ink">{match[4]}</strong>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function BlockView({ block }: { block: AnswerBlock }) {
  if (block.type === "paragraph") return <p>{renderInline(block.text)}</p>;
  if (block.type === "heading" && block.level === 3) return <h3 className="text-[1.22rem] font-semibold text-ink">{block.text}</h3>;
  if (block.type === "keyPoints") {
    return <ul className="space-y-2">{block.items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-700" />{renderInline(item)}</li>)}</ul>;
  }
  if (block.type === "list") {
    const items = block.items.map((item) => <li key={item}>{renderInline(item)}</li>);
    return block.ordered
      ? <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-teal-700">{items}</ol>
      : <ul className="space-y-2">{block.items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-700" />{renderInline(item)}</li>)}</ul>;
  }
  if (block.type === "table") {
    return (
      <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
        <table className="w-full min-w-[560px] text-left text-[0.96rem]">
          <thead className="bg-paper"><tr>{block.head.map((head) => <th key={head} className="px-4 py-3 font-semibold text-ink">{head}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, i) => <tr key={i} className="border-t border-line">{row.map((cell, j) => <td key={j} className="px-4 py-3 align-top">{renderInline(cell)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return null;
}

function SectionBody({ section }: { section: AnswerSection }) {
  const content = <div className="mt-6 space-y-6">{section.blocks.map((block, i) => <BlockView key={i} block={block} />)}</div>;
  if (section.title === "When to See a Doctor") {
    return (
      <div className="mt-6 rounded-3xl bg-[#FFF1F1] p-6 ring-1 ring-rose-100">
        <div className="flex gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-rose-700"><Icon name="shield" size={22} duo="rose" /></span>
          <div className="flex-1 space-y-4 text-ink-2">{section.blocks.map((block, i) => <BlockView key={i} block={block} />)}</div>
        </div>
      </div>
    );
  }
  if (section.title === "A note from Dr. Gupta") {
    return (
      <figure className="mt-6 rounded-3xl bg-teal-50 p-7 ring-1 ring-teal-100">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-teal-700"><Icon name="steth" size={22} /></span>
        <blockquote className="mt-4 space-y-4 text-[1.06rem] text-ink">{section.blocks.map((block, i) => <BlockView key={i} block={block} />)}</blockquote>
      </figure>
    );
  }
  return content;
}

function relatedIcon(href: string): IconName {
  const answer = answers.find((item) => href === `/answers/${item.slug}/`);
  if (answer) return answer.icon;
  const service = services.find((item) => item.slug === href);
  return service?.icon ?? "notes";
}

function HeroArt({ article }: { article: AnswerArticleType }) {
  const satellites: { icon: IconName; className: string }[] = [
    { icon: "notes", className: "left-[13%] top-[18%] -rotate-6" },
    { icon: "check", className: "right-[16%] top-[22%] rotate-6" },
    { icon: "clock", className: "bottom-[18%] left-[24%] rotate-3" },
    { icon: "arrow", className: "bottom-[22%] right-[25%] -rotate-3" },
  ];
  return (
    <div className="relative aspect-[16/7] overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(520px 320px at 50% 46%, rgba(0,170,170,.16), transparent 62%), radial-gradient(500px 320px at 92% 0%, rgba(244,185,167,.24), transparent 65%), linear-gradient(135deg, #FBF9F7, #F2FAF8)" }} />
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-teal-700/10" viewBox="0 0 800 350" fill="none" preserveAspectRatio="none">
        <path d="M-20 270C120 160 210 310 345 190S560 80 820 150" stroke="currentColor" strokeWidth="2" strokeDasharray="7 10" />
        <path d="M-30 110C130 210 250 45 410 115S620 275 830 70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 9" />
      </svg>
      <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] bg-white text-teal-700 shadow-[0_30px_60px_-30px_rgba(2,62,62,.45)] ring-1 ring-line sm:h-36 sm:w-36">
        <Icon name={article.icon} size={76} />
      </div>
      {satellites.map((item) => (
        <span key={item.icon + item.className} className={`absolute hidden h-14 w-14 place-items-center rounded-2xl bg-white/90 text-teal-700 shadow-sm ring-1 ring-line sm:grid ${item.className}`}>
          <Icon name={item.icon} size={26} duo="none" />
        </span>
      ))}
      <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-2 ring-1 ring-line">Answer page</span>
    </div>
  );
}

export function AnswerArticle({ article }: { article: AnswerArticleType }) {
  const doc = useMemo(() => parseAnswerArticle(article.body), [article.body]);
  const [active, setActive] = useState("quick-answer");
  const [progress, setProgress] = useState(0);
  const toc = [
    { id: "quick-answer", title: "Quick answer" },
    ...doc.sections.map((section) => ({ id: section.id, title: section.title })),
    ...(doc.faqs.length ? [{ id: "faqs", title: "Questions" }] : []),
  ];

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    toc.forEach((item) => { const el = document.getElementById(item.id); if (el) io.observe(el); });
    const on = () => {
      const body = document.getElementById("answer-body");
      if (!body) return;
      const rect = body.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, -rect.top / (rect.height - innerHeight))));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", on); };
  }, [article.slug]);

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-teal-700" style={{ transform: `scaleX(${progress})` }} />
      <header className="relative overflow-hidden pb-12 pt-8 lg:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(700px 480px at 90% 0%, rgba(244,185,167,.22), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2">
            <ol className="flex flex-wrap gap-2">
              <li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li>
              <li><a className="link-u hover:text-accent" href={route("/answers/")}>Answers</a></li><li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{article.category}</li>
            </ol>
          </nav>
          <div className="mx-auto mt-10 max-w-[54rem] text-center">
            <p className="eyebrow">{article.category} answers</p>
            <h1 className="display mt-5 text-[clamp(2.25rem,1.35rem+4vw,4.35rem)] leading-[1.04]">{article.title}</h1>
            <p className="mx-auto mt-6 max-w-[42rem] text-[1.15rem] leading-relaxed text-ink-2">{article.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[0.95rem] text-ink-2">
              <span className="inline-flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name="steth" size={18} /></span>Reviewed by <strong className="text-ink">{site.doctor.name}</strong></span>
              <span>Published {fmt(article.published)}</span>
              {article.updated && <span>Updated {fmt(article.updated)}</span>}
              <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={16} duo="none" />{article.readMins} min read</span>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-[64rem]"><HeroArt article={article} /></div>
        </div>
      </header>

      <div id="answer-body" className={`${wrap} grid gap-12 pb-24 lg:grid-cols-12`}>
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Contents" className="sticky top-28">
            <p className="eyebrow">Contents</p>
            <ol className="mt-4 max-h-[70vh] space-y-1 overflow-y-auto border-l border-line pr-2">
              {toc.map((item) => (
                <li key={item.id}><a href={`#${item.id}`} className={`-ml-px flex min-h-[42px] items-center border-l-2 pl-4 text-[0.94rem] transition ${active === item.id ? "border-teal-700 font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>{item.title}</a></li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="text-[1.08rem] leading-[1.78] text-ink-2 lg:col-span-7">
          <section id="quick-answer" className="scroll-mt-28 rounded-3xl bg-teal-50 p-7 ring-1 ring-teal-100" aria-labelledby="quick-answer-h">
            <p className="eyebrow">Quick answer</p>
            <h2 id="quick-answer-h" className="sr-only">Quick answer</h2>
            <p className="mt-4 text-[1.18rem] font-medium leading-relaxed text-ink">{renderInline(doc.quickAnswer)}</p>
            {doc.keyPoints.length > 0 && (
              <div className="mt-6 border-t border-teal-100 pt-5">
                <p className="font-semibold text-ink">Key points</p>
                <ul className="mt-3 space-y-3 text-ink">
                  {doc.keyPoints.map((item) => <li key={item} className="flex gap-3"><span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-700 text-white"><Icon name="check" size={12} duo="none" /></span><span>{renderInline(item)}</span></li>)}
                </ul>
              </div>
            )}
          </section>

          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 pt-14" aria-labelledby={`${section.id}-h`}>
              <h2 id={`${section.id}-h`} className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.35rem)] leading-tight text-ink">{section.title}</h2>
              <SectionBody section={section} />
            </section>
          ))}

          {doc.faqs.length > 0 && (
            <section id="faqs" className="scroll-mt-28 pt-14" aria-labelledby="faqs-h">
              <h2 id="faqs-h" className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.35rem)] text-ink">Questions patients ask</h2>
              <div className="mt-4">
                {doc.faqs.map((faq) => (
                  <details key={faq.q} className="group border-b border-line py-1">
                    <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink">
                      <h3 className="text-[1.05rem] leading-snug">{faq.q}</h3>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition group-open:rotate-45"><Icon name="plus" size={16} duo="none" /></span>
                    </summary>
                    <div className="pb-5"><p>{renderInline(faq.a)}</p></div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {doc.consult && (
            <section className="mt-14 rounded-3xl bg-panel p-7 text-panel-ink [&_a]:text-teal-200" aria-labelledby="consult-h">
              <p className="eyebrow !text-teal-200">Next step</p>
              <h2 id="consult-h" className="display mt-3 text-[2rem] leading-tight text-white">Consult {site.doctor.name}</h2>
              <p className="mt-4 text-[1.03rem] leading-relaxed text-panel-ink/90">{renderInline(doc.consult)}</p>
              <div className="on-panel mt-6 flex flex-wrap gap-3 [&_a.btn-primary]:!text-white [&_a.btn-ghost]:!text-panel-ink">
                <a href={askAbout(article.title.toLowerCase())} target="_blank" rel="noopener" className="btn btn-primary btn-split">Ask on WhatsApp <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
                <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost"><Icon name="phone" size={18} duo="none" /> Call the clinic</a>
              </div>
            </section>
          )}

          <section className="mt-10 grid gap-6 rounded-3xl bg-white p-7 ring-1 ring-line sm:grid-cols-[auto_1fr]" aria-label="Medical review">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name="steth" size={32} /></span>
            <div>
              <p className="font-semibold text-ink">Medically reviewed by {site.doctor.name}</p>
              <p className="mt-1 text-[1rem]">{site.doctor.degreesShort} · DMC Reg. No. 22969 · Last reviewed {fmt(article.updated ?? article.published)}</p>
              <p className="mt-3 text-[0.96rem]">This article is general information and does not replace a consultation. <a className="link-u text-accent" href={route("/editorial-policy/")}>How we write and review</a></p>
            </div>
          </section>

          {doc.references.length > 0 && (
            <section className="mt-10" aria-labelledby="src-h">
              <h2 id="src-h" className="eyebrow">Sources</h2>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-[0.96rem]">{doc.references.map((source) => <li key={source}>{source}</li>)}</ol>
              {doc.disclaimer && <p className="mt-4 text-[0.92rem] italic text-ink-2">{doc.disclaimer}</p>}
            </section>
          )}
        </article>
      </div>

      {doc.related.length > 0 && (
        <section className="border-t border-line bg-white py-20" aria-labelledby="rel-h">
          <div className={wrap}>
            <p className="eyebrow">Continue reading</p>
            <h2 id="rel-h" className="display mt-4 text-[clamp(1.8rem,1.3rem+1.8vw,2.6rem)]">Related <span className="accent">answers and care</span></h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {doc.related.map((item) => (
                <a key={item.href + item.label} href={route(item.href)} className="group flex min-h-[112px] flex-col justify-between rounded-3xl bg-paper p-6 ring-1 ring-line transition hover:ring-teal-700/40">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={relatedIcon(item.href)} size={22} /></span>
                  <span className="mt-5 font-semibold leading-snug">{item.label}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-accent">Read <Icon name="arrow" size={15} duo="none" className="transition group-hover:translate-x-1" /></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
