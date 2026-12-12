"use client";
import { useEffect, useState } from "react";
import { route } from "@/lib/asset";
import { site } from "@/lib/site-config";
import { legalDocs, type LegalDoc } from "@/lib/legal";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/* Static paper-and-seal illustration for the legal hero. No motion, no glow. */
function SealArt({ icon }: { icon: LegalDoc["icon"] }) {
  return (
    <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[420px]" aria-hidden="true">
      <svg viewBox="0 0 400 340" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="lg-paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F4EEE8" /></linearGradient>
          <radialGradient id="lg-seal" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#7CD3D2" /><stop offset=".6" stopColor="#138E8E" /><stop offset="1" stopColor="#045757" /></radialGradient>
          <filter id="lg-ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#023E3E" floodOpacity=".16" /></filter>
        </defs>
        <circle cx="300" cy="70" r="70" fill="#FAD3D8" opacity=".5" />
        <circle cx="70" cy="260" r="50" fill="#BFEAE9" opacity=".55" />
        <g filter="url(#lg-ds)" transform="rotate(-6 200 170)">
          <rect x="96" y="40" width="210" height="260" rx="18" fill="url(#lg-paper)" />
        </g>
        <g filter="url(#lg-ds)">
          <rect x="112" y="30" width="210" height="260" rx="18" fill="url(#lg-paper)" />
          {[70, 92, 114, 150, 172, 194, 216].map((y, i) => <rect key={y} x="140" y={y} width={i === 0 || i === 3 ? 90 : i % 2 ? 150 : 128} height={i === 0 || i === 3 ? 10 : 7} rx="4" fill={i === 0 || i === 3 ? "#414143" : "#D9D2CB"} opacity={i === 0 || i === 3 ? 0.75 : 1} />)}
          <path d="M140 258 C156 246 170 268 186 254 S214 248 226 256" stroke="#086F6F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
        <g filter="url(#lg-ds)" transform="translate(300 240)">
          {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 40} cy={Math.sin(a) * 40} r="9" fill="url(#lg-seal)" />; })}
          <circle r="40" fill="url(#lg-seal)" />
          <circle r="29" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 4" />
          <ellipse cx="-12" cy="-16" rx="12" ry="6" fill="#fff" opacity=".35" transform="rotate(-30 -12 -16)" />
        </g>
      </svg>
      <span className="absolute grid h-12 w-12 place-items-center text-white" style={{ left: "75%", top: "70.6%", transform: "translate(-50%,-50%)" }}><Icon name={icon} size={30} duo="none" /></span>
    </div>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const [active, setActive] = useState(doc.sections[0].id);
  useEffect(() => {
    const els = doc.sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [doc]);
  const others = legalDocs.filter((d) => d.slug !== doc.slug);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-8 lg:pb-20 lg:pt-12" aria-labelledby="lg-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(700px 480px at 92% 0%, rgba(244,185,167,.22), transparent 60%), radial-gradient(700px 460px at 0% 100%, rgba(0,170,170,.1), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2"><ol className="flex flex-wrap gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li>Policies</li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">{doc.title}</li></ol></nav>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow about-rise">Policies · {doc.short}</p>
              <h1 id="lg-title" className="display about-rise mt-6 text-[clamp(2.6rem,1.5rem+4.4vw,5rem)] leading-[1]" style={{ ["--d" as string]: "80ms" }}>{doc.title}</h1>
              <p className="about-rise mt-7 max-w-[40rem] text-[1.14rem] leading-relaxed text-ink-2" style={{ ["--d" as string]: "200ms" }}>{doc.intro}</p>
              <div className="about-rise mt-8 flex flex-wrap items-center gap-3 text-[0.95rem]" style={{ ["--d" as string]: "300ms" }}>
                <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-4 ring-1 ring-line"><Icon name="clock" size={18} duo="none" className="text-accent" /> Last updated {fmt(site.legalLastUpdated)}</span>
                <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#FFF4E5] px-4 text-[#8A5A1F] ring-1 ring-[#F1D7B4]">Draft for legal review</span>
                <button type="button" onClick={() => window.print()} className="btn btn-ghost print:hidden">Print or save as PDF</button>
              </div>
            </div>
            <div className="lg:col-span-5"><SealArt icon={doc.icon} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 pb-24 lg:grid-cols-12 lg:pb-32`}>
        <aside className="lg:col-span-3 print:hidden">
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 space-y-1 border-l border-line">
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className={`-ml-px flex min-h-[44px] items-center gap-3 border-l-2 pl-4 text-[0.98rem] transition ${active === s.id ? "border-teal-700 font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>
                    <span className="font-mono text-[0.78rem] text-ink-2">{String(i + 1).padStart(2, "0")}</span>{s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="lg:col-span-8 lg:col-start-5">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-line py-10 first:pt-0" aria-labelledby={`${s.id}-h`}>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.85rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h2 id={`${s.id}-h`} className="display text-[clamp(1.6rem,1.2rem+1.4vw,2.2rem)] leading-tight">{s.h}</h2>
              </div>
              <div className="mt-5 space-y-4 pl-0 text-[1.08rem] leading-relaxed text-ink-2 sm:pl-10">
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && (
                  <ul className="space-y-3">
                    {s.list.map((t) => (
                      <li key={t} className="flex gap-3"><span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700"><Icon name="check" size={13} duo="none" /></span><span>{t}</span></li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          <div className="mt-10 rounded-3xl bg-panel p-8 text-panel-ink">
            <p className="eyebrow !text-teal-300">Questions about this page</p>
            <p className="mt-3 text-[1.08rem] leading-relaxed">Write to {site.email.user}<span aria-hidden="true">&#8203;</span>&#64;{site.email.host} or message the clinic on WhatsApp. We reply within 7 working days.</p>
          </div>
        </article>
      </section>

      <section className="border-t border-line bg-white py-20 print:hidden" aria-labelledby="lg-more">
        <div className={wrap}>
          <h2 id="lg-more" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.6rem)]">Other <span className="accent">policies</span></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d) => (
              <a key={d.slug} href={route(d.slug)} className="group flex min-h-[120px] items-start gap-4 rounded-3xl bg-paper p-6 ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-teal-700/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={d.icon} size={24} /></span>
                <span><span className="block text-[1.1rem] font-semibold">{d.title}</span><span className="mt-1 block text-[0.96rem] text-ink-2">{d.short}</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
