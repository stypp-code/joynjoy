import type { Metadata } from "next";
import Link from "next/link";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { OffersBrowser } from "@/components/OffersBrowser";

export const metadata: Metadata = {
  title: "Offers",
  description: "Offers by audience: inaugural, regional visitors, schools, colleges, weekdays, bulk booking and corporates.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero
        title="Offers"
        line="Deals by audience, each with clear dates and terms. Looking for passes or group packages?"
        crumbs={[{ label: "Offers" }]}
        band="sun"
      >
        <nav aria-label="Offers and packages" className="flex flex-wrap gap-2">
          <span aria-current="page" className="inline-flex min-h-12 items-center rounded-full border-2 border-navy bg-navy px-5 font-extrabold text-white">Offers</span>
          <Link href="/packages/" className="inline-flex min-h-12 items-center rounded-full border-2 border-navy bg-white px-5 font-extrabold hover:bg-aqua">Packages</Link>
        </nav>
      </PageHero>
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <OffersBrowser />
      </Container>
      <BookCTA />
    </>
  );
}
