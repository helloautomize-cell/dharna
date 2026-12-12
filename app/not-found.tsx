import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { NotFoundBody } from "@/components/NotFoundBody";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <PageShell><NotFoundBody /></PageShell>;
}
