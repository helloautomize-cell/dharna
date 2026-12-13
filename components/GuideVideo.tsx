"use client";
import { useState } from "react";
import type { GuideVideo as GuideVideoData } from "@/lib/videos";
import { videoEmbedUrl, videoWatchUrl } from "@/lib/videos";
import { Icon } from "./Icon";

export function GuideVideo({ video }: { video: GuideVideoData }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="grid items-start gap-8 md:grid-cols-[240px_1fr] lg:gap-10">
      <div className="mx-auto w-full max-w-[240px] md:mx-0">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-panel text-white shadow-[0_30px_70px_-42px_rgba(2,62,62,.7)] ring-1 ring-line">
          {play ? (
            <iframe
              src={`${videoEmbedUrl(video)}?autoplay=1&rel=0`}
              title={`${video.displayTitle} video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${video.displayTitle}`} className="group absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden p-6 text-left">
              <span aria-hidden="true" className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-teal-300/10 ring-1 ring-white/10" />
              <span aria-hidden="true" className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-rose-300/10 ring-1 ring-white/10" />
              <span className="relative font-mono text-[0.68rem] uppercase tracking-[0.16em] text-teal-100/80">Short video · {video.durationLabel}</span>
              <span className="relative mx-auto flex flex-col items-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-teal-800 shadow-xl transition-transform duration-300 group-hover:scale-105">
                  <Icon name="play" size={34} duo="teal" />
                </span>
                <span className="mt-4 text-[0.92rem] font-semibold text-white">Play video</span>
                <span className="mt-1 max-w-[12rem] text-[0.78rem] leading-relaxed text-white/62">YouTube loads only after you press play.</span>
              </span>
              <span className="relative display text-[1.45rem] leading-[1.1]">{video.displayTitle}</span>
            </button>
          )}
        </div>
      </div>
      <div>
        <p className="eyebrow">Watch · then read</p>
        <h3 className="display mt-2 text-[clamp(1.8rem,1.4rem+1.2vw,2.5rem)] leading-tight">{video.displayTitle}</h3>
        <p className="mt-4 max-w-[46rem] text-[1.04rem] leading-[1.75] text-ink-2">{video.summary}</p>
        <ul className="mt-5 space-y-2.5">
          {video.points.map((point) => (
            <li key={point} className="flex gap-3 text-[0.98rem] leading-relaxed text-ink-2">
              <Icon name="check" size={18} duo="none" className="mt-1 shrink-0 text-teal-700" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.92rem]">
          <a href={videoWatchUrl(video)} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent">Watch on YouTube <Icon name="arrow" size={16} duo="none" /></a>
          <span className="text-ink-2">Privacy-enhanced player. The video loads only after you choose to play it.</span>
        </div>
      </div>
    </div>
  );
}
