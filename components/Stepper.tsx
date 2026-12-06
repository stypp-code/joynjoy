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
    <ol className={cn("no-scrollbar flex gap-2 overflow-x-auto pb-2", className)} aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const now = i === current;
        const inner = (
          <>
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border-2 border-navy text-[14px] font-extrabold",
                done ? "bg-lime" : now ? "bg-sun" : "bg-white",
              )}
            >
              {done ? <CheckGlyph /> : i + 1}
            </span>
            <span className={cn("text-[15px] font-extrabold whitespace-nowrap", !now && !done && "text-muted")}>{s}</span>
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
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  max?: number;
  dark?: boolean;
}) {
  const btn = cn(
    "grid size-12 place-items-center rounded-full border-2 transition active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-40",
    dark ? "border-white text-white hover:bg-white hover:text-navy" : "border-navy bg-white text-navy hover:bg-aqua",
  );
  return (
    <div className="flex items-center gap-2" role="group" aria-label={`${label} tickets`}>
      <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`One less ${label.toLowerCase()} ticket`}>
        <MinusGlyph />
      </button>
      <output aria-live="polite" className="w-8 text-center font-display text-[26px] leading-none">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`One more ${label.toLowerCase()} ticket`}>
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
      <span className={cn("relative h-8 w-14 rounded-full border-2 border-navy transition", checked ? "bg-lime" : "bg-slot")}>
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-6 rounded-full border-2 border-navy bg-white transition",
            checked && "translate-x-6",
          )}
        />
      </span>
      <span className="w-8 text-[14px]">{checked ? "On" : "Off"}</span>
    </button>
  );
}
