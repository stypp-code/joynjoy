import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { ParkMap } from "@/components/ParkMap";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Park map",
  description: "Map of Joy n Joyy: rides, food, shops, lockers, first aid, parking and toilets.",
};

export default function ParkMapPage() {
  return (
    <>
      <PageHero
        title="Park map"
        line="Rides, food, shops, lockers, first aid, parking and toilets. Tap a chip to show or hide a layer."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Park map" }]}
        band="aqua"
      />
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <ParkMap />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/plan-your-visit/#getting-here" variant="outline" arrow>How to get here</Button>
          <Button href="/guest-services/" variant="outline" arrow>Guest services</Button>
        </div>
      </Container>
      <BookCTA />
    </>
  );
}
