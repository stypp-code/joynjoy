import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { DestinationCard } from "@/components/Cards";
import { MapEmbed } from "@/components/MapEmbed";
import { Button } from "@/components/Button";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = publicMetadata("/nearby/", {
  title: "Nearby places",
  description:
    "Ten places near Joy n Joyy, from Kandla Walk (5 km) and Apsarakonda (6 km) to Murudeshwara (30 km), OM Beach Gokarna (35 km) and Yana Caves (40 km).",
});

export default function NearbyPage() {
  return (
    <>
      <PageHero edition="coast" band="white" photo="/images/nearby/n_eco.jpg"
        title="Nearby places"
        highlight="Nearby"
        line="Ten coastal and hillside stops within 40 km of the park."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Nearby places" }]}
      />
      <Container className="py-12 md:py-16">
        <h2 className="sr-only">Destinations near the park</h2>
        <ul className="grid min-[420px]:grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
          {destinations.map((d) => (
            <li key={d.id}>
              <DestinationCard d={d} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] text-slate">Distances are from the park, by road.</p>
        <section className="nearby-map-band" aria-labelledby="park-location">
        <h2 id="park-location" className="mb-5 font-splash text-[clamp(28px,6vw,44px)] leading-none uppercase">Where the park is</h2>
        <MapEmbed />
        <div className="mt-10 flex flex-col gap-4 rounded-card bg-navy p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <p className="font-splash text-[26px] leading-tight uppercase md:text-[32px]">
            Want help planning the <span className="text-sun">whole trip?</span>
          </p>
          <Button href="/contact/#custom-trip" arrow>
            Plan a custom trip
          </Button>
        </div>
        </section>
      </Container>
    </>
  );
}
