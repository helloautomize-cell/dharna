"use client";
import { useEffect, useRef, useState } from "react";
import { services, type Service } from "@/lib/content";
import { askAbout } from "@/lib/whatsapp";
import { route } from "@/lib/asset";
import { Icon } from "./Icon";
import { CareDefs, careArt } from "./CareArt";
import { spotHandlers } from "./hooks";

const groups = ["All", "Fertility", "Pregnancy", "Surgery", "Gynaecology", "Midlife"] as const;

function TitleWithAccent({ title, accent }: { title: string; accent: string }) {
  const i = title.indexOf(accent);
  if (i < 0) return <>{title}</>;
  return <>{title.slice(0, i)}<span className="accent">{accent}</span>{title.slice(i + accent.length)}</>;
}

function Card({ s, i }: { s: Service; i: number }) {
  const Art = careArt[s.icon] ?? careArt.seed;
  const h = spotHandlers(true);
  return (
    <article {...h} className="spot tilt group relative rounded-[2rem] bg-white p-3 shadow-[0_24px_60px_-40px_rgba(2,62,62,.45)] ring-1 ring-line/80 transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(2,62,62,.55)]"
      style={{ animation: `pop-in .8s var(--ease-soft) both`, animationDelay: `${(i % 6) * 70}ms` }}>
      <div className="overflow-hidden rounded-[1.5rem]">
        <Art className="aspect-[5/3] w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
      </div>
      <div className="flex flex-col px-4 pb-4 pt-5 sm:min-h-[16.5rem]">
        <p className="eyebrow !text-[0.68rem]">{s.group}</p>
        <h3 className="display mt-2 text-[1.7rem] leading-[1.12]"><TitleWithAccent title={s.title} accent={s.accent} /></h3>
        <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-2">{s.line}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
          <a href={askAbout(s.title.toLowerCase())} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">
            Ask about this <Icon name="arrow" size={18} duo="none" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href={route(s.slug)} className="link-u inline-flex min-h-[44px] items-center text-[0.92rem] text-ink-2 hover:text-ink">Read the guide</a>
        </div>
      </div>
    </article>
  );
}

/** Areas of care: illustrated, animated cards in a staggered three-column grid with the middle column offset by half a card. */
export function Services() {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const firstCol = useRef<HTMLDivElement>(null);
  const [half, setHalf] = useState(0);
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const f = () => setCols(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    f(); window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const list = group === "All" ? services : services.filter((s) => s.group === group);
  const columns: { s: Service; i: number }[][] = Array.from({ length: cols }, () => []);
  list.forEach((s, i) => columns[i % cols].push({ s, i }));
  // Side columns line up; the middle column starts half a card lower.
  useEffect(() => {
    const el = firstCol.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    const ro = new ResizeObserver(() => setHalf(Math.round(el.offsetHeight / 2)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [group, cols]);

  return (
    <section id="care" className="relative py-20 lg:py-28" aria-labelledby="care-title">
      <CareDefs />
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">Areas of care</p>
            <h2 id="care-title" className="display h2 mt-4">What Dr. Gupta <span className="accent">looks after.</span></h2>
          </div>
          <div className="text-ink-2 lg:col-span-5 lg:pb-2" data-reveal>
            <p>Fertility, pregnancy, surgery and midlife care, grouped the way women usually ask about them.</p>
            <a href={route("/services/")} className="link-u mt-3 inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">Open the full Areas of care hub <Icon name="arrow" size={16} duo="none" /></a>
          </div>
        </div>

        <ul className="mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Filter by group">
          {groups.map((g) => {
            const n = g === "All" ? services.length : services.filter((s) => s.group === g).length;
            return (
              <li key={g}>
                <button type="button" onClick={() => setGroup(g)} aria-pressed={group === g}
                  className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-5 text-[0.95rem] transition ${group === g ? "bg-ink text-white" : "bg-white ring-1 ring-line hover:ring-teal-600"}`}>
                  {g} <span className={`font-mono text-[0.7rem] ${group === g ? "text-teal-200" : "text-ink-2"}`}>{String(n).padStart(2, "0")}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div key={group} className="mt-10 grid items-start gap-6" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {columns.map((c, k) => (
            <div key={k} ref={k === 0 ? firstCol : undefined} className="grid gap-6" style={{ marginTop: cols === 3 && k === 1 ? half : undefined }}>
              {c.map(({ s, i }) => <Card key={s.slug} s={s} i={i} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
