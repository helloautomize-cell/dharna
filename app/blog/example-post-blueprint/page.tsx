import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { BlogPost } from "@/components/BlogPost";
import { blueprint } from "@/lib/blog";

// Template preview only. Real posts: add app/blog/[slug]/page.tsx that reads `posts` from lib/blog.ts
// and renders <BlogPost post={post} />, plus Article + FAQPage JSON-LD.
export const metadata: Metadata = {
  title: "Article blueprint",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageShell><BlogPost post={blueprint} blueprint /></PageShell>;
}
