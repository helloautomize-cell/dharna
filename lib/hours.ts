import { site } from "./site-config";

const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const fmt = (t: string) => { const [h, m] = t.split(":").map(Number); const hh = ((h + 11) % 12) + 1; return `${hh}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`; };

export function slotFor(day: number) { return site.hours.slots.find((s) => s.days.includes(day)); }

export function istNow(now = new Date()) { return new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })); }

/** Clinic status in India time, computed from site-config hours only. */
export function clinicStatus(now = new Date()) {
  const ist = istNow(now);
  const day = ist.getDay();
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const today = slotFor(day);
  if (today && mins >= toMin(today.open) && mins < toMin(today.close)) return { open: true, text: `Open now, until ${fmt(today.close)}`, day, minsToOpen: 0 };
  if (today && mins < toMin(today.open)) return { open: false, text: `Opens today at ${fmt(today.open)}`, day, minsToOpen: toMin(today.open) - mins };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const s = slotFor(d);
    if (s) return { open: false, text: `Closed now · Opens ${i === 1 ? "tomorrow" : DAYS[d]} at ${fmt(s.open)}`, day, minsToOpen: i * 1440 - mins + toMin(s.open) };
  }
  return { open: false, text: site.hours.displayShort, day, minsToOpen: 0 };
}
