"use client";

import { useState } from "react";
import { heightBands, rideFilters, rides, type HeightBand } from "@/content/rides";
import { RideCard } from "./RideCard";
import { ChipButton } from "./Chip";
import { Button } from "./Button";
import { HeightCheck } from "./HeightCheck";

/** Rides page: filter bar (type and height) and the card grid, with an empty state. */
export function RidesBrowser() {
  const [filter, setFilter] = useState<string>("all");
  const [band, setBand] = useState<HeightBand | null>(null);
  const tag = rideFilters.find((f) => f.id === filter)?.tag ?? null;
  const list = rides.filter(
    (r) => (!tag || r.tags.includes(tag)) && (!band || r.bands[band].status !== "no"),
  );

  return (
    <>
      <div className="sticky top-[66px] z-30 -mx-4 border-y-2 border-navy bg-ground/95 px-4 py-3 backdrop-blur md:static md:mx-0 md:rounded-card md:border-2 md:bg-white md:p-4 md:shadow-hard">
        <p id="filter-label" className="mb-2 text-[13px] font-extrabold tracking-[0.14em] text-muted uppercase">
          Show me
        </p>
        <div role="group" aria-labelledby="filter-label" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {rideFilters.map((f) => (
            <ChipButton key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)} controls="ride-grid">
              {f.label}
            </ChipButton>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label htmlFor="height-select" className="text-[15px] font-extrabold">
            Height
          </label>
          <select
            id="height-select"
            value={band ?? ""}
            onChange={(e) => setBand((e.target.value || null) as HeightBand | null)}
            className="min-h-12 rounded-full border-2 border-navy bg-white px-4 text-[16px] font-bold"
          >
            <option value="">Any height</option>
            {heightBands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <HeightCheck value={band} onChange={setBand} className="mt-6" compact />

      <p aria-live="polite" className="mt-6 mb-4 text-[15px] font-bold text-muted">
        {list.length} of {rides.length} attractions
      </p>

      {list.length ? (
        <div id="ride-grid" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((r) => (
            <RideCard key={r.slug} ride={r} check={band ? r.bands[band] : undefined} />
          ))}
        </div>
      ) : (
        <div id="ride-grid" className="rounded-card border-2 border-dashed border-navy bg-white p-8 text-center">
          <p className="font-display text-[30px] leading-none tracking-wide uppercase">No rides match</p>
          <p className="mx-auto mt-2 max-w-md text-[17px] text-muted">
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
