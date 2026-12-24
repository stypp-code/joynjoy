"use client";

import { cn } from "@/lib/cn";
import { CheckGlyph, MinusGlyph, PlusGlyph } from "./glyphs";

/** Progress stepper for multi-step flows (booking, custom trip). Steps before `current` show a check. */
export function Stepper({
  steps,
  current,
  onSelect,
  className,
}: {
  steps: string[];
  current: number;
  onSelect?: (i: number) => void;
  className?: string;
}) {
  return (
    <ol className={cn("no-scrollbar edge-fade -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0", className)} aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const now = i === current;
        const inner = (
          <>
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-[14px] font-extrabold",
                done ? "bg-teal" : now ? "bg-sun" : "bg-white ring-2 ring-navy/15",
              )}
            >
              {done ? <CheckGlyph /> : i + 1}
            </span>
            <span className={cn("text-[15px] font-extrabold whitespace-nowrap", !now && !done && "text-slate")}>{s}</span>
          </>
        );
        return (
          <li key={s} aria-current={now ? "step" : undefined} className="flex shrink-0 items-center gap-2">
            {onSelect && (done || now) ? (
              <button type="button" onClick={() => onSelect(i)} className="flex min-h-12 items-center gap-2 rounded-full pr-2 hover:bg-white">
                {inner}
              </button>
            ) : (
              <span className="flex min-h-12 items-center gap-2 pr-2">{inner}</span>
            )}
            {i < steps.length - 1 ? <span aria-hidden className={cn("h-0.5 w-6 rounded bg-navy/30", done && "bg-navy")} /> : null}
          </li>
        );
      })}
    </ol>
  );
}

/** Minus / count / plus. Each button is 48 px. */
export function Counter({
  value,
  onChange,
  label,
  min = 0,
  max = 30,
  dark,
  unit = "ticket",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  max?: number;
  dark?: boolean;
  /** What is counted, or "" when the label already says it. */
  unit?: string;
}) {
  const thing = unit ? `${label.toLowerCase()} ${unit}` : label;
  const btn = cn(
    "grid size-12 place-items-center rounded-full border-2 transition active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-40",
    dark ? "border-white text-white hover:bg-white hover:text-navy" : "border-navy bg-white text-navy hover:bg-teal/20",
  );
  return (
    <div className="flex items-center gap-2" role="group" aria-label={unit ? `${label} ${unit}s` : label}>
      <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`One less ${thing}`}>
        <MinusGlyph />
      </button>
      <output aria-live="polite" className="w-8 text-center font-splash text-[26px] leading-none">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`One more ${thing}`}>
        <PlusGlyph />
      </button>
    </div>
  );
}

/** On/off switch with a visible word, not colour alone. */
export function Toggle({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("inline-flex min-h-12 items-center gap-2 rounded-full font-extrabold", className)}
    >
      <span className={cn("relative h-8 w-14 rounded-full transition", checked ? "bg-teal" : "bg-slot")}>
        <span
          className={cn(
            "absolute top-1 left-1 size-6 rounded-full bg-white shadow transition",
            checked && "translate-x-6",
          )}
        />
      </span>
      <span className="w-8 text-[14px]">{checked ? "On" : "Off"}</span>
    </button>
  );
}
