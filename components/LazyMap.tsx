"use client";
import { useEffect, useRef, useState } from "react";
import { mapsEmbedUrl, mapsDirectionsUrl, site } from "@/lib/site-config";
import { Icon } from "./Icon";

export function LazyMap() {
  const box = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setLoad(true); io.disconnect(); } }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-teal-50 ring-1 ring-line">
      {!shown && (
        <button type="button" onClick={() => setLoad(true)} className="absolute inset-0 grid place-items-center text-center" aria-label="Load the map">
          <span aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(var(--color-teal-100) 1px, transparent 1px), linear-gradient(90deg, var(--color-teal-100) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
          <span className="relative">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-rose-700 shadow-lg"><Icon name="pin" size={28} duo="rose" /></span>
            <span className="mt-3 block font-semibold">{site.clinicName}</span>
            <span className="block text-[0.92rem] text-ink-2">Map loads as you scroll. Get directions</span>
          </span>
        </button>
      )}
      {load && (
        <iframe
          src={mapsEmbedUrl}
          title={`Map showing ${site.clinicName}, ${site.address.line1}, ${site.address.line2}`}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
          onLoad={() => setShown(true)}
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <noscript><a href={mapsDirectionsUrl}>Open in Google Maps</a></noscript>
    </div>
  );
}
