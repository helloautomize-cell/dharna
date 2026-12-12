import { guides, guideBySegment } from "@/lib/guides";
import { ogImage, OG_SIZE } from "@/lib/seo/og";

export const alt = "Treatment guide by Dr. Dharna Gupta";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug.split("/").filter(Boolean).pop()! }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySegment((await params).slug);
  return ogImage({
    eyebrow: guide ? `${guide.group} care` : "Women's health care",
    title: guide?.metaTitle ?? "Dr. Dharna Gupta",
    description: guide?.description,
    photoPath: guide?.hero.photo?.src ?? "/images/dr-headshot.jpg",
  });
}
