import { ogImage, OG_SIZE } from "@/lib/seo/og";

export const alt = "Dr. Dharna Gupta, Women Care Clinic, Dwarka";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return ogImage({
    eyebrow: "Gynaecologist in Dwarka",
    title: "Dr. Dharna Gupta",
    description: "Fertility, pregnancy, laparoscopic and robot-assisted surgery, PCOS and menopause care at Women Care Clinic, Dwarka.",
    photoPath: "/images/dr-headshot.jpg",
  });
}
