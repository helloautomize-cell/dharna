"use client";
import Image from "next/image";
import { img } from "@/lib/asset";
import { Icon } from "./Icon";
import { CountUp, useInView, useReducedMotion, useScrollProgress } from "./hooks";
import { site } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";


/* ---------- chapter plates: static editorial illustrations (gradients come from CareDefs) ---------- */
const Plate = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 400 300" fill="none" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="300" fill={`url(#${bg})`} />
    <path d="M-10 236 C80 214 150 250 230 236 S350 210 410 224 V310 H-10 Z" fill="#fff" opacity=".5" />
    {children}
  </svg>
);
const Shadow = ({ x, y, rx }: { x: number; y: number; rx: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.1} fill="#023E3E" opacity=".14" filter="url(#ca-blur)" />;

/* 2004: medical college. Books, a stethoscope and a first white coat. */
function ArtBook() {
  return (
    <Plate bg="ca-teal-bg">
      <path d="M40 40 h120 v120 h-120 z" fill="#fff" opacity=".55" />
      <path d="M52 52 h44 v96 h-44 z M104 52 h44 v96 h-44 z" fill="#DDF3F2" />
      <path d="M40 40 C40 10 160 10 160 40" fill="#fff" opacity=".55" />
      <Shadow x={150} y={250} rx={110} />
      <g filter="url(#ca-ds)">
        <rect x="64" y="214" width="170" height="30" rx="6" fill="url(#ca-teal-d)" />
        <rect x="70" y="219" width="158" height="6" rx="3" fill="#fff" opacity=".25" />
        <rect x="80" y="186" width="150" height="28" rx="6" fill="url(#ca-rose)" />
        <rect x="86" y="191" width="138" height="5" rx="2.5" fill="#fff" opacity=".3" />
        <rect x="72" y="160" width="140" height="26" rx="6" fill="url(#ca-sand)" />
        <rect x="78" y="165" width="128" height="5" rx="2.5" fill="#fff" opacity=".45" />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M110 160 C104 120 130 104 150 120 C168 134 160 160 150 176" stroke="url(#ca-plum)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M150 176 C148 196 176 204 190 194" stroke="url(#ca-plum)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="198" cy="190" r="14" fill="url(#ca-white)" /><circle cx="198" cy="190" r="7" fill="url(#ca-teal)" />
      </g>
      <Shadow x={300} y={254} rx={60} />
      <g filter="url(#ca-ds)">
        <path d="M300 60 v22" stroke="#8A6A4A" strokeWidth="5" strokeLinecap="round" />
        <path d="M300 82 C286 82 278 90 278 98 H322 C322 90 314 82 300 82 Z" fill="#8A6A4A" />
        <path d="M262 100 C262 94 276 90 300 90 C324 90 338 94 338 100 L348 244 H252 Z" fill="url(#ca-white)" />
        <path d="M282 92 L300 150 L318 92" fill="#E7EEEE" />
        <path d="M300 150 V244" stroke="#D5E0E0" strokeWidth="2" />
        <rect x="312" y="170" width="20" height="16" rx="3" fill="#E7EEEE" />
        <path d="M316 168 v-8" stroke="url(#ca-teal-d)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="304" cy="166" r="2.5" fill="#D5E0E0" /><circle cx="304" cy="190" r="2.5" fill="#D5E0E0" />
      </g>
    </Plate>
  );
}

/* 2009: the specialist diploma in obstetrics and gynaecology. */
function ArtScroll() {
  return (
    <Plate bg="ca-rose-bg">
      <Shadow x={200} y={252} rx={140} />
      <g filter="url(#ca-ds)" transform="rotate(-8 200 190)">
        <rect x="80" y="170" width="240" height="46" rx="23" fill="url(#ca-sand)" />
        <ellipse cx="320" cy="193" rx="12" ry="23" fill="#E9C49A" />
        <ellipse cx="320" cy="193" rx="5" ry="11" fill="#C99C68" />
        <rect x="180" y="166" width="26" height="54" rx="4" fill="url(#ca-rose)" />
        <path d="M184 220 l-10 36 l18 -10 l8 16 l6 -42" fill="#B9606E" />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M120 96 L210 64 L300 96 L210 128 Z" fill="url(#ca-teal-d)" />
        <path d="M150 108 V138 C170 154 250 154 270 138 V108 L210 128 Z" fill="#0B6E6E" />
        <path d="M210 96 L282 110 V150" stroke="url(#ca-gold)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M276 150 h12 l4 22 h-20 z" fill="url(#ca-gold)" />
        <circle cx="210" cy="96" r="6" fill="url(#ca-gold)" />
        <path d="M168 86 L210 72" stroke="#fff" strokeWidth="3" opacity=".25" strokeLinecap="round" />
      </g>
      <g filter="url(#ca-ds)" transform="translate(84 60)">
        <circle r="34" fill="url(#ca-white)" />
        <path d="M0 22 C-8 22 -10 14 -11 6 C-18 2 -24 -6 -24 -14 C-24 -22 -14 -26 0 -26 C14 -26 24 -22 24 -14 C24 -6 18 2 11 6 C10 14 8 22 0 22 Z" fill="url(#ca-rose)" />
        <path d="M0 14 C-5 6 -9 -4 -9 -12 C-4 -16 4 -16 9 -12 C9 -4 5 6 0 14 Z" fill="#8A3443" opacity=".85" />
      </g>
    </Plate>
  );
}

/* 2014: training at a government women and children's hospital in Puducherry. */
function ArtHospital() {
  return (
    <Plate bg="ca-sand-bg">
      <circle cx="320" cy="64" r="28" fill="url(#ca-gold)" />
      <Shadow x={200} y={252} rx={170} />
      <g filter="url(#ca-ds)">
        <rect x="86" y="96" width="228" height="150" rx="6" fill="#FFF8EC" />
        <rect x="80" y="86" width="240" height="18" rx="5" fill="url(#ca-sand)" />
        <path d="M150 86 L200 52 L250 86 Z" fill="url(#ca-sand)" />
        <circle cx="200" cy="72" r="9" fill="#fff" />
        <path d="M200 66 v12 M194 72 h12" stroke="#B9606E" strokeWidth="3" strokeLinecap="round" />
        {[104, 146, 230, 272].map((x) => (
          <g key={x}>
            <path d={`M${x} 236 V140 a14 14 0 0 1 28 0 V236 Z`} fill="url(#ca-teal)" />
            <path d={`M${x + 4} 150 a10 10 0 0 1 20 0`} stroke="#fff" strokeWidth="2" opacity=".5" fill="none" />
          </g>
        ))}
        <path d="M180 246 V150 a20 20 0 0 1 40 0 V246 Z" fill="url(#ca-rose)" />
        <rect x="70" y="240" width="260" height="10" rx="4" fill="url(#ca-white)" />
        {[118, 160, 244, 286].map((x) => <rect key={x} x={x - 6} y="112" width="12" height="12" rx="2" fill="#F2D7B4" />)}
      </g>
      <g filter="url(#ca-ds)">
        <path d="M44 250 C46 200 52 160 60 120" stroke="#8A6A4A" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 120 C40 112 26 118 16 134 C34 126 48 126 60 120 Z M60 120 C52 102 38 96 22 100 C38 104 50 110 60 120 Z M60 120 C70 100 86 96 100 104 C84 106 72 112 60 120 Z M60 120 C82 116 96 124 102 140 C88 130 74 126 60 120 Z" fill="#5DBB8A" />
        <path d="M352 250 C350 210 346 180 340 150" stroke="#8A6A4A" strokeWidth="6" strokeLinecap="round" />
        <path d="M340 150 C324 142 312 146 304 158 C318 152 330 152 340 150 Z M340 150 C334 136 322 130 310 132 C322 136 332 142 340 150 Z M340 150 C348 134 362 130 374 136 C360 138 350 144 340 150 Z M340 150 C358 148 370 156 374 168 C362 160 352 156 340 150 Z" fill="#7FD3A6" />
      </g>
    </Plate>
  );
}

type Ch = { year: string; place: string; stop: string; h: string; accent: string; p: string; chips: string[]; visual: React.ReactNode };
const story: Ch[] = [
  { year: "2004", place: "Meerut", stop: "Meerut", h: "A first", accent: "white coat.", p: "Dr. Gupta studied medicine at Lala Lajpat Rai Memorial Medical College, Meerut, and registered with the Delhi Medical Council in 2005.", chips: ["MBBS", "LLRM Medical College", "DMC reg. 22969"], visual: <ArtBook /> },
  { year: "2009", place: "Gorakhpur", stop: "Gorakhpur", h: "Choosing", accent: "women's health.", p: "She chose obstetrics and gynaecology, and earned her DGO at BRD Medical College, Gorakhpur.", chips: ["DGO", "BRD Medical College"], visual: <ArtScroll /> },
  { year: "2014", place: "Puducherry", stop: "Puducherry", h: "Board trained, by", accent: "national exam.", p: "Her DNB in Obstetrics and Gynaecology followed, at Rajiv Gandhi Government Women and Children's Hospital, Puducherry.", chips: ["DNB, Obstetrics and Gynaecology", "RGGWCH"], visual: <ArtHospital /> },
  { year: "2017", place: "Dwarka, New Delhi", stop: "Dwarka", h: "A clinic of", accent: "her own.", p: "After consultant roles at Artemis Hospital and Aakash Healthcare in Dwarka, she opened Women Care Clinic in Sector 22.", chips: ["Artemis, 2015", "Aakash, 2016", "Women Care Clinic, 2017"],
    visual: <Image src={img("/images/clinic-signboard.jpg")} alt="The Women Care Clinic signboard at Manish Global Mall, Sector 22, Dwarka" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover" /> },
  { year: "2023", place: "Venkateshwar Hospital", stop: "Surgery", h: "Smaller cuts,", accent: "steadier hands.", p: "She joined Venkateshwar Hospital in 2023. Alongside a certificate course in minimal access surgery at AIIMS, FMAS and FICOG, she trained as a robotic console surgeon on the Hugo RAS system.", chips: ["AIIMS course", "FMAS", "FICOG", "Hugo RAS training"],
    visual: <Image src={img("/images/robotic-console-hd.jpg")} alt="Dr. Dharna Gupta at a robotic surgery console" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-[50%_40%]" /> },
  { year: "Today", place: "Venkateshwar Hospital", stop: "Today", h: "Teaching the", accent: "next generation.", p: "Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital since 2023, and an examiner for the DNB. She speaks at medical meetings and holds a certificate in menopause and midlife health.", chips: ["Associate Director", "DNB examiner", "CIMP"],
    visual: (
      <>
        <Image src={img("/images/lecture-endometriosis.jpg")} alt="Dr. Dharna Gupta giving a lecture on endometriosis" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover" />
        <div className="absolute -bottom-6 -left-6 h-36 w-36 overflow-hidden rounded-2xl ring-4 ring-panel shadow-xl sm:h-44 sm:w-44">
          <Image src={img("/images/award-dgf-hd.jpg")} alt="Dr. Dharna Gupta receiving recognition at the Delhi Gynaecologist Forum silver jubilee" fill sizes="180px" className="object-cover object-[60%_50%]" />
        </div>
      </>
    ) },
];

function Visual({ c, i }: { c: Ch; i: number }) {
  return (
    <div className={`relative aspect-[4/3] w-full rounded-[2rem] ring-1 ring-white/15`}>
      <div className={`absolute inset-0 ${i === 5 ? "" : "overflow-hidden rounded-[2rem]"}`}>
        {i === 5 ? <div className="absolute inset-0 overflow-hidden rounded-[2rem]">{c.visual}</div> : c.visual}
      </div>
    </div>
  );
}

function ChapterText({ c, i, active = true }: { c: Ch; i: number; active?: boolean }) {
  return (
    <div>
      <p className="eyebrow flex items-center gap-2"><span className="font-mono text-teal-300">0{i + 1}</span> · {c.place}</p>
      <p aria-hidden="true" className="display mt-4 text-[clamp(4rem,2rem+7vw,8.5rem)] leading-[0.85] text-transparent [-webkit-text-stroke:1.2px_rgba(137,212,211,.75)]">{c.year}</p>
      <h3 className={`display mt-4 text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-[1.05] text-white ${active ? "pop" : ""}`} style={{ ["--d" as string]: "100ms" }}>{c.h} <span className="accent">{c.accent}</span></h3>
      <p className={`mt-4 max-w-[30rem] text-[1.06rem] leading-relaxed text-panel-ink/85 ${active ? "pop" : ""}`} style={{ ["--d" as string]: "220ms" }}>{c.p}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {c.chips.map((ch, k) => <li key={ch} className={`rounded-full bg-white/10 px-3 py-1.5 text-[0.85rem] ring-1 ring-white/15 ${active ? "pop" : ""}`} style={{ ["--d" as string]: `${320 + k * 90}ms` }}>{ch}</li>)}
      </ul>
    </div>
  );
}

/* ---------- pinned horizontal story (desktop, motion allowed) ---------- */
function StoryTrack() {
  const [ref, step] = useScrollProgress<HTMLDivElement>(story.length);
  return (
    <div ref={ref} className="relative" style={{ height: `${story.length * 85}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* route bar */}
        <div className="mx-auto w-full max-w-[1240px] px-10">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Her story</p>
            <p className="font-mono text-[0.8rem] text-teal-200"><span className="text-white">0{step + 1}</span> / 0{story.length}</p>
          </div>
          <div className="relative mt-5 h-10">
            <div className="absolute left-0 right-0 top-[7px] h-px bg-white/20" />
            <div className="absolute left-0 top-[6px] h-[3px] origin-left rounded bg-gradient-to-r from-teal-500 to-rose-400" style={{ width: "100%", transform: `scaleX(${step / (story.length - 1)})`, transition: "transform .9s cubic-bezier(.2,.8,.2,1)" }} />
            <div className="absolute top-0 -ml-2 h-4 w-4 rounded-full bg-white shadow-[0_0_0_6px_rgba(0,170,170,.35)]" style={{ left: `${(step / (story.length - 1)) * 100}%`, transition: "left .9s cubic-bezier(.2,.8,.2,1)" }} />
            {story.map((c, k) => (
              <div key={c.stop} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${(k / (story.length - 1)) * 100}%` }}>
                <span className={`mx-auto block h-4 w-4 rounded-full border-2 transition ${k <= step ? "border-teal-300 bg-teal-500" : "border-white/30 bg-panel"}`} />
                <span className={`mt-2 block whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.14em] transition ${k === step ? "text-white" : "text-panel-ink/50"}`}>{c.stop}</span>
              </div>
            ))}
          </div>
        </div>
        {/* track */}
        <div className="mt-10 flex will-change-transform" style={{ width: `${story.length * 100}vw`, transform: `translateX(${-step * 100}vw)`, transition: "transform 1.1s cubic-bezier(.65,0,.2,1)" }}>
          {story.map((c, k) => (
            <article key={c.year} className="w-screen shrink-0 px-10" aria-hidden={k !== step}>
              <div className={`mx-auto grid max-w-[1240px] grid-cols-12 items-center gap-12 transition-opacity duration-700 ${k === step ? "opacity-100" : "opacity-30"}`}>
                <div className="col-span-5"><ChapterText c={c} i={k} active={k === step} key={k === step ? "on" : "off"} /></div>
                <div className="col-span-7"><Visual c={c} i={k} /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- stacked story (mobile and reduced motion) ---------- */
function StoryStack() {
  return (
    <ol className="relative mx-auto max-w-[760px] px-5">
      <span aria-hidden="true" className="absolute bottom-0 left-[1.6rem] top-0 w-px bg-white/15" />
      {story.map((c, k) => (
        <li key={c.year} className="relative pb-16 pl-10" data-reveal>
          <span aria-hidden="true" className="absolute left-[0.35rem] top-2 h-4 w-4 rounded-full border-2 border-teal-300 bg-teal-600" />
          <ChapterText c={c} i={k} active={false} />
          <div className="mt-8"><Visual c={c} i={k} /></div>
        </li>
      ))}
    </ol>
  );
}

const principles: [string, string, string, "steth" | "chat" | "clock"][] = [
  ["i.", "Examine before advising", "No plan is made over the phone or from a report alone.", "steth"],
  ["ii.", "Say it plainly", "Medical words are explained. Diagrams help. Questions are welcome.", "chat"],
  ["iii.", "Go at your pace", "Surgery and treatment are offered, never pushed.", "clock"],
];

export function DoctorStory() {
  const reduced = useReducedMotion();
  const [introRef, introSeen] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const creds = ["MBBS", "DGO", "DNB", "MNAMS", "FMAS", "FICOG", "CIMP"];
  return (
    <section id="doctor" className="px-3 py-6 lg:px-4" aria-labelledby="doctor-title">
      <div className="on-panel relative mx-auto max-w-[1400px] overflow-clip rounded-[2.5rem] bg-panel text-panel-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 40% at 100% 0%, rgba(211,123,134,.22), transparent 70%), radial-gradient(50% 30% at 0% 30%, rgba(0,170,170,.25), transparent 70%)" }} />

        {/* ---- intro ---- */}
        <div ref={introRef} className="relative grid items-center gap-14 px-5 py-16 lg:grid-cols-12 lg:px-14 lg:py-24">
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
            {/* drawn arch outlines */}
            <svg viewBox="0 0 460 580" className="pointer-events-none absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]" fill="none" aria-hidden="true">
              <path d="M20 570 V230 A210 210 0 0 1 440 230 V570" stroke="#5CC1C0" strokeWidth="1.4" pathLength={1} className={introSeen ? "a-draw-once" : ""} style={{ strokeDasharray: 1, strokeDashoffset: introSeen ? undefined : 1 }} />
              <path d="M4 580 V226 A226 226 0 0 1 456 226 V580" stroke="#E2969E" strokeWidth="1" strokeDasharray="2 8" opacity=".6" />
            </svg>
            <div className={`relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] transition duration-[1.4s] ${introSeen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
              <Image src={img("/images/dr-corridor-arms.jpg")} alt="Dr. Dharna Gupta in a white coat at Venkateshwar Hospital" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-[50%_20%]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-950/50 via-transparent to-transparent" />
            </div>
            {/* rotating credential ring */}
            <div className="absolute -right-3 top-[8%] grid h-32 w-32 place-items-center rounded-full bg-white text-panel shadow-2xl sm:-right-8">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0" aria-hidden="true">
                <defs><path id="dr-circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
                <text fontSize="8" letterSpacing="2.2" fill="#086F6F" fontFamily="var(--font-plex-mono)"><textPath href="#dr-circ">{creds.join(" · ")} · </textPath></text>
              </svg>
              <Icon name="steth" size={34} duo="rose" className="text-teal-800" />
            </div>
            {/* chips */}
            <ul className="absolute -left-2 bottom-[12%] flex max-w-[15rem] flex-wrap gap-1.5 sm:-left-8" aria-label="Qualifications">
              {creds.map((c, k) => (
                <li key={c} className={`glass rounded-full px-3 py-1.5 font-mono text-[0.75rem] text-white ${introSeen ? "pop" : "opacity-0"}`} style={{ ["--d" as string]: `${600 + k * 110}ms` }}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">Meet your doctor</p>
            <h2 id="doctor-title" className="display mt-4 text-[clamp(3rem,1.6rem+5.6vw,6.6rem)] leading-[0.95] text-white">
              <span className="block overflow-hidden"><span className={`block transition duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] ${introSeen ? "translate-y-0" : "translate-y-full"}`}>Dr. Dharna</span></span>
              <span className="block overflow-hidden"><span className={`accent block transition delay-150 duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] ${introSeen ? "translate-y-0" : "translate-y-full"}`}>Gupta.</span></span>
            </h2>
            <p className="mt-7 max-w-[36rem] text-[1.12rem] leading-relaxed text-panel-ink/85">
              Obstetrician, gynaecologist and laparoscopic surgeon. Associate Director of Obstetrics and Gynaecology at Venkateshwar Hospital, founder of Women Care Clinic, and an examiner for the DNB, the national specialist exam.
            </p>
            <blockquote className="relative mt-8 max-w-[36rem] rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span aria-hidden="true" className="accent absolute -top-6 left-4 text-[5rem] leading-none !text-rose-300">&ldquo;</span>
              <p className="display text-[1.4rem] italic leading-snug text-white">Here&rsquo;s to continued growth, academic contribution, and nurturing the future of women&rsquo;s health care.</p>
              <footer className="mt-3 text-[0.9rem] text-panel-ink/70">Dr. Dharna Gupta, writing on LinkedIn</footer>
            </blockquote>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              <div><dt className="sr-only">Years in obstetrics and gynaecology</dt><dd className="display text-[2.8rem] leading-none text-white"><CountUp to={site.doctor.experienceYears} />+</dd><dd className="mt-1 text-[0.88rem] text-panel-ink/70">years in obstetrics and gynaecology</dd></div>
              <div><dt className="sr-only">Clinic founded</dt><dd className="display text-[2.8rem] leading-none text-white"><CountUp to={2017} duration={1600} /></dd><dd className="mt-1 text-[0.88rem] text-panel-ink/70">clinic founded</dd></div>
              <div><dt className="sr-only">Places of care</dt><dd className="display text-[2.8rem] leading-none text-white"><CountUp to={2} /></dd><dd className="mt-1 text-[0.88rem] text-panel-ink/70">places of care</dd></div>
              <div><dt className="sr-only">Registration</dt><dd className="display text-[2.8rem] leading-none text-white">DMC</dd><dd className="mt-1 text-[0.88rem] text-panel-ink/70">reg. no. {site.doctor.registration.number}</dd></div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#her-story" className="btn btn-ghost">Read her story <Icon name="arrow" size={18} duo="none" className="rotate-90" /></a>
              <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split !bg-white !text-panel hover:!bg-teal-100">Book with Dr. Gupta <span className="orb !bg-teal-700 text-white"><Icon name="arrow" size={18} duo="none" /></span></a>
            </div>
          </div>
        </div>

        {/* ---- story ---- */}
        <div id="her-story" className="relative border-t border-white/10 py-6 lg:py-0">
          <div className="lg:hidden"><StoryStack /></div>
          <div className="hidden lg:block">{reduced ? <div className="py-16"><StoryStack /></div> : <StoryTrack />}</div>
        </div>

        {/* ---- how she works + credentials ---- */}
        <div className="relative grid gap-10 border-t border-white/10 px-5 py-16 lg:grid-cols-12 lg:px-14 lg:py-20">
          <div className="lg:col-span-5">
            <p className="eyebrow">How she works</p>
            <h3 className="display mt-4 text-[clamp(2rem,1.4rem+2.2vw,3.2rem)] leading-[1.05] text-white">Three things, <span className="accent">every visit.</span></h3>
            <div className="mt-8 rounded-2xl p-5 ring-1 ring-white/15">
              <p className="eyebrow !text-[0.66rem]">Registration</p>
              <p className="mt-1.5">{site.doctor.registration.council}, No. {site.doctor.registration.number} ({site.doctor.registration.year})</p>
              <p className="eyebrow mt-4 !text-[0.66rem]">Memberships</p>
              <p className="mt-1.5 text-[0.95rem]">FOGSI (life member), AOGD, NARCHI, AMASI, IMA Dwarka</p>
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {principles.map(([n, h, t, ic], k) => (
              <li key={h} className="group relative overflow-hidden rounded-[1.6rem] bg-white/[0.06] p-6 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1.5 hover:bg-white/[0.1]" data-reveal style={{ ["--d" as string]: `${k * 120}ms` }}>
                <span aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-teal-500/20 blur-xl transition duration-700 group-hover:scale-150" />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-teal-200 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-white group-hover:text-teal-800"><Icon name={ic} size={26} duo="none" /></span>
                <p className="accent relative mt-5 text-[1.6rem]">{n}</p>
                <p className="relative mt-1 font-semibold text-white">{h}</p>
                <p className="relative mt-1.5 text-[0.94rem] leading-relaxed text-panel-ink/75">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
