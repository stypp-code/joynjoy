import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container, PageHero } from "@/components/Section";
import { RouteCards } from "@/components/Cards";
import { Icon } from "@/components/Slot";
import { MapEmbed } from "@/components/MapEmbed";
import { RainNote, SeasonTable, TicketExtras } from "@/components/PriceLadder";
import { HeightTable } from "@/components/HeightTable";
import { Button } from "@/components/Button";
import { CheckGlyph, CloseGlyph } from "@/components/glyphs";
import { dressCode } from "@/content/rides";
import { address, directionsHref, fromHonnavar, parking } from "@/content/destinations";
import { JsonLd } from "@/components/JsonLd";
import { parkWithHours } from "@/lib/structured-data";

export const metadata: Metadata = publicMetadata("/plan-your-visit/", {
  title: "Plan your visit",
  description:
    "Getting to Joy n Joyy by train or car, the map, hours by season, what to wear in the water, lockers and the wrist band, rain advisory, height rules and parking.",
});

const jump = [
  { id: "getting-here", label: "Getting here" },
  { id: "timings", label: "Timings" },
  { id: "wear", label: "What to wear" },
  { id: "lockers", label: "Lockers and wrist band" },
  { id: "rain", label: "Rain advisory" },
  { id: "height", label: "Height rules" },
  { id: "parking", label: "Parking" },
];

function Block({ id, title, icon, children }: { id: string; title: string; icon?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-b border-navy/10 py-10 first:pt-0 last:border-0">
      <h2 id={`${id}-h`} className="mb-5 flex items-center gap-3 font-splash text-[clamp(28px,6vw,42px)] leading-none uppercase">
        {icon ? (
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-teal/25 text-navy">
            <Icon name={icon} size={26} />
          </span>
        ) : null}
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PlanPage() {
  return (
    <>
      <JsonLd data={parkWithHours()} />
      <PageHero edition="guide" photo="/assets/attractions/castle-entrance.webp" photoPosition="50% 62%"
        title="Plan your visit"
        highlight="visit"
        line="Directions, dress code and wet-weather information."
        crumbs={[{ label: "Plan your visit" }]}
      />
      <Container className="grid gap-8 py-12 md:py-16 lg:grid-cols-[240px_1fr] lg:gap-10">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-2 text-[14px] font-extrabold tracking-[0.14em] text-slate uppercase">On this page</p>
          <ul className="no-scrollbar edge-fade flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1">
            {jump.map((j) => (
              <li key={j.id} className="shrink-0">
                <a
                  href={`#${j.id}`}
                  className="flex min-h-11 items-center rounded-full border-2 border-navy/15 bg-white px-4 text-[15px] font-extrabold whitespace-nowrap hover:border-teal hover:bg-teal/15 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:hover:bg-transparent lg:hover:underline"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <Block id="getting-here" title="Getting here" icon="map-pin">
            <p className="mb-5 max-w-2xl text-[17px] leading-relaxed">
              {address}. The park is {fromHonnavar}.
            </p>
            <MapEmbed className="mb-5" />
            <Button href={directionsHref} variant="outline" arrow className="mb-6">
              Get directions
            </Button>
            <RouteCards />
            <Button href="/resort/" variant="outline" className="mt-5">Explore overnight stays</Button>
          </Block>

          <Block id="timings" title="Timings" icon="clock">
            <SeasonTable />
            <p className="mt-4 text-[16px] text-slate">Open all year. Only the closing time changes with the season.</p>
          </Block>

          <Block id="wear" title="What to wear" icon="swimsuit">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-card bg-teal/20 p-5">
                <p className="text-[18px] font-extrabold">Wear in the water</p>
                <p className="mt-2 flex items-start gap-2 text-[17px] leading-relaxed">
                  <CheckGlyph className="mt-1" /> {dressCode.wear}
                </p>
                <p className="mt-3 text-[15px]">Forgot yours? Swimwear is sold in the park shop.</p>
              </div>
              <div className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
                <p className="text-[18px] font-extrabold">Not allowed in the water</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[16px]">
                  {dressCode.notAllowed.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <CloseGlyph className="size-4 text-coral" /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 rounded-card bg-sun/25 p-4 text-[16px] font-bold">Outside food is not allowed. Restaurants and snack counters inside keep you fed.</p>
          </Block>

          <Block id="lockers" title="Lockers and wrist band" icon="locker">
            <TicketExtras />
          </Block>

          <Block id="rain" title="Rain advisory" icon="rain-cloud">
            <RainNote />
          </Block>

          <Block id="height" title="Height rules" icon="height-ruler">
            <HeightTable />
          </Block>

          <Block id="parking" title="Parking" icon="parking">
            <p className="text-[17px]">{parking}</p>
            <Button href="/book/" className="mt-5" arrow>
              Book tickets
            </Button>
          </Block>
        </div>
      </Container>
    </>
  );
}
