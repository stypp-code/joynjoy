"use client";

import { heightBands, heightRules, type HeightBand } from "@/content/rides";
import { cn } from "@/lib/cn";
import { ChipButton } from "./Chip";
import { Icon } from "./Slot";

/** "Can my child ride?" Three height bands. The selected band marks every ride card. */
export function HeightCheck({
  value,
  onChange,
  className,
  compact,
}: {
  value: HeightBand | null;
  onChange: (b: HeightBand | null) => void;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("rounded-card border-2 border-navy bg-lime p-4 shadow-hard md:p-5", className)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <Icon name="height-ruler" size={40} />
          <div>
            <p className="font-display text-[26px] leading-none tracking-wide uppercase">Can my child ride?</p>
            <p className="mt-1 text-[15px] font-bold">Pick a height. Each ride shows yes, with an adult, or not yet.</p>
          </div>
        </div>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Child's height">
          {heightBands.map((b) => (
            <ChipButton key={b.id} selected={value === b.id} onClick={() => onChange(value === b.id ? null : b.id)}>
              {b.label}
            </ChipButton>
          ))}
        </div>
      </div>
      {!compact ? (
        <p className="mt-3 text-[14px] font-bold">
          {heightRules.join(" ")} <span className="rounded bg-white/70 px-1">[CONFIRM HEIGHT LIMITS]</span>
        </p>
      ) : null}
    </div>
  );
}
