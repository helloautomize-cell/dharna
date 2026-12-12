import Image from "next/image";
import { img } from "@/lib/asset";
import { Icon } from "./Icon";
import { askAbout } from "@/lib/whatsapp";
import type { IconName } from "@/lib/content";

const techniques: { icon: IconName; title: string; accent: string; line: string; href: string }[] = [
  { icon: "scope", title: "Laparoscopy", accent: "keyhole", line: "Two to four small cuts and a camera. Used for fibroids, cysts, endometriosis and hysterectomy.", href: "/services/laparoscopic-surgery-delhi/" },
  { icon: "lens", title: "Hysteroscopy", accent: "no cut", line: "A thin camera passed through the cervix to see and treat inside the womb.", href: "/services/hysteroscopic-surgery-delhi/" },
  { icon: "robot", title: "Robot-assisted", accent: "steady", line: "Robotic arms hold the instruments; the surgeon controls every movement from a console.", href: "/services/robotic-surgery-delhi/" },
];

const flow = [
  { k: "Before", t: "Your scans reviewed, the reason for surgery explained, and other options discussed first." },
  { k: "During", t: "Surgery at Venkateshwar Hospital, with an anaesthetist and a full theatre team." },
  { k: "After", t: "Recovery is usually quicker after keyhole surgery. Stitches and healing are checked in clinic." },
];

export function Surgery() {
  return (
    <section id="surgery" className="bg-paper-2/70 px-5 py-20 lg:px-8 lg:py-28" aria-labelledby="surgery-title">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* tall photo */}
          <figure className="relative min-h-[420px] overflow-hidden rounded-[2rem] lg:col-span-5 lg:row-span-2" data-reveal="scale">
            <Image src={img("/images/robotic-console-1.jpg")} alt="Dr. Dharna Gupta seated at the robotic surgery console" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition duration-[1.6s] hover:scale-105" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/70 via-teal-950/10 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 text-white">
              <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8rem]"><span className="h-1.5 w-1.5 rounded-full bg-teal-300" /> In theatre · a real operation</span>
            </figcaption>
          </figure>

          {/* heading tile */}
          <div className="flex flex-col justify-between rounded-[2rem] bg-white p-8 ring-1 ring-line lg:col-span-7 lg:p-10" data-reveal>
            <div>
              <p className="eyebrow">Gynaecological surgery</p>
              <h2 id="surgery-title" className="display h2 mt-4">Small incisions. <span className="accent">Steady</span> hands.</h2>
              <p className="mt-5 max-w-[36rem] text-[1.08rem] text-ink-2">
                Dr. Gupta holds a Fellowship in Minimal Access Surgery and trained in robot-assisted surgery. Where it is safe and suitable, she operates through small cuts, so most women go home sooner and with less pain.
              </p>
            </div>
            <a href={askAbout("gynaecological surgery")} target="_blank" rel="noopener" className="btn btn-primary btn-split mt-8 self-start">
              Ask whether surgery is needed <span className="orb"><Icon name="arrow" size={18} duo="none" /></span>
            </a>
          </div>

          {/* techniques */}
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {techniques.map((t, i) => (
              <li key={t.title} className="group relative flex flex-col rounded-[2rem] bg-white p-6 ring-1 ring-line transition hover:ring-teal-500" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-800 transition group-hover:bg-teal-700 group-hover:text-white"><Icon name={t.icon} size={30} duo="none" /></span>
                <p className="mt-5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-rose-700">{t.accent}</p>
                <h3 className="display mt-1 text-[1.5rem]">
                  <a href={t.href} className="after:absolute after:inset-0 after:rounded-[2rem]">{t.title}</a>
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{t.line}</p>
              </li>
            ))}
          </ul>

          {/* console photo */}
          <figure className="relative min-h-[300px] overflow-hidden rounded-[2rem] lg:col-span-4" data-reveal="scale">
            <Image src={img("/images/surgery-robotic-team.jpg")} alt="Dr. Dharna Gupta with her surgical team in the operating theatre" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover object-[50%_35%]" />
            <figcaption className="absolute bottom-4 left-4"><span className="glass-light inline-flex rounded-full px-3 py-1.5 text-[0.8rem] font-semibold">At the robotic console</span></figcaption>
          </figure>

          {/* before during after */}
          <div className="rounded-[2rem] bg-panel p-8 text-panel-ink on-panel lg:col-span-8" data-reveal>
            <p className="eyebrow">A typical path · every plan is made for the patient</p>
            <ol className="mt-6 grid gap-6 sm:grid-cols-3">
              {flow.map((f, i) => (
                <li key={f.k} className="relative">
                  <p className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 font-mono text-[0.75rem] text-teal-200 ring-1 ring-white/20">0{i + 1}</span>
                    <span className="display text-[1.5rem]">{f.k}</span>
                  </p>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-panel-ink/80">{f.t}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
