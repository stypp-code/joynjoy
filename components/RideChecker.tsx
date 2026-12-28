"use client";

import { useState } from "react";
import { heightBands, heightRules, type HeightBand, type Ride } from "@/content/rides";
import { ChipButton } from "./Chip";
import { RideStatusBadge } from "./RideCard";

/** "Can my child ride?" for a single ride. */
export function RideChecker({ ride }: { ride: Ride }) {
  const [band, setBand] = useState<HeightBand | null>(null);
  return (
    <div className="rounded-card bg-teal/20 p-5">
      <h2 className="font-splash text-[28px] leading-none uppercase">Can my child ride?</h2>
      <p className="mt-1 text-[16px] font-bold">How tall is your child?</p>
      <div role="group" aria-label="Child's height" className="mt-3 flex flex-wrap gap-2">
        {heightBands.map((b) => (
          <ChipButton key={b.id} selected={band === b.id} onClick={() => setBand(b.id)}>
            {b.label}
          </ChipButton>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-10">
        {band ? (
          <RideStatusBadge ride={ride} band={band} full />
        ) : (
          <p className="text-[15px] font-bold">Pick a height to see the answer for the {ride.name}.</p>
        )}
      </div>
      <p className="mt-3 text-[15px] font-bold">{heightRules.join(" ")}</p>
    </div>
  );
}
