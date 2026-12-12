import Image from "next/image";
import { img } from "@/lib/asset";
import { Icon } from "./Icon";

function Photo({ src, alt, cap, className = "" }: { src: string; alt: string; cap: string; className?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-[2rem] bg-paper-2 ${className}`} data-reveal>
      <Image src={img(src)} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
      <figcaption className="absolute bottom-4 left-4 right-4 translate-y-1 text-white transition duration-500 group-hover:translate-y-0">
        <span className="glass inline-block rounded-full px-3.5 py-1.5 text-[0.82rem] font-semibold">{cap}</span>
      </figcaption>
    </figure>
  );
}

const moments = [
  { src: "/images/lecture-endometriosis.jpg", alt: "Dr. Dharna Gupta presenting a lecture on endometriosis", cap: "Lecture on endometriosis" },
  { src: "/images/award-dgf-hd.jpg", alt: "Dr. Dharna Gupta receiving an award at the Delhi Gynaecologist Forum", cap: "Delhi Gynaecologist Forum" },
  { src: "/images/robotic-console-hd.jpg", alt: "Dr. Dharna Gupta at a robotic surgery console", cap: "At the robotic console" },
  { src: "/images/teaching-laptop.jpg", alt: "Dr. Dharna Gupta preparing a teaching session", cap: "Teaching colleagues" },
  { src: "/images/speaking-event.jpg", alt: "Dr. Dharna Gupta speaking at a medical event", cap: "Speaking at a medical meeting" },
  { src: "/images/team-obgyn.jpg", alt: "Dr. Dharna Gupta with the obstetrics and gynaecology team at Venkateshwar Hospital", cap: "The hospital team" },
  { src: "/images/ot-certificate.jpg", alt: "Dr. Dharna Gupta and colleagues in theatre scrubs holding a certificate", cap: "With the theatre team" },
  { src: "/images/teaching-venkateshwar.jpg", alt: "Dr. Dharna Gupta presenting at a teaching session at Venkateshwar Hospital", cap: "Teaching at the hospital" },
  { src: "/images/award-stage.jpg", alt: "Dr. Dharna Gupta on stage at an award function", cap: "Recognised by peers" },
  { src: "/images/teaching-model.jpg", alt: "Dr. Dharna Gupta presenting a teaching model of the uterus", cap: "Teaching surgical anatomy" },
  { src: "/images/trophy.jpg", alt: "An award received by Dr. Dharna Gupta", cap: "An award from colleagues" },
];

export function Clinic() {
  return (
    <section id="clinic" className="py-20 lg:py-28" aria-labelledby="clinic-title">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">The clinic</p>
            <h2 id="clinic-title" className="display h2 mt-4">A real clinic, not a <span className="accent">stock photo.</span></h2>
          </div>
          <p className="text-ink-2 lg:col-span-5 lg:pb-2" data-reveal>Women Care Clinic, F 10, Manish Global Mall, Sector 22, Dwarka. Private rooms, an in-house exam room, and a calm wait.</p>
        </div>

        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[200px]">
          <Photo src="/images/clinic-entrance.jpg" alt="Entrance of Women Care Clinic with Dr. Dharna Gupta's name board" cap="The entrance, 1st floor" className="sm:col-span-2 lg:col-span-7 lg:row-span-2" />
          <Photo src="/images/clinic-exam-room.jpg" alt="Examination room at Women Care Clinic" cap="Examination room" className="lg:col-span-5 lg:row-span-2" />
          <Photo src="/images/clinic-reception-desk.jpg" alt="Reception desk beside the consultation room door" cap="Reception" className="lg:col-span-3" />
          <Photo src="/images/clinic-waiting.jpg" alt="Waiting area at Women Care Clinic" cap="Waiting area" className="lg:col-span-3" />
          <Photo src="/images/mall-corridor.jpg" alt="Corridor in Manish Global Mall with the clinic sign" cap="Look for this sign" className="lg:col-span-3" />
          <div className="flex flex-col justify-between rounded-[2rem] bg-rose-50 p-7 lg:col-span-3">
            <Icon name="pin" size={30} duo="rose" className="text-rose-700" />
            <div>
              <p className="display text-[1.5rem] leading-tight">F 10, 1st Floor, Manish Global Mall</p>
              <p className="mt-1 text-[0.95rem] text-ink-2">Sector 22, Dwarka · opposite Mount Carmel School</p>
            </div>
          </div>
        </div>
      </div>

      {/* teaching and recognition: a static editorial grid */}
      <div className="mx-auto mt-20 max-w-[1320px] px-5 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h3 className="display text-[clamp(1.8rem,1.2rem+2vw,2.8rem)]">Still <span className="accent">learning,</span> still teaching.</h3>
        </div>
        <ul className="grid auto-rows-[180px] grid-cols-2 gap-4 lg:auto-rows-[200px] lg:grid-cols-4">
          {moments.slice(0, 5).map((m, i) => (
            <li key={m.src} className={`group relative overflow-hidden rounded-[1.6rem] ${i === 0 ? "col-span-2 row-span-2" : ""}`} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
              <Image src={img(m.src)} alt={m.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <p className="absolute bottom-3 left-3 right-3"><span className="glass-light inline-block rounded-full px-3 py-1 text-[0.78rem] font-semibold">{m.cap}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
