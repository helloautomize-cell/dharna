import { services, type Service } from "@/lib/content";
import { guides, navGroups } from "@/lib/guides";
import { route } from "@/lib/asset";
import { bookUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site-config";
import { CareDefs, careArt } from "./CareArt";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";

const groupIntro: Record<(typeof navGroups)[number], string> = {
  Fertility: "For couples trying now or planning ahead: tests for both partners, timing, ovulation support and treatment choices explained step by step.",
  Pregnancy: "Care from the first positive test through birth and recovery, including pregnancies that need closer monitoring.",
  Gynaecology: "Periods, PCOS, fibroids, endometriosis, contraception and preventive checks, with treatment choices explained honestly.",
  Surgery: "Keyhole, hysteroscopic and robot-assisted surgery: what each operation involves, when it may help, and what recovery is like.",
  Midlife: "Perimenopause and menopause care, with attention to symptoms, sleep, mood, bones, heart health and life after 40.",
};

const groupSlug = (group: string) => group.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const guideFor = (slug: string) => guides.find((g) => g.slug === slug);

function TitleWithAccent({ title, accent }: { title: string; accent: string }) {
  const i = title.indexOf(accent);
  if (i < 0) return <>{title}</>;
  return <>{title.slice(0, i)}<span className="accent">{accent}</span>{title.slice(i + accent.length)}</>;
}

function ServiceRow({ s }: { s: Service }) {
  const Art = careArt[s.icon] ?? careArt.seed;
  const guide = guideFor(s.slug);
  return (
    <li className="border-t border-line first:border-t-0">
      <a href={route(s.slug)} aria-label={`Read the ${s.title} guide`} className="group grid grid-cols-[92px_1fr] gap-4 py-5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-5 lg:grid-cols-[180px_1fr_auto] lg:py-7">
        <span className="block overflow-hidden rounded-[1.35rem] ring-1 ring-line">
          <Art className="aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        </span>
        <span className="min-w-0">
          <span className="display block text-[clamp(1.55rem,1.25rem+1vw,2.05rem)] leading-[1.12] text-ink transition-colors group-hover:text-accent"><TitleWithAccent title={s.title} accent={s.accent} /></span>
          <span className="mt-2 block max-w-[42rem] text-[1rem] leading-relaxed text-ink-2">{s.line}</span>
          {guide && <span className="mt-3 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-2">Reviewed {guide.reviewed}</span>}
        </span>
        <span className="hidden h-12 w-12 place-items-center rounded-full ring-1 ring-line transition group-hover:border-transparent group-hover:bg-teal-700 group-hover:text-white lg:grid" aria-hidden="true"><Icon name="arrow" size={20} duo="none" /></span>
      </a>
    </li>
  );
}

/** Static, crawlable treatment hub. Grouped editorial rows are used instead of the interactive home-page filter. */
export function ServicesHub() {
  return (
    <>
      <CareDefs />
      <section className="relative overflow-hidden pb-14 pt-8 lg:pb-20 lg:pt-12" aria-labelledby="services-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(760px 480px at 88% 0%, rgba(244,185,167,.24), transparent 62%), radial-gradient(760px 520px at 0% 100%, rgba(0,170,170,.11), transparent 62%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2">
            <ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Areas of care</li></ol>
          </nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">{services.length} reviewed treatment guides</p>
              <h1 id="services-title" className="display mt-5 text-[clamp(2.8rem,1.6rem+5vw,5.6rem)] leading-[0.98]">Areas of care in Dwarka, <span className="accent">in plain words.</span></h1>
              <p className="mt-6 max-w-[42rem] text-[1.14rem] leading-relaxed text-ink-2">Detailed guides written and medically reviewed by {site.doctor.name}. Start with the stage or symptom that sounds closest to you. Each guide explains what it is, the choices, the steps, the risks, warning signs and the questions women usually ask.</p>
            </div>
            <div className="rounded-[1.8rem] bg-white p-6 ring-1 ring-line lg:col-span-4">
              <p className="font-semibold">Care setting</p>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2">Consultations are at Women Care Clinic in Sector 22, Dwarka. Surgery and deliveries are planned at Venkateshwar Hospital.</p>
              <a href={bookUrl} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">Ask which guide fits <Icon name="arrow" size={16} duo="none" /></a>
            </div>
          </div>
          <nav aria-label="Care groups" className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {navGroups.map((group) => {
              const n = services.filter((s) => s.group === group).length;
              return <a key={group} href={`#${groupSlug(group)}`} className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-5 text-[0.95rem] font-semibold ring-1 ring-line transition hover:ring-teal-700/50">{group}<span className="font-mono text-[0.7rem] text-ink-2">{String(n).padStart(2, "0")}</span></a>;
            })}
          </nav>
        </div>
      </section>

      <div className={`${wrap} pb-8`}>
        {navGroups.map((group) => {
          const list = services.filter((s) => s.group === group);
          return (
            <section key={group} id={groupSlug(group)} className="scroll-mt-28 border-t border-line py-12 lg:py-16" aria-labelledby={`${groupSlug(group)}-title`}>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <p className="eyebrow">{String(list.length).padStart(2, "0")} guides</p>
                    <h2 id={`${groupSlug(group)}-title`} className="display mt-3 text-[clamp(2rem,1.4rem+2vw,3.1rem)] leading-[1.05]">{group}<span className="accent">.</span></h2>
                    <p className="mt-4 max-w-[28rem] text-[1.02rem] leading-relaxed text-ink-2">{groupIntro[group]}</p>
                  </div>
                </div>
                <ul className="lg:col-span-8">
                  {list.map((s) => <ServiceRow key={s.slug} s={s} />)}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <section className={`${wrap} pb-20 lg:pb-24`} aria-labelledby="services-next-title">
        <div className="grid gap-8 overflow-hidden rounded-[2.2rem] bg-panel p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-teal-200">Not sure where to start?</p>
            <h2 id="services-next-title" className="display mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.4rem)] leading-[1.05]">Start with your first <span className="accent !text-teal-200">visit.</span></h2>
            <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-relaxed text-panel-ink/85">You do not need to diagnose yourself before booking. Bring your reports and your questions; the plan is made after listening, examination and any tests that are actually needed.</p>
          </div>
          <div className="grid gap-3 lg:col-span-5">
            <a href={route("/first-visit/")} className="flex min-h-[72px] items-center justify-between gap-4 rounded-2xl bg-white/10 px-5 ring-1 ring-white/15 transition hover:bg-white/15"><span><b className="font-semibold">Your first visit</b><span className="block text-[0.92rem] text-panel-ink/75">What to bring and what happens</span></span><Icon name="arrow" size={20} duo="none" /></a>
            <a href={route("/faq/")} className="flex min-h-[72px] items-center justify-between gap-4 rounded-2xl bg-white/10 px-5 ring-1 ring-white/15 transition hover:bg-white/15"><span><b className="font-semibold">Patient questions</b><span className="block text-[0.92rem] text-panel-ink/75">Plain answers before you book</span></span><Icon name="arrow" size={20} duo="none" /></a>
            <a href={route("/contact/")} className="flex min-h-[72px] items-center justify-between gap-4 rounded-2xl bg-white/10 px-5 ring-1 ring-white/15 transition hover:bg-white/15"><span><b className="font-semibold">Visit us</b><span className="block text-[0.92rem] text-panel-ink/75">Hours, directions and phone numbers</span></span><Icon name="arrow" size={20} duo="none" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
