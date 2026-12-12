import { guideBySegment } from "./index";
import type { Guide } from "./types";

const segmentOf = (slug: string) => slug.split("/").filter(Boolean).pop() ?? slug;

/** Curated clinical relationships, not generic same-category links. Keys and values are final URL segments. */
const relatedSegments: Record<string, string[]> = {
  "infertility-treatment-in-delhi": ["preconceptional-counselling", "pcos-management", "endometriosis-treatment-delhi", "fibroids-treatment-delhi"],
  "preconceptional-counselling": ["infertility-treatment-in-delhi", "antenatal-checkup-care", "preventive-healthcare", "high-risk-pregnancy-specialist-in-dwarka"],
  "antenatal-checkup-care": ["high-risk-pregnancy-specialist-in-dwarka", "painless-delivery-doctor-in-dwarka-dr-dharna-gupta", "postnatal-care", "preconceptional-counselling"],
  "high-risk-pregnancy-specialist-in-dwarka": ["antenatal-checkup-care", "preconceptional-counselling", "painless-delivery-doctor-in-dwarka-dr-dharna-gupta", "postnatal-care"],
  "painless-delivery-doctor-in-dwarka-dr-dharna-gupta": ["antenatal-checkup-care", "high-risk-pregnancy-specialist-in-dwarka", "postnatal-care"],
  "postnatal-care": ["antenatal-checkup-care", "painless-delivery-doctor-in-dwarka-dr-dharna-gupta", "family-planning-services", "preventive-healthcare"],
  "care-of-pregnancy-loss": ["infertility-treatment-in-delhi", "preconceptional-counselling", "antenatal-checkup-care"],
  "pcos-management": ["infertility-treatment-in-delhi", "endometriosis-treatment-delhi", "preventive-healthcare", "family-planning-services"],
  "fibroids-treatment-delhi": ["endometriosis-treatment-delhi", "hysteroscopic-surgery-delhi", "laparoscopic-surgery-delhi", "infertility-treatment-in-delhi"],
  "endometriosis-treatment-delhi": ["infertility-treatment-in-delhi", "laparoscopic-surgery-delhi", "pcos-management", "fibroids-treatment-delhi"],
  "laparoscopic-surgery-delhi": ["robotic-surgery-delhi", "hysteroscopic-surgery-delhi", "fibroids-treatment-delhi", "endometriosis-treatment-delhi"],
  "hysteroscopic-surgery-delhi": ["fibroids-treatment-delhi", "laparoscopic-surgery-delhi", "infertility-treatment-in-delhi"],
  "robotic-surgery-delhi": ["laparoscopic-surgery-delhi", "fibroids-treatment-delhi", "endometriosis-treatment-delhi", "hysteroscopic-surgery-delhi"],
  "family-planning-services": ["postnatal-care", "preconceptional-counselling", "preventive-healthcare", "pcos-management"],
  "womens-health-specialist-in-dwarka-delhi": ["preventive-healthcare", "family-planning-services", "fibroids-treatment-delhi", "pcos-management"],
  "preventive-healthcare": ["womens-health-specialist-in-dwarka-delhi", "family-planning-services", "pcos-management", "preconceptional-counselling"],
};

export function relatedGuides(guide: Guide): Guide[] {
  return (relatedSegments[segmentOf(guide.slug)] ?? [])
    .map((segment) => guideBySegment(segment))
    .filter((item): item is Guide => Boolean(item));
}
