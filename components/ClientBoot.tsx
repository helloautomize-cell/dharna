"use client";
import { useEffect } from "react";

/** Adds reveal-on-scroll and the top progress bar. Content stays visible without JS. */
export function ClientBoot() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal],[data-draw]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    const bar = document.getElementById("progress");
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar) bar.style.transform = `scaleX(${p})`;
      document.body.dataset.scrolled = h.scrollTop > 24 ? "1" : "0";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return <div id="progress" aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-teal-500" />;
}
