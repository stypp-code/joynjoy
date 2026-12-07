"use client";

import { useMemo, useState } from "react";
import { experiences, rides } from "@/content/rides";
import { cn } from "@/lib/cn";
import { Container, SectionHeading } from "../Section";
import { Slot } from "../Slot";
import { StatsBand } from "../StatsBand";
import { CheckGlyph } from "../glyphs";
import { Rides } from "../splash/Rides";

/**
 * Home: "What are you here for?" and the stats band (unchanged), then the new rides wheel
 * and carousel, which the chips now steer.
 */
export function HomeRides() {
  const [exp, setExp] = useState<string>("all");
  const [taps, setTaps] = useState(0);
  const tag = experiences.find((e) => e.id === exp)?.tag ?? null;
  const highlight = useMemo(() => (tag ? rides.filter((r) => r.tags.includes(tag)).map((r) => r.slug) : null), [tag]);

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
                  aria-controls="ride-track"
                  onClick={() => {
                    setExp(e.id);
                    setTaps((n) => n + 1);
                  }}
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

      <Rides highlight={highlight} highlightKey={taps} />
    </>
  );
}
