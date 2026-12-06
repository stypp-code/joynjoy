import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { DestinationCard } from "@/components/Cards";
import { Slot } from "@/components/Slot";
import { Button } from "@/components/Button";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  title: "Nearby places",
  description:
    "Ten places near Joy n Joyy: Apsarakonda, Murudeshwara, Yana Caves, Idagunji, Mirjan Fort, OM Beach Gokarna and more. Make a day of it.",
};

export default function NearbyPage() {
  return (
    <>
      <PageHero
        title="Nearby"
        line="Make it a trip. Ten places on the coast and in the hills, before or after your splash."
        crumbs={[{ label: "Nearby places" }]}
        band="lime"
      />
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <div className="mb-10 overflow-hidden rounded-card border-2 border-navy shadow-hard">
          <Slot id="ART-route-map" alt="Map of the park and the ten nearby places" caption="Use a real map export with the ten places marked." />
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {destinations.map((d) => (
            <li key={d.id}>
              <DestinationCard d={d} />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 rounded-card border-2 border-navy bg-coral p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[18px] font-extrabold">Want us to plan the whole trip, stay and all?</p>
          <Button href="/contact/#custom-trip" variant="dark" arrow>Plan a custom trip</Button>
        </div>
      </Container>
      <BookCTA />
    </>
  );
}
