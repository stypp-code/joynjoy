"use client";

import { useState } from "react";
import { experiences, rides, type HeightBand } from "@/content/rides";
import { cn } from "@/lib/cn";
import { Container, SectionHeading } from "../Section";
import { Slot } from "../Slot";
import { RideCard } from "../RideCard";
import { HeightCheck } from "../HeightCheck";
import { StatsBand } from "../StatsBand";
import { Button } from "../Button";
import { CheckGlyph } from "../glyphs";

/** Home blocks 5 to 7: "What are you here for?", the stats band and the ride cards. */
export function HomeRides() {
  const [exp, setExp] = useState<string>("all");
  const [band, setBand] = useState<HeightBand | null>(null);
  const tag = experiences.find((e) => e.id === exp)?.tag ?? null;
  const list = tag ? rides.filter((r) => r.tags.includes(tag)) : rides;

  return (
    <>
      <section aria-labelledby="here-for" className="pt-12 pb-10 md:pt-16">
        <Container>
          <SectionHeading id="here-for" eyebrow="Pick your kind of fun" title="What are you here for?" line="Tap one and the rides below change to match." />
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-1 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-6">
            {experiences.map((e) => {
              const selected = e.id === exp;
              return (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="home-ride-list"
                  onClick={() => setExp(e.id)}
                  className={cn(
                    "relative w-[62%] shrink-0 snap-start overflow-hidden rounded-card border-2 border-navy bg-white text-left transition duration-200 hover:-translate-y-1 sm:w-[40%] md:w-auto",
                    selected ? "shadow-hard-sun ring-4 ring-navy" : "shadow-hard",
                  )}
                >
                  <div className="border-b-2 border-navy">
                    <Slot id={e.art} alt="" decorative />
                  </div>
                  <span className={cn("flex min-h-14 items-center justify-between gap-2 px-4 text-[17px] font-extrabold", selected && "bg-sun")}>
                    {e.label}
                    {selected ? (
                      <span className="grid size-7 place-items-center rounded-full border-2 border-navy bg-white">
                        <CheckGlyph className="size-4" />
                      </span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-label="The park in numbers" className="pb-14">
        <Container>
          <StatsBand />
        </Container>
      </section>

      <section aria-labelledby="rides-h" id="rides" className="pb-16 md:pb-20">
        <Container>
          <SectionHeading
            id="rides-h"
            eyebrow="Rides and attractions"
            title="Eight ways to get wet"
            line="Six open now, two coming soon. Every card shows the thrill level, the height limit and who it suits."
            action={
              <Button href="/rides/" variant="outline" arrow>
                See all rides
              </Button>
            }
          />
          <HeightCheck value={band} onChange={setBand} className="mb-8" />
          <p aria-live="polite" className="mb-4 text-[15px] font-bold text-muted">
            Showing {list.length} of {rides.length} attractions
            {exp !== "all" ? ` for "${experiences.find((e) => e.id === exp)?.label}"` : ""}.
          </p>
          <div
            id="home-ride-list"
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pt-1 pb-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4"
          >
            {list.map((r) => (
              <div key={r.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <RideCard ride={r} check={band ? r.bands[band] : undefined} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
