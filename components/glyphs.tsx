// The only drawn icons allowed by the brief: plus, minus, arrows, chevrons, check, close,
// play, pause and menu lines. Everything else is an ICON-* slot.
import { cn } from "@/lib/cn";

type G = { className?: string };
const base = "shrink-0";
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const PlusGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M5 12h14" />
  </svg>
);
export const ArrowRight = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
export const ChevronDown = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const ChevronRight = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
export const ChevronLeft = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);
export const CheckGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const CloseGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const PlayGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)}>
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
export const PauseGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className={cn(base, className)}>
    <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
    <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
  </svg>
);
export const MenuGlyph = ({ className }: G) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className={cn(base, className)} {...stroke}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

/** Wave-shaped section divider. Colour it with a text-* class. */
export function Wave({ className, flip }: G & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("block h-6 w-full md:h-10", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0 34c80 18 160 28 240 22s160-30 240-34 160 16 240 26 160 6 240-8 160-28 240-24 160 22 240 26v22H0z"
      />
    </svg>
  );
}
