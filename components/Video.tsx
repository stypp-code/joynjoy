"use client";

import { useEffect, useRef, useState } from "react";
import { videoFor } from "@/lib/assets";
import { slotDef } from "@/content/slots";
import { Slot } from "./Slot";
import { cn } from "@/lib/cn";
import { PauseGlyph, PlayGlyph } from "./glyphs";

type VideoProps = {
  id: string;
  poster: string;
  alt: string;
  className?: string;
  /** Show the slot spec label while the file is missing. */
  label?: string;
  controlsClassName?: string;
  priority?: boolean;
};

function prefersStill() {
  if (typeof window === "undefined") return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slow = !!conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType ?? ""));
  return reduce || slow;
}

/**
 * Full-bleed looping video slot. With VIDEO-<id>.mp4/.webm in public/assets/video it plays muted
 * and looping (not when motion is reduced or the connection is slow). Without the file the poster
 * slot fills the box, with the pause and sound buttons in place.
 */
export function Video({ id, poster, alt, className, label, controlsClassName, priority }: VideoProps) {
  const src = videoFor(id);
  const def = slotDef(id);
  const ref = useRef<HTMLVideoElement>(null);
  // Without a file the buttons still show the "playing" state, ready for the real clip.
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (prefersStill()) v.pause();
    else v.play().catch(() => v.pause());
  }, []);

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return setPlaying((p) => !p);
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };
  const toggleSound = () => {
    if (ref.current) ref.current.muted = !muted;
    setMuted((m) => !m);
  };

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {src ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {src.webm ? <source src={src.webm} type="video/webm" /> : null}
          {src.mp4 ? <source src={src.mp4} type="video/mp4" /> : null}
        </video>
      ) : (
        <Slot id={poster} alt={alt} fill priority={priority} />
      )}
      {!src && label ? (
        <p className="absolute top-3 right-3 z-10 hidden max-w-sm rounded-xl border-2 border-navy bg-white px-3 py-2 text-[12px] leading-snug font-bold text-navy shadow-hard-sm md:block">
          {id} · {def.w}×{def.h}
          <span className="block font-normal text-muted">{label}</span>
        </p>
      ) : null}
      <div className={cn("absolute right-4 bottom-4 z-20 flex gap-2", controlsClassName)}>
        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={!playing}
          aria-label={playing ? "Pause video" : "Play video"}
          className="grid size-12 place-items-center rounded-full border-2 border-navy bg-white text-navy shadow-hard-sm transition hover:bg-aqua active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {playing ? <PauseGlyph /> : <PlayGlyph />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className="h-12 rounded-full border-2 border-navy bg-white px-4 text-[14px] font-extrabold text-navy shadow-hard-sm transition hover:bg-aqua active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}
