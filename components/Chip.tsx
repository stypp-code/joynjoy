import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CheckGlyph } from "./glyphs";

export type Tone = "white" | "lime" | "aqua" | "coral" | "sun" | "orange" | "navy" | "ground" | "slot";

const tones: Record<Tone, string> = {
  white: "bg-white text-navy",
  lime: "bg-lime text-navy",
  aqua: "bg-aqua text-navy",
  coral: "bg-coral text-navy",
  sun: "bg-sun text-navy",
  orange: "bg-orange text-navy",
  navy: "bg-navy text-white",
  ground: "bg-ground text-navy",
  slot: "bg-slot text-navy",
};

/** A static label: stickers, tags and status chips. */
export function Badge({
  tone = "white",
  children,
  className,
  size = "md",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-navy font-extrabold whitespace-nowrap",
        size === "sm" ? "px-2.5 py-0.5 text-[12px]" : "px-3.5 py-1 text-[14px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** The word "Sample" on any value the park has not confirmed (weather, crowd, busy days). */
export function SampleTag({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed px-2 py-px text-[12px] font-bold tracking-wide uppercase",
        dark ? "border-white/70 text-white" : "border-muted text-muted",
        className,
      )}
    >
      Sample
    </span>
  );
}

/** Interactive filter chip: 48 px tall, shows a check when selected. */
export function ChipButton({
  selected,
  onClick,
  children,
  className,
  controls,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  controls?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-controls={controls}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full border-2 border-navy px-4 text-[15px] font-extrabold whitespace-nowrap transition",
        "active:translate-x-0.5 active:translate-y-0.5",
        selected ? "bg-navy text-white shadow-hard-sm" : "bg-white text-navy hover:bg-aqua",
        className,
      )}
    >
      {selected ? <CheckGlyph className="text-sun" /> : null}
      {children}
    </button>
  );
}

/** Text in square brackets that the park still has to fill in. Kept visible on purpose. */
export function Ph({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("rounded bg-sun/45 px-1 font-extrabold text-navy [box-decoration-break:clone]", className)}>
      {children}
    </span>
  );
}
