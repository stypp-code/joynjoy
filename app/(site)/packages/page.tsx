import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { PackagesBrowser } from "@/components/PackagesBrowser";

export const metadata: Metadata = publicMetadata("/packages/", {
  title: "Packages",
  description:
    "Time-sharing plans (Wave Rider ₹50,000, Tide Surfer ₹1,00,000, Splash Master ₹2,00,000), corporate plans, school and college plans, and partner plans.",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero edition="groups" photo="/images/photos/14-wave-pool.jpg"
        title="Packages"
        line="Explore school, corporate, time-sharing and partner plans."
        crumbs={[{ label: "Offers", href: "/offers/" }, { label: "Packages" }]}
      />
      <Container className="py-12 md:py-16">
        <h2 className="sr-only">Available packages</h2>
        <PackagesBrowser />
      </Container>
    </>
  );
}
