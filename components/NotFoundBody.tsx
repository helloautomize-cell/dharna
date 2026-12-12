import { route } from "@/lib/asset";
import { services } from "@/lib/content";
import { bookUrl } from "@/lib/whatsapp";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";

/* A lost-map illustration: a folded clinic map with a dotted path that ends at a pin. Static. */
function LostMap() {
  return (
    <svg viewBox="0 0 440 340" className="mx-auto w-full max-w-[460px]" aria-hidden="true">
      <defs>
        <linearGradient id="nf-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F3ECE5" /></linearGradient>
        <linearGradient id="nf-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0FCFC" /><stop offset="1" stopColor="#D2EFEE" /></linearGradient>
        <radialGradient id="nf-pin" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#FFE9EC" /><stop offset=".55" stopColor="#EBA3AD" /><stop offset="1" stopColor="#B9606E" /></radialGradient>
        <filter id="nf-ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#023E3E" floodOpacity=".16" /></filter>
      </defs>
      <circle cx="350" cy="70" r="64" fill="#FAD3D8" opacity=".45" />
      <circle cx="80" cy="270" r="52" fill="#BFEAE9" opacity=".5" />
      <g filter="url(#nf-ds)">
        <path d="M60 80 L160 56 L280 84 L380 60 V260 L280 284 L160 256 L60 280 Z" fill="url(#nf-a)" />
        <path d="M160 56 L280 84 V284 L160 256 Z" fill="url(#nf-b)" />
      </g>
      <path d="M100 236 C130 200 120 170 160 160 S220 180 236 140 S300 110 320 136" stroke="#086F6F" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
      <g transform="translate(330 128)" filter="url(#nf-ds)">
        <path d="M0 -44 C-22 -44 -34 -28 -34 -12 C-34 12 0 34 0 34 C0 34 34 12 34 -12 C34 -28 22 -44 0 -44 Z" fill="url(#nf-pin)" />
        <circle cy="-12" r="12" fill="#fff" />
        <text y="-6.5" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" fontStyle="italic" fill="#B9606E">?</text>
      </g>
      <circle cx="100" cy="236" r="9" fill="#086F6F" /><circle cx="100" cy="236" r="16" fill="#086F6F" opacity=".15" />
    </svg>
  );
}

export function NotFoundBody() {
  const picks = ["/services/infertility-treatment-in-delhi/", "/services/antenatal-checkup-care/", "/services/high-risk-pregnancy-specialist-in-dwarka/", "/services/fibroids-treatment-delhi/", "/services/laparoscopic-surgery-delhi/", "/services/pcos-management/"];
  const list = services.filter((s) => picks.includes(s.slug));
  return (
    <section className="relative overflow-hidden py-20 lg:py-28" aria-labelledby="nf-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(700px 480px at 90% 0%, rgba(244,185,167,.22), transparent 60%), radial-gradient(700px 460px at 0% 100%, rgba(0,170,170,.1), transparent 60%)" }} />
      <div className={`${wrap} relative grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className="eyebrow">Error 404</p>
          <h1 id="nf-title" className="display mt-6 text-[clamp(2.8rem,1.6rem+5vw,5.6rem)] leading-[0.98]">This page took <span className="accent">a different turn.</span></h1>
          <p className="mt-6 max-w-[34rem] text-[1.14rem] leading-relaxed text-ink-2">The link may be old, or the page may have moved when the website was rebuilt. Everything is still here. Pick a place to start, or ask us on WhatsApp.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={route("/")} className="btn btn-primary btn-split">Go to the home page <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
            <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-ghost"><Icon name="whatsapp" size={18} duo="none" /> Ask on WhatsApp</a>
          </div>
        </div>
        <div className="lg:col-span-6"><LostMap /></div>
      </div>
      <div className={`${wrap} relative mt-20`}>
        <p className="eyebrow">Popular pages</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.slug}><a href={route(s.slug)} className="flex min-h-[72px] items-center gap-4 rounded-2xl bg-white px-5 ring-1 ring-line transition hover:ring-teal-700/40"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700"><Icon name={s.icon} size={22} /></span><span className="font-semibold">{s.title}</span></a></li>
          ))}
          {[["Your first visit", "/first-visit/", "notes"], ["About Dr. Gupta", "/about-us/", "steth"], ["Visit us", "/contact/", "pin"]].map(([t, h, i]) => (
            <li key={h}><a href={route(h)} className="flex min-h-[72px] items-center gap-4 rounded-2xl bg-white px-5 ring-1 ring-line transition hover:ring-teal-700/40"><span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700"><Icon name={i as "pin"} size={22} /></span><span className="font-semibold">{t}</span></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
