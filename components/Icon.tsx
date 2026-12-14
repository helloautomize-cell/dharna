import type { IconName } from "@/lib/content";

// Custom line icon set for this clinic: 24px grid, 1.75 stroke, rounded joins,
// with an optional soft duotone fill in the brand teal or rose.
const paths: Record<IconName, React.ReactNode> = {
  seed: (<><circle cx="12" cy="12" r="7.5" className="duo" /><circle cx="12" cy="12" r="3.2" /><circle cx="12" cy="12" r="7.5" /><path d="M12 4.5c1.2 1 1.6 2.3 1.4 3.6" /></>),
  bloom: (<><path className="duo" d="M12 20c-4-2-6.5-5.5-6.5-9 2.8 0 5 1.4 6.5 3.6 1.5-2.2 3.7-3.6 6.5-3.6 0 3.5-2.5 7-6.5 9Z" /><path d="M12 20c-4-2-6.5-5.5-6.5-9 2.8 0 5 1.4 6.5 3.6 1.5-2.2 3.7-3.6 6.5-3.6 0 3.5-2.5 7-6.5 9Z" /><path d="M12 14.6V9" /><circle cx="12" cy="6.5" r="2.2" /></>),
  fibroid: (<><path className="duo" d="M5 6.5c2.5 0 3.5 1.5 4.5 1.5h5c1 0 2-1.5 4.5-1.5M8 9.5c0 4.5 1.6 8 4 8s4-3.5 4-8" /><path d="M3.5 5c2 0 3.5 1 4.5 2.4C9 8.6 10 9 12 9s3-.4 4-1.6C17 6 18.5 5 20.5 5" /><path d="M8 8.6c0 5 1.6 9 4 9s4-4 4-9" /><path d="M12 17.6V20" /><circle cx="14.2" cy="12" r="1.9" /></>),
  bump: (<><path className="duo" d="M13.5 7.5c3.6.6 5.5 3.4 5 6.6-.4 2.6-2.6 4.4-5.2 4.4H11" /><circle cx="10.5" cy="4.5" r="2" /><path d="M10 7v3.5c0 1.6.5 2.4 1.6 2.4" /><path d="M13.5 7.5c3.6.6 5.5 3.4 5 6.6-.4 2.6-2.6 4.4-5.2 4.4H11l-1 3" /><path d="M9 21l1-8.5" /><circle cx="14.5" cy="13.5" r="1.2" /></>),
  heartbeat: (<><path className="duo" d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /><path d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /><path d="M3 12.5h4.2l1.5-2.5 2.2 5 1.6-2.5H21" /></>),
  cradle: (<><path className="duo" d="M4 12h16a8 8 0 0 1-16 0Z" /><path d="M4 12h16a8 8 0 0 1-16 0Z" /><circle cx="15" cy="8" r="2.2" /><path d="M7 12c0-2 1.6-3.5 3.6-3.5" /><path d="M6 20.5l-1.5 1.5M18 20.5l1.5 1.5" /></>),
  mother: (<><circle className="duo" cx="13.5" cy="14" r="5.5" /><circle cx="9" cy="5" r="2.3" /><path d="M5.5 21v-5.5A4.5 4.5 0 0 1 10 11h1.5" /><circle cx="14.5" cy="12" r="2" /><path d="M10 17.5c2.6 1.4 6.4 1.2 8.5-1.2" /></>),
  leaf: (<><path className="duo" d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" /><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" /><path d="M5 19 13 11" /></>),
  cycle: (<><circle className="duo" cx="12" cy="12" r="8" /><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4.5V8h-3.5" /><circle cx="12" cy="12" r="2.4" /></>),
  scope: (<><circle className="duo" cx="9" cy="15" r="5" /><path d="M21 3 11 13" /><path d="M17.5 3.2 20.8 6.5" /><circle cx="9" cy="15" r="5" /><path d="M7 15h4" /></>),
  lens: (<><circle className="duo" cx="10" cy="10" r="6" /><circle cx="10" cy="10" r="6" /><circle cx="10" cy="10" r="2.2" /><path d="M14.5 14.5 20 20" /></>),
  robot: (<><rect className="duo" x="4" y="15" width="16" height="5" rx="2" /><rect x="4" y="15" width="16" height="5" rx="2" /><path d="M8 15V9l4-4 4 4v6" /><circle cx="12" cy="5" r="1.4" /><path d="M8 9H5.5M16 9h2.5" /></>),
  shield: (<><path className="duo" d="M12 3 5 6v5.5c0 4.3 3 7.8 7 9.5 4-1.7 7-5.2 7-9.5V6l-7-3Z" /><path d="M12 3 5 6v5.5c0 4.3 3 7.8 7 9.5 4-1.7 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></>),
  moon: (<><path className="duo" d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z" /><path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z" /><path d="M17 3.5v3M15.5 5h3" /></>),
  calendar: (<><rect className="duo" x="3.5" y="5" width="17" height="15" rx="3" /><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /><circle cx="12" cy="15" r="1.3" /></>),
  chat: (<><path className="duo" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5Z" /><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5Z" /><path d="M8.5 9h7M8.5 12h4" /></>),
  steth: (<><circle className="duo" cx="17" cy="15" r="3" /><path d="M6 3v5a4 4 0 0 0 8 0V3" /><path d="M10 12v2a5 5 0 0 0 7 4.6" /><circle cx="17" cy="15" r="2.5" /></>),
  notes: (<><rect className="duo" x="5" y="3.5" width="14" height="17" rx="2.5" /><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" /></>),
  path: (<><circle className="duo" cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" /></>),
  clock: (<><circle className="duo" cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  pin: (<><path className="duo" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></>),
  phone: (<><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2.1 2.1 0 0 1-2.3 2.1A17 17 0 0 1 4.5 5.8 2.1 2.1 0 0 1 6.6 3.5Z" /></>),
  whatsapp: (<><path d="M4 20l1.2-4.2A8.2 8.2 0 1 1 8.4 19Z" /><path d="M9 8.5c.3 2.6 2.7 5.2 5.6 5.9l1.2-1.3-1.8-1-1 .8c-1-.5-2-1.5-2.4-2.4l.8-1-1-1.8Z" /></>),
  arrow: (<><path d="M5 12h14M13 6l6 6-6 6" /></>),
  plus: (<><path d="M12 5v14M5 12h14" /></>),
  check: (<><path d="m5 12.5 4.2 4.2L19 7" /></>),
  sparkle: (<><path className="duo" d="M12 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7Z" /><path d="M12 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7Z" /><path d="M19 17v4M17 19h4" /></>),
  hands: (<><path className="duo" d="M3 14c3 0 5 1 7 3h4.5a1.8 1.8 0 0 0 0-3.5H11" /><path d="M3 14c3 0 5 1 7 3h4.5a1.8 1.8 0 0 0 0-3.5H11" /><path d="M3 20h4l6 1.5 7.5-4a1.7 1.7 0 0 0-1.8-2.8L14.5 17" /><path d="M14 4.5a2.3 2.3 0 0 1 3.5 0 2.3 2.3 0 0 1 3.5 3c-1.4 2-3.5 3.3-3.5 3.3S15.4 9.5 14 7.5a2.3 2.3 0 0 1 0-3Z" /></>),
  play: (<><circle className="duo" cx="12" cy="12" r="8.5" /><path d="m10 8.5 5 3.5-5 3.5Z" /></>),
  rupee: (<><circle className="duo" cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="8.5" /><path d="M8 7h8M8 10h8M8 7c4.8 0 4.8 6 0 6H8l7 7" /></>),
};

export function Icon({
  name, size = 24, className = "", duo = "teal", title,
}: { name: IconName; size?: number; className?: string; duo?: "teal" | "rose" | "sand" | "none"; title?: string }) {
  const duoFill = duo === "teal" ? "var(--color-teal-100)" : duo === "rose" ? "var(--color-rose-100)" : duo === "sand" ? "#F6E9D7" : "transparent";
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}
      style={{ ["--duo" as string]: duoFill }}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
