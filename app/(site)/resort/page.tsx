import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { ResortRooms } from "@/components/splash/Resort";
import { amenities } from "@/content/home";

export const metadata: Metadata = publicMetadata("/resort/", {
  title: "Adventure Resort accommodation",
  description: "Explore deluxe rooms and dormitory accommodation at Joy n Joyy Adventure Resort, Honnavar. Ask the park about dates and group stays.",
}, { src: "/images/photos/30-resort-exterior.jpg", width: 1015, height: 527, alt: "Exterior of Joy n Joyy Adventure Resort" });

export default function ResortPage() {
  return (
    <>
      <PageHero edition="stay" band="white" title="Adventure Resort" line="Stay at the park in Honnavar, with rooms for two and dormitory accommodation for groups."
        photo="/images/photos/30-resort-exterior.jpg" crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Adventure Resort" }]} />
      <Container className="resort-stay py-12 md:py-16">
        <SectionHeading title="Rooms & group stays" line="Choose a room and share your dates with the resort team on WhatsApp." />
        <ResortRooms />
        <h2 className="mt-10 font-splash text-3xl">Resort amenities</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ label }) => <li key={label} className="rounded-tile border border-line bg-white px-4 py-3 font-bold">{label}</li>)}
        </ul>
      </Container>
    </>
  );
}
