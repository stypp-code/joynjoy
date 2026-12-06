"use client";

import { useRef, useState } from "react";
import { videoFor } from "@/lib/assets";
import { Slot } from "./Slot";
import { PauseGlyph, PlayGlyph } from "./glyphs";
import { cn } from "@/lib/cn";

/**
 * Tall 9:16 reel tile. Shows the poster first (low data); a tap plays the clip with sound.
 * Until VIDEO-reel-0N is added, the tap shows which file is missing.
 */
export function ReelTile({
  title,
  video,
  poster,
  className,
}: {
  title: string;
  video: string;
  poster: string;
  className?: string;
}) {
  const src = videoFor(video);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) {
      setMissing((m) => !m);
      return;
    }
    if (v.paused) {
      v.muted = false;
      v.play().catch(() => undefined);
    } else v.pause();
  };

  return (
    <figure className={cn("relative aspect-[9/16] overflow-hidden rounded-card border-2 border-navy bg-navy shadow-hard", className)}>
      {src ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          loop
          preload="none"
          muted
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={title}
        >
          {src.webm ? <source src={src.webm} type="video/webm" /> : null}
          {src.mp4 ? <source src={src.mp4} type="video/mp4" /> : null}
        </video>
      ) : null}
      {!playing ? (
        <div className="absolute inset-0">
          <Slot id={poster} alt={`Poster frame: ${title}`} fill sizes="(min-width: 1024px) 20vw, 60vw" />
        </div>
      ) : null}
      <span className="absolute top-3 left-3 rounded-full border-2 border-navy bg-coral px-3 py-0.5 text-[13px] font-extrabold text-navy">
        Reel
      </span>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-navy/85 p-3 text-white">
        <span className="text-[16px] leading-tight font-extrabold">{title}</span>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? `Pause reel: ${title}` : `Play reel with sound: ${title}`}
          className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-navy bg-sun text-navy shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {playing ? <PauseGlyph /> : <PlayGlyph />}
        </button>
      </figcaption>
      {missing && !src ? (
        <p role="status" className="absolute inset-x-3 top-12 rounded-tile border-2 border-navy bg-white p-3 text-[13px] font-bold text-navy">
          Video coming soon. <span className="font-normal text-muted">Slot {video}</span>
        </p>
      ) : null}
    </figure>
  );
}
