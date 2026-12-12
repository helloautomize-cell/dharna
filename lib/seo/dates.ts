const MONTHS: Record<string, string> = {
  january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
  july: "07", august: "08", september: "09", october: "10", november: "11", december: "12",
};

/** Convert visible review dates such as "11 December 2026" to ISO yyyy-mm-dd. */
export function isoDate(value: string): string {
  const clean = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return clean;
  const match = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return clean;
  const [, day, monthName, year] = match;
  const month = MONTHS[monthName.toLowerCase()];
  return month ? `${year}-${month}-${day.padStart(2, "0")}` : clean;
}

/** Final content pass for the current static pages; use per-page dates when a page is genuinely revised. */
export const STATIC_CONTENT_REVIEWED = "2026-12-12";
