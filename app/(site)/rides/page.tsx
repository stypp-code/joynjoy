import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { RidesBrowser } from "@/components/RidesBrowser";

export const metadata: Metadata = {
  title: "Rides and attractions",
  description:
    "Eight attractions at Joy n Joyy: Water Slide, Wave Pool, Lazy Crazy River, Rain Dance, Swimming Pools, Children's Play Area, and two coming soon. Thrill level and height limit for each.",
};

export default function RidesPage() {
  return (
    <>
      <PageHero
        title="Rides"
        line="Six attractions open, two coming soon. Filter by type or by your child's height."
        crumbs={[{ label: "Rides" }]}
        band="coral"
      />
      <Container className="py-10 md:py-14">
        <RidesBrowser />
      </Container>
      <div className="h-16" />
      <BookCTA />
    </>
  );
}
