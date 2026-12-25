import { route } from "@/lib/asset";
import { answers } from "@/lib/answers";
import type { IconName } from "@/lib/content";
import { site } from "@/lib/site-config";
import { Icon } from "./Icon";

const wrap = "mx-auto max-w-[1320px] px-5 lg:px-8";
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export function AnswersHub() {
  const list = [...answers].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-8 lg:pb-20 lg:pt-12" aria-labelledby="answers-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(800px 500px at 90% 0%, rgba(244,185,167,.25), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(0,170,170,.12), transparent 60%)" }} />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2">
            <ol className="flex gap-2"><li><a className="link-u hover:text-accent" href={route("/")}>Home</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-ink">Answers</li></ol>
          </nav>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow about-rise">Answer pages · clear, direct and doctor-reviewed</p>
              <h1 id="answers-title" className="display about-rise mt-6 text-[clamp(2.8rem,1.6rem+5vw,5.8rem)] leading-[0.98]" style={{ ["--d" as string]: "80ms" }}>Straight answers <span className="accent">before you visit.</span></h1>
            </div>
            <p className="about-rise text-[1.1rem] leading-relaxed text-ink-2 lg:col-span-4" style={{ ["--d" as string]: "200ms" }}>Short, practical explanations of common fertility, pregnancy, gynaecology and surgery questions, each reviewed by {site.doctor.name} and written for families in Delhi.</p>
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-20 lg:pb-24`} aria-labelledby="answers-list">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="answers-list" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)]">Fertility, pregnancy, gynaecology and surgery <span className="accent">questions</span></h2>
          <p className="text-[1rem] text-ink-2">{list.length} doctor-reviewed answer pages</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((article, i) => (
            <a key={article.slug} href={route(`/answers/${article.slug}/`)} className="group flex flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(2,62,62,.45)] hover:ring-teal-700/40" data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
              <div className="flex items-start justify-between gap-5">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition-transform duration-300 group-hover:scale-105"><Icon name={article.icon} size={30} /></span>
                <span className="rounded-full bg-paper px-3 py-1 text-[0.82rem] font-semibold text-ink-2 ring-1 ring-line">{article.category}</span>
              </div>
              <h3 className="display mt-7 text-[1.55rem] leading-[1.16]">{article.title}</h3>
              <p className="mt-4 flex-1 text-[0.99rem] leading-relaxed text-ink-2">{article.description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-[0.88rem] text-ink-2">
                <span>{fmt(article.published)}</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={15} duo="none" />{article.readMins} min</span>
                <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-accent">Read answer <Icon name="arrow" size={15} duo="none" className="transition group-hover:translate-x-1" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white py-20" aria-labelledby="answers-promise">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <h2 id="answers-promise" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)] leading-tight lg:col-span-4">Written to be <span className="accent">useful.</span></h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {[
              ["check", "Answer first", "The short answer appears at the top, followed by the detail behind it."],
              ["steth", "Reviewed by the doctor", `Every page is checked by ${site.doctor.name} and carries its review date.`],
              ["notes", "Sources listed", "Guidelines and standard references are named at the end of each page."],
              ["hands", "Plain words", "Medical terms are explained without fear, pressure or inflated promises."],
            ].map(([icon, heading, text]) => (
              <li key={heading} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon name={icon as IconName} size={24} /></span>
                <span><span className="block text-[1.08rem] font-semibold">{heading}</span><span className="mt-1 block text-[1rem] text-ink-2">{text}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
