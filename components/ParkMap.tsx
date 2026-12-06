"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Slot } from "./Slot";
import { ChipButton } from "./Chip";
import { Button } from "./Button";

const layers = [
  { id: "rides", label: "Rides", tone: "bg-coral" },
  { id: "food", label: "Food", tone: "bg-sun" },
  { id: "shops", label: "Shops", tone: "bg-lime" },
  { id: "lockers", label: "Lockers", tone: "bg-aqua" },
  { id: "first-aid", label: "First aid", tone: "bg-white" },
  { id: "parking", label: "Parking", tone: "bg-navy" },
  { id: "toilets", label: "Toilets", tone: "bg-slot" },
];

/**
 * In-park map slot (ART-park-map, 1280 by 640) with a pin legend and filter chips.
 * The chips are UI only: they mark which layers the finished map will show.
 */
export function ParkMap({ showButton, className }: { showButton?: boolean; className?: string }) {
  const [on, setOn] = useState<string[]>(layers.map((l) => l.id));
  const toggle = (id: string) => setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  return (
    <div className={className}>
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Show on map">
        {layers.map((l) => (
          <ChipButton key={l.id} selected={on.includes(l.id)} onClick={() => toggle(l.id)} controls="park-map-legend">
            <span aria-hidden className={cn("size-3.5 rounded-full border-2 border-navy", l.tone)} />
            {l.label}
          </ChipButton>
        ))}
      </div>
      <div className="overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard">
        <Slot
          id="ART-park-map"
          alt="Illustrated map of the park: rides, food, shops, lockers, first aid, parking and toilets"
          caption="Interactive pins are drawn on top of this map once the park layout is final."
        />
      </div>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ul id="park-map-legend" aria-label="Map legend" className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold">
          {layers.map((l) => (
            <li key={l.id} className={cn("flex items-center gap-2", !on.includes(l.id) && "opacity-40 line-through")}>
              <span aria-hidden className={cn("size-4 rounded-full border-2 border-navy", l.tone)} />
              {l.label}
              <span className="sr-only">{on.includes(l.id) ? "(shown)" : "(hidden)"}</span>
            </li>
          ))}
        </ul>
        {showButton ? (
          <Button href="/park-map/" variant="outline" arrow>
            Park map
          </Button>
        ) : null}
      </div>
    </div>
  );
}
