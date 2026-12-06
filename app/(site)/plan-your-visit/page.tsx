import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { RouteCards } from "@/components/Cards";
import { Slot, Icon } from "@/components/Slot";
import { ParkMap } from "@/components/ParkMap";
import { RainNote, SeasonTable } from "@/components/PriceLadder";
import { HeightTable } from "@/components/HeightTable";
import { Button } from "@/components/Button";
import { CheckGlyph, CloseGlyph } from "@/components/glyphs";
import { dressCode } from "@/content/rides";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Plan your visit",
  description:
    "Getting to Joy n Joyy by bus, train or car, the park map, hours, what to wear, lockers and wrist band, rain advisory, height check and free parking.",
};

const jump = [
  { id: "getting-here", label: "Getting here" },
  { id: "map", label: "Map" },
  { id: "timings", label: "Timings" },
  { id: "wear", label: "What to wear" },
  { id: "lockers", label: "Lockers and wrist band" },
  { id: "rain", label: "Rain advisory" },
  { id: "height", label: "Height check" },
  { id: "parking", label: "Parking" },
];

function Block({ id, title, icon, children }: { id: string; title: string; icon?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-b-2 border-navy/10 py-10 first:pt-0 last:border-0">
      <h2 id={`${id}-h`} className="mb-5 flex items-center gap-3 font-display text-[34px] leading-none tracking-wide uppercase md:text-[44px]">
        {icon ? <Icon name={icon} size={40} /> : null}
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PlanPage() {
  return (
    <>
      <PageHero
        title="Plan your visit"
        line="Everything to sort before you leave home: how to get here, what to wear, and what happens if it rains."
        crumbs={[{ label: "Plan your visit" }]}
        band="lime"
      />
      <Container className="grid gap-10 py-10 md:py-14 lg:grid-cols-[260px_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-2 text-[13px] font-extrabold tracking-[0.14em] text-muted uppercase">On this page</p>
          <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
            {jump.map((j) => (
              <li key={j.id} className="shrink-0">
                <a
                  href={`#${j.id}`}
                  className="flex min-h-12 items-center rounded-full border-2 border-navy bg-white px-4 text-[15px] font-extrabold whitespace-nowrap hover:bg-aqua lg:rounded-tile lg:border-transparent lg:bg-transparent lg:hover:border-navy"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Block id="getting-here" title="Getting here" icon="map-pin">
            <p className="mb-5 max-w-2xl text-[17px]">
              {site.address}. 2.5 km from Honnavar, on the Gokarna, Murudeshwara and Jog Falls route.
            </p>
            <div className="mb-6 overflow-hidden rounded-card border-2 border-navy shadow-hard">
              <Slot id="ART-route-map" alt="Map showing the park near Honnavar" caption="Use a real map export here." />
            </div>
            <RouteCards />
          </Block>

          <Block id="map" title="Park map">
            <ParkMap showButton />
          </Block>

          <Block id="timings" title="Timings" icon="clock">
            <SeasonTable />
            <p className="mt-4 text-[16px] text-muted">Open all year. The same hours apply online, at the gate and on every page of this site.</p>
          </Block>

          <Block id="wear" title="What to wear and bring" icon="swimsuit">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-card border-2 border-navy bg-lime p-5">
                <p className="text-[18px] font-extrabold">Wear in the water</p>
                <p className="mt-2 flex items-center gap-2 text-[17px]"><CheckGlyph /> {dressCode.wear}</p>
                <p className="mt-3 text-[15px]">Forgot yours? Swimwear is sold in the park shop.</p>
              </div>
              <div className="rounded-card border-2 border-navy bg-white p-5">
                <p className="text-[18px] font-extrabold">Not allowed in the water</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[16px]">
                  {dressCode.notAllowed.map((d) => (
                    <li key={d} className="flex items-center gap-2"><CloseGlyph className="size-4" /> {d}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 rounded-tile border-2 border-navy bg-white p-4 text-[16px] font-bold">Outside food is not allowed. Four kitchens inside keep you fed.</p>
          </Block>

          <Block id="lockers" title="Lockers and wrist band" icon="locker">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-card border-2 border-navy bg-white p-5">
                <p className="text-[18px] font-extrabold">Lockers, changing rooms and showers</p>
                <p className="mt-2 text-[16px]">Inside the park. Price: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR PRICES]</span></p>
              </div>
              <div className="rounded-card border-2 border-navy bg-white p-5">
                <p className="text-[18px] font-extrabold">Wrist band</p>
                <p className="mt-2 text-[16px]">Collect it at the Wrist Band Facility. Price and use: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR PRICES]</span></p>
              </div>
            </div>
          </Block>

          <Block id="rain" title="Rain advisory" icon="rain-cloud">
            <RainNote />
          </Block>

          <Block id="height" title="Height check" icon="height-ruler">
            <HeightTable />
          </Block>

          <Block id="parking" title="Parking" icon="parking">
            <p className="text-[17px]">Parking at the park is free. Honnavar town is 2.5 km away.</p>
            <Button href="/book/" className="mt-5" arrow>Book ticket</Button>
          </Block>
        </div>
      </Container>
      <div className="h-10" />
      <BookCTA />
    </>
  );
}
