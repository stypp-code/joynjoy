"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Single-series bar chart in plain HTML. Bars are anchored to the baseline with 4 px rounded tops
 * and a 2 px navy outline (aqua alone is too light on white, so the outline, the labels and the
 * table view carry the values). Each bar is its own hover and focus target with a tooltip.
 */
export function BarChart({
  data,
  unit,
  label,
  className,
}: {
  data: { label: string; value: number }[];
  unit: string;
  label: string;
  className?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const max = Math.max(...data.map((d) => d.value));
  const top = Math.ceil(max / 50) * 50;
  const ticks = [top, top / 2, 0];
  const maxIdx = data.findIndex((d) => d.value === max);
  const last = data.length - 1;

  return (
    <figure className={className} aria-label={label}>
      {table ? (
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr className="border-b-2 border-navy">
              <th scope="col" className="py-2 font-extrabold">Day</th>
              <th scope="col" className="py-2 text-right font-extrabold">{unit}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="h-11 border-b border-navy/10">
                <th scope="row" className="font-bold">{d.label}</th>
                <td className="text-right tabular-nums">{d.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative grid grid-cols-[36px_1fr] gap-2" role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}>
          <div className="relative h-56 text-right text-[12px] text-muted" aria-hidden>
            {ticks.map((t, i) => (
              <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}>
                {t}
              </span>
            ))}
          </div>
          <div className="relative h-56">
            {ticks.map((t, i) => (
              <span
                key={t}
                aria-hidden
                className={cn("absolute inset-x-0 h-px", i === ticks.length - 1 ? "bg-navy" : "bg-navy/10")}
                style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 flex items-end gap-0.5">
              {data.map((d, i) => {
                const h = (d.value / top) * 100;
                const showLabel = i === maxIdx || i === last;
                return (
                  <div
                    key={d.label}
                    tabIndex={0}
                    aria-label={`${d.label}: ${d.value} ${unit.toLowerCase()}`}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="group relative flex h-full flex-1 items-end justify-center rounded-t-md outline-offset-2"
                  >
                    <div
                      className={cn(
                        "relative w-[62%] max-w-14 rounded-t-[4px] border-2 border-b-0 border-navy bg-aqua transition-[filter]",
                        hover === i && "brightness-110",
                      )}
                      style={{ height: `${h}%` }}
                    >
                      {showLabel ? (
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[13px] font-extrabold tabular-nums">{d.value}</span>
                      ) : null}
                    </div>
                    {hover === i ? (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 rounded-tile border-2 border-navy/15 bg-white px-3 py-2 text-left whitespace-nowrap shadow-hard-sm"
                      >
                        <span className="block text-[18px] leading-none font-extrabold tabular-nums">{d.value}</span>
                        <span className="mt-1 block text-[13px] text-muted">
                          {unit}, {d.label}
                        </span>
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
          <div />
          <div className="flex gap-0.5" aria-hidden>
            {data.map((d) => (
              <span key={d.label} className="flex-1 text-center text-[12px] leading-tight text-muted">
                {d.label.split(" ")[0]}
                <br />
                {d.label.split(" ").slice(1).join(" ")}
              </span>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setTable((t) => !t)}
        className="mt-3 inline-flex min-h-11 items-center text-[14px] font-extrabold underline underline-offset-4"
      >
        {table ? "Show as chart" : "Show as table"}
      </button>
    </figure>
  );
}
