import Image from "next/image";
import { img } from "@/lib/asset";
import { Icon } from "./Icon";
import { HeroOrnament } from "./Illustrations";
import { StatusChip } from "./StatusChip";
import { site } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* soft brand wash + grain */}
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "var(--brand-wash)" }} />
      <div aria-hidden="true" className="paper-grain absolute inset-0 -z-10 opacity-70" />
      {/* giant faint editorial word */}
      <p aria-hidden="true" className="display pointer-events-none absolute -right-6 bottom-[-0.18em] -z-10 select-none text-[clamp(8rem,22vw,22rem)] italic leading-none text-teal-700/[0.06]">
        Women
      </p>

      <div className="mx-auto max-w-[1320px] px-5 pt-6 pb-14 lg:px-8 lg:pt-10 lg:pb-24">
        {/* magazine masthead */}
        <div className="flex items-center justify-between gap-4 whitespace-nowrap border-b border-ink/15 pb-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
          <span>The women&rsquo;s health issue</span>
          <span className="hidden sm:inline">Obstetrics · Gynaecology · Fertility</span>
          <span>Dwarka, New Delhi</span>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2 text-teal-800">
              <Image src={img("/images/dr-headshot.jpg")} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white lg:hidden" />
              <span className="hidden h-7 w-7 place-items-center rounded-full bg-white text-teal-700 shadow-sm lg:grid"><Icon name="mother" size={16} duo="rose" /></span>
              <span><span className="sm:hidden">{site.doctor.name} · Gynaecologist</span><span className="hidden sm:inline">Obstetrician, gynaecologist and laparoscopic surgeon</span></span>
            </p>
            <h1 id="hero-title" className="display h1 mt-5 text-ink">
              Every stage of womanhood, <span className="accent">carefully</span> held.
            </h1>
            <p className="mt-6 max-w-[34rem] text-[1.12rem] leading-relaxed text-ink-2">
              {site.doctor.name} cares for women from first periods to menopause, through fertility, pregnancy and keyhole surgery.
              {" "}<span className="hidden sm:inline">Evening clinic in Sector 22, Dwarka. </span>Surgery and deliveries at Venkateshwar Hospital, where she is Associate Director of Obstetrics and Gynaecology.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split">
                Book on WhatsApp <span className="orb"><Icon name="arrow" size={18} duo="none" /></span>
              </a>
              <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost"><Icon name="phone" size={18} duo="none" /> Call {site.phones[0].display}</a>
            </div>
            <StatusChip className="mt-6" />
            <a href="#finder" className="mt-8 hidden items-center gap-2 text-[0.95rem] font-semibold text-accent lg:inline-flex">
              <span className="link-u">Not sure where to start? Tell us what is happening</span>
              <Icon name="arrow" size={18} duo="none" className="rotate-90" />
            </a>
          </div>

          {/* portrait arch */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <HeroOrnament className="absolute -inset-x-10 -top-10 -z-0 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" />
            <div className="relative z-10 mx-auto aspect-[4/5] w-[82%] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-teal-100 shadow-[0_40px_80px_-40px_rgba(2,62,62,.55)] ring-1 ring-white/60">
              <Image
                src={img("/images/dr-portrait-coat.jpg")}
                alt="Dr. Dharna Gupta in her white coat"
                fill priority sizes="(min-width:1024px) 34vw, 80vw"
                className="object-cover object-[50%_20%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/35 via-transparent to-transparent" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

const marqueeItems: [string, string][] = [
  ["20+ years in", "obstetrics and gynaecology"],
  ["DNB", "examiner"],
  ["Associate Director,", "Venkateshwar Hospital"],
  ["Laparoscopic and", "robotic surgery"],
  ["Minimal access surgery,", "AIIMS course"],
  ["Menopause and", "midlife health"],
  ["Life member,", "FOGSI"],
  ["Registered,", "Delhi Medical Council"],
];

export function CredMarquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {marqueeItems.map(([a, b], i) => (
        <li key={i} className="flex items-center gap-3 whitespace-nowrap text-[1.35rem] lg:text-[1.7rem]">
          <span className="display">{a}</span> <span className="accent">{b}</span>
          <span className="ml-9 text-teal-500" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Credentials" className="border-y border-line bg-white/60 py-5">
      <div className="marquee" tabIndex={0}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
