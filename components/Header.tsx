"use client";
import { img, route } from "@/lib/asset";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { site } from "@/lib/site-config";
import { bookUrl, waUrl } from "@/lib/whatsapp";
import { services } from "@/lib/content";
import { useRef } from "react";

const links = [
  { label: "Surgery", href: "#surgery" },
  { label: "About Dr. Gupta", href: "/about-us/" },
  { label: "First visit", href: "/first-visit/" },
  { label: "Visit us", href: "/contact/" },
  { label: "Questions", href: "/faq/" },
  { label: "Answers", href: "/answers/" },
];

export function UtilityBar() {
  const [big, setBig] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle("text-lg-mode", big); }, [big]);
  return (
    <div className="hidden border-b border-line/70 bg-paper text-[0.86rem] text-ink-2 lg:block">
      <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-between px-8">
        <p>
          Medical emergency? Call <a className="font-semibold text-alert" href="tel:108">108</a> or{" "}
          <a className="font-semibold text-alert" href="tel:112">112</a>
        </p>
        <div className="flex items-center gap-6">
          <p className="flex items-center gap-1.5"><Icon name="clock" size={16} duo="none" /> Clinic: {site.hours.displayShort}</p>
          <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-1.5 hover:text-accent"><Icon name="phone" size={16} duo="none" /> {site.phones[0].display}</a>
          <div className="flex items-center gap-1 border-l border-line pl-4" role="group" aria-label="Text size">
            <button type="button" onClick={() => setBig(false)} aria-pressed={!big} className={`grid h-7 w-7 place-items-center rounded-md ${!big ? "bg-teal-50 text-accent" : ""}`}>A</button>
            <button type="button" onClick={() => setBig(true)} aria-pressed={big} className={`grid h-7 w-8 place-items-center rounded-md text-[1.05rem] ${big ? "bg-teal-50 text-accent" : ""}`}>A+</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const groupOrder = ["Fertility", "Pregnancy", "Gynaecology", "Surgery", "Midlife"] as const;
const tint = { rose: "bg-rose-50 text-rose-700", teal: "bg-teal-50 text-teal-700", sand: "bg-[#FBF1E4] text-[#9A6B35]" } as const;
const duo = { rose: "rose", teal: "teal", sand: "sand" } as const;

/** Desktop mega menu: every treatment guide, grouped, each with its own icon. */
function TreatmentsMenu() {
  const [open, setOpen] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = () => { if (t.current) clearTimeout(t.current); setOpen(true); };
  const hide = () => { t.current = setTimeout(() => setOpen(false), 140); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <li onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) hide(); }}>
      <button type="button" aria-expanded={open} aria-controls="treatments-menu" onClick={() => setOpen((o) => !o)} className={`link-u flex items-center gap-1.5 py-2 hover:text-accent ${open ? "text-accent" : ""}`}>
        Treatments
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div id="treatments-menu" className={`absolute inset-x-0 top-full transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
        <div className="mx-auto max-w-[1320px] px-8 pt-3">
          <div className="grid grid-cols-12 gap-6 overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-40px_rgba(2,62,62,.5)] ring-1 ring-line">
            <div className="col-span-3 flex flex-col justify-between rounded-[1.5rem] bg-panel p-6 text-white">
              <div>
                <p className="eyebrow !text-teal-200">Treatments</p>
                <p className="display mt-3 text-[1.9rem] leading-[1.08]">Every treatment, <span className="accent !text-teal-200">explained plainly.</span></p>
                <p className="mt-3 text-[0.92rem] text-panel-ink/80">{services.length} guides, each reviewed by Dr. Gupta.</p>
              </div>
              <div className="mt-6 grid gap-2">
                <a href={route("/services/")} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-white hover:text-teal-100">View all areas of care <Icon name="arrow" size={16} duo="none" /></a>
                <a href={bookUrl} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-teal-100 hover:text-white">Not sure which? Ask us <Icon name="arrow" size={16} duo="none" /></a>
              </div>
            </div>
            <div className="col-span-9 grid grid-cols-3 gap-x-4 gap-y-1">
              {groupOrder.map((g) => (
                <div key={g} className={g === "Pregnancy" ? "row-span-2" : ""}>
                  <p className="eyebrow mb-1 mt-2 px-3 !text-[0.64rem]">{g}</p>
                  <ul>
                    {services.filter((x) => x.group === g).map((x) => (
                      <li key={x.slug}>
                        <a href={route(x.slug)} className="group/item flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-paper-2/70">
                          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6 ${tint[x.tint as keyof typeof tint]}`}>
                            <Icon name={x.icon} size={24} duo={duo[x.tint as keyof typeof duo]} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[0.95rem] font-semibold leading-tight text-ink">{x.title}</span>
                            <span className="block truncate text-[0.8rem] text-ink-2">{x.line}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Header({ home = "" }: { home?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="group/header sticky top-0 z-50 border-b border-transparent bg-paper transition-all [body[data-scrolled='1']_&]:border-line/70 [body[data-scrolled='1']_&]:shadow-[0_8px_30px_-20px_rgba(2,62,62,.35)]">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 transition-all lg:h-20 lg:px-8 [body[data-scrolled='1']_&]:lg:h-16">
        <a href={home ? route(home) : "#top"} className="flex items-center" aria-label={`${site.doctor.name}, ${site.clinicName}, home`}>
          <Image src={img("/images/logo.jpg")} alt={`${site.doctor.name}, ${site.clinicName}`} width={2310} height={832} priority className="h-10 w-auto mix-blend-multiply lg:h-12" />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.98rem]">
            <TreatmentsMenu />
            {links.map((l) => (
              <li key={l.href}><a href={l.href.startsWith("/") ? route(l.href) : home ? route(home + l.href) : l.href} className="link-u py-2 hover:text-accent">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split hidden md:inline-flex">
            Book a consultation <span className="orb"><Icon name="arrow" size={18} duo="none" /></span>
          </a>
          <button type="button" className="grid h-12 w-12 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <span className="sr-only">Open menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h10" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[80] flex flex-col bg-paper lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <Image src={img("/images/logo.jpg")} alt="" width={2310} height={832} className="h-10 w-auto mix-blend-multiply" />
            <button type="button" className="grid h-12 w-12 place-items-center rounded-full border border-line" onClick={() => setOpen(false)}>
              <span className="sr-only">Close menu</span><Icon name="plus" className="rotate-45" duo="none" />
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto px-5 py-4">
            <li>
              <details className="group border-b border-line">
                <summary className="display flex min-h-[56px] items-center justify-between text-2xl">Treatments <Icon name="plus" size={20} duo="none" className="transition-transform group-open:rotate-45" /></summary>
                <ul className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                  {services.map((x) => (
                    <li key={x.slug}>
                      <a onClick={() => setOpen(false)} href={route(x.slug)} className="flex min-h-[52px] items-center gap-3 rounded-xl px-1">
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tint[x.tint as keyof typeof tint]}`}><Icon name={x.icon} size={22} duo={duo[x.tint as keyof typeof duo]} /></span>
                        <span className="text-[1rem] font-semibold">{x.title}</span>
                      </a>
                    </li>
                  ))}
                  <li className="sm:col-span-2">
                    <a onClick={() => setOpen(false)} href={route("/services/")} className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-50 font-semibold text-teal-800">View all areas of care <Icon name="arrow" size={16} duo="none" /></a>
                  </li>
                </ul>
              </details>
            </li>
            {links.map((l) => (
              <li key={l.href}><a onClick={() => setOpen(false)} href={l.href.startsWith("/") ? route(l.href) : home ? route(home + l.href) : l.href} className="display flex min-h-[56px] items-center border-b border-line text-2xl">{l.label}</a></li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3 border-t border-line p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary justify-center">Book</a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost justify-center">Call</a>
            <p className="col-span-2 text-center text-sm text-ink-2">{site.hours.displayShort}</p>
          </div>
        </div>
      )}
    </header>
  );
}

/** Desktop: floating Book + WhatsApp buttons that appear once you scroll. */
function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 480);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const ask = waUrl(`Hello ${site.doctor.name}, I have a question. Sent from ${site.domain}`);
  return (
    <div aria-label="Quick contact" role="complementary" className={`fixed bottom-7 right-7 z-50 hidden flex-col items-end gap-3 transition-all duration-500 lg:flex ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <a href={ask} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="group relative grid h-[60px] w-[60px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-14px_rgba(18,140,70,.7)] transition hover:scale-105">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 [animation:fa-ping_2.6s_ease-out_infinite]" />
        <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>
        <span className="pointer-events-none absolute right-[72px] whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[0.85rem] font-semibold text-white opacity-0 transition group-hover:opacity-100">Ask on WhatsApp</span>
      </a>
      <a href={bookUrl} target="_blank" rel="noopener" className="btn btn-primary btn-split shadow-[0_18px_40px_-14px_rgba(2,62,62,.8)]"><Icon name="calendar" size={18} duo="none" />Book a visit <span className="orb"><Icon name="arrow" size={18} duo="none" /></span></a>
    </div>
  );
}

export function MobileBar() {
  return (
    <>
    <FloatingActions />
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-panel px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-panel-ink shadow-[0_-10px_40px_-10px_rgba(2,62,62,.5)] lg:hidden">
      <ul className="grid grid-cols-3 gap-1 text-[0.9rem] font-semibold">
        <li><a href={bookUrl} target="_blank" rel="noopener" className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl bg-teal-700"><Icon name="calendar" size={20} duo="none" />Book</a></li>
        <li><a href={`tel:${site.phones[0].tel}`} className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl"><Icon name="phone" size={20} duo="none" />Call</a></li>
        <li><a href={bookUrl} target="_blank" rel="noopener" className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl"><Icon name="whatsapp" size={20} duo="none" />WhatsApp</a></li>
      </ul>
    </nav>
    </>
  );
}
