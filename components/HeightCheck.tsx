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
    <div className={cn("rounded-card bg-teal/20 p-4 md:p-5", className)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-navy">
            <Icon name="height-ruler" size={26} />
          </span>
          <div>
            <p className="font-splash text-[26px] leading-none uppercase">Can my child ride?</p>
            <p className="mt-1 text-[15px] font-bold">Pick a height to see the answer for each ride.</p>
          </div>
        </div>
        <div className="no-scrollbar edge-fade -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0" role="group" aria-label="Child's height">
          {heightBands.map((b) => (
            <ChipButton key={b.id} selected={value === b.id} onClick={() => onChange(value === b.id ? null : b.id)}>
              {b.label}
            </ChipButton>
          ))}
        </div>
      </div>
      {!compact ? (
        <p className="mt-3 text-[15px] font-bold">{heightRules.join(" ")}</p>
      ) : null}
    </div>
  );
}
