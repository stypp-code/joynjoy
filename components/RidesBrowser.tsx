"use client";

import { useState } from "react";
import { rideFilters, rides, type HeightBand } from "@/content/rides";
import { RideCard } from "./RideCard";
import { ChipButton } from "./Chip";
import { Button } from "./Button";
import { HeightCheck } from "./HeightCheck";

/** Rides page: type chips, the height check, and the card grid, with an empty state. */
export function RidesBrowser() {
  const [filter, setFilter] = useState<string>("all");
  const [band, setBand] = useState<HeightBand | null>(null);
  const tag = rideFilters.find((f) => f.id === filter)?.tag ?? null;
  const list = rides.filter((r) => (!tag || r.tags.includes(tag)) && (!band || r.bands[band].status !== "no"));

  return (
    <>
      <p id="filter-label" className="mb-2 text-[13px] font-extrabold tracking-[0.14em] text-slate uppercase">
        Show me
      </p>
      <div role="group" aria-labelledby="filter-label" className="no-scrollbar edge-fade -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {rideFilters.map((f) => (
          <ChipButton key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)} controls="ride-grid">
            {f.label}
          </ChipButton>
        ))}
      </div>

      <HeightCheck value={band} onChange={setBand} className="mt-6" />

      <p aria-live="polite" className="mt-6 mb-4 text-[15px] font-bold text-slate">
        {list.length} of {rides.length} attractions
      </p>

      <h2 className="sr-only">Attractions</h2>
      {list.length ? (
        <div id="ride-grid" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((r) => (
            <RideCard key={r.slug} ride={r} check={band ? r.bands[band] : undefined} />
          ))}
        </div>
      ) : (
        <div id="ride-grid" className="rounded-card bg-white p-8 text-center shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
          <p className="font-splash text-[30px] leading-none uppercase">No rides match</p>
          <p className="mx-auto mt-2 max-w-md text-[17px] text-slate">
            Nothing in this group suits that height. Try another group, or clear the filters to see all eight.
          </p>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              setFilter("all");
              setBand(null);
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </>
  );
}
