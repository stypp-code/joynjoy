"use client";

import { useState } from "react";
import { heightBands, heightRules, rideFilters, rides, type HeightBand } from "@/content/rides";
import { RideCard } from "./RideCard";
import { ChipButton } from "./Chip";
import { Button } from "./Button";
import { ChevronDown } from "./glyphs";

/** Rides page: type chips, the height check, and the card grid, with an empty state. */
export function RidesBrowser() {
  const [filter, setFilter] = useState<string>("all");
  const [band, setBand] = useState<HeightBand | null>(null);
  const [heightOpen, setHeightOpen] = useState(false);
  const tag = rideFilters.find((f) => f.id === filter)?.tag ?? null;
  const list = rides.filter((r) => (!tag || r.tags.includes(tag)) && (!band || r.bands[band].status !== "no"));

  return (
    <>
      <div className="ride-toolbar">
        <div className="ride-categories park-filter-strip" role="group" aria-label="Attraction categories">
          {rideFilters.map((f) => (
            <ChipButton key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)} controls="ride-grid">
              {f.label}
            </ChipButton>
          ))}
        </div>
        <button className="ride-height-toggle" type="button" aria-expanded={heightOpen} aria-controls="ride-height-options"
          onClick={() => setHeightOpen((value) => !value)}>Height &amp; safety{band && <span>{heightBands.find((item) => item.id === band)?.label}</span>} <ChevronDown />
        </button>
        <div className="ride-height-options" id="ride-height-options" hidden={!heightOpen}>
            <div role="group" aria-label="Child's height">
              {heightBands.map((item) => (
                <ChipButton key={item.id} selected={band === item.id} controls="ride-grid"
                  onClick={() => setBand(band === item.id ? null : item.id)}>{item.label}</ChipButton>
              ))}
            </div>
            <p>{heightRules.join(" ")}</p>
        </div>
      </div>
      <p className="ride-count" aria-live="polite">{list.length} of {rides.length} attractions</p>
      <h2 className="sr-only">Attractions</h2>
      {list.length ? (
        <div id="ride-grid" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((r, i) => (
            <RideCard key={r.slug} listing priority={i === 0} ride={r} check={band ? r.bands[band] : undefined} />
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
