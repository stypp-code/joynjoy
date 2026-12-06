import type { Metadata } from "next";
import Link from "next/link";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { PackagesBrowser } from "@/components/PackagesBrowser";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Time passes (Wave Rider Rs 50,000, Tide Surfer Rs 1,00,000, Splash Master Rs 2,00,000), school and college tiers, corporate packages and associate plans.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        title="Packages"
        line="Time passes, school and college groups, corporate days and associate plans. Each has a short enquiry form."
        crumbs={[{ label: "Offers", href: "/offers/" }, { label: "Packages" }]}
        band="aqua"
      >
        <nav aria-label="Offers and packages" className="flex flex-wrap gap-2">
          <Link href="/offers/" className="inline-flex min-h-12 items-center rounded-full border-2 border-navy bg-white px-5 font-extrabold hover:bg-sun">Offers</Link>
          <span aria-current="page" className="inline-flex min-h-12 items-center rounded-full border-2 border-navy bg-navy px-5 font-extrabold text-white">Packages</span>
        </nav>
      </PageHero>
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <PackagesBrowser />
      </Container>
      <BookCTA />
    </>
  );
}
