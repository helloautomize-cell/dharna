import type { Guide } from "./types";
import { laparoscopy } from "./laparoscopy";
import { fertility, planning, antenatal, highRisk } from "./pregnancy-a";
import { painless, postnatal, loss, pcos } from "./pregnancy-b";
import { fibroids, endometriosis } from "./pillars";
import { extras } from "./extra";
import { deep } from "./deep";
import { hysteroscopy, robotic, familyPlanning, menopause, screening } from "./gyn";

// Order matches the Areas of care grid.
const base: Guide[] = [fertility, planning, antenatal, highRisk, painless, postnatal, loss, pcos, fibroids, endometriosis, laparoscopy, hysteroscopy, robotic, familyPlanning, menopause, screening];
export const guides: Guide[] = base.map((g) => {
  const seg = g.slug.split("/").filter(Boolean).pop()!;
  const x = extras[seg];
  const withExtra = x ? { ...g, approach: x.approach, myths: x.myths, faqs: [...g.faqs, ...(x.faqs ?? [])] } : g;
  return deep[seg] ? { ...withExtra, deep: deep[seg] } : withExtra;
});
export const guideBySegment = (seg: string) => guides.find((g) => g.slug.split("/").filter(Boolean).pop() === seg);
export const navGroups = ["Fertility", "Pregnancy", "Gynaecology", "Surgery", "Midlife"] as const;
