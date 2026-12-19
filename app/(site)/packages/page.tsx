import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Link from "next/link";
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
      <PageHero photo="/images/photos/14-wave-pool.jpg"
        title="Packages"
        line="Time-sharing plans, corporate plans, schools and colleges, and partners. Ask about any of them on WhatsApp."
        crumbs={[{ label: "Offers", href: "/offers/" }, { label: "Packages" }]}
      >
        <nav aria-label="Offers and packages" className="flex flex-wrap gap-2">
          <Link href="/offers/" className="inline-flex min-h-12 items-center rounded-full border-2 border-white px-5 font-extrabold text-white hover:bg-white hover:text-navy">
            Offers
          </Link>
          <span aria-current="page" className="inline-flex min-h-12 items-center rounded-full bg-sun px-5 font-extrabold text-navy">
            Packages
          </span>
        </nav>
      </PageHero>
      <Container className="py-12 md:py-16">
        <h2 className="sr-only">Available packages</h2>
        <PackagesBrowser />
      </Container>
    </>
  );
}
