"use client";
import { useEffect, useState } from "react";
import { clinicStatus } from "@/lib/hours";
import { site } from "@/lib/site-config";

export function StatusChip({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const [s, setS] = useState<ReturnType<typeof clinicStatus> | null>(null);
  useEffect(() => {
    setS(clinicStatus());
    const t = setInterval(() => setS(clinicStatus()), 60_000);
    return () => clearInterval(t);
  }, []);
  const base = tone === "light" ? "bg-white/80 border-line text-ink" : "bg-white/10 border-white/20 text-panel-ink";
  return (
    <p className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-[0.9rem] backdrop-blur ${base} ${className}`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${s?.open ? "bg-success pulse-dot" : "bg-rose-500"}`} aria-hidden="true" />
      {/* Server text: the real hours. Browser swaps in the live status. */}
      <span>{s ? s.text : "Clinic OPD"}</span>
      <span className="opacity-60" aria-hidden="true">·</span>
      <span className="opacity-80">{site.hours.displayShort}</span>
    </p>
  );
}
