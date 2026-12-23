import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { ParkMap } from "@/components/ParkMap";
import { Button } from "@/components/Button";

export const metadata: Metadata = publicMetadata("/park-map/", {
  title: "Park map",
  description: "Where Joy n Joyy Water Park is, 2.5 km from Honnavar, and what is inside: rides, restaurants, the shop, lockers and parking.",
});

export default function ParkMapPage() {
  return (
    <>
      <PageHero edition="guide"
        title="Park map"
        highlight="map"
        line="Door No 75, Angadihitlu, Mavinakurva: 2.5 km from Honnavar."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Park map" }]}
      />
      <Container className="py-12 md:py-16">
        <ParkMap />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/plan-your-visit/#getting-here" variant="outline" arrow>
            How to get here
          </Button>
          <Button href="/nearby/" variant="outline" arrow>
            Nearby places
          </Button>
        </div>
      </Container>
    </>
  );
}
