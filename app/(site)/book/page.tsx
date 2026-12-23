import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, PageHero } from "@/components/Section";
import { BookingFlow, BookingSkeleton } from "@/components/booking/BookingFlow";

export const metadata: Metadata = publicMetadata("/book/", {
  title: "Book tickets",
  description: "Book Joy n Joyy day tickets in four steps: date, tickets, extras and your details. Adult ₹789; child, senior citizen and disabled ₹636.",
});

export default function BookPage() {
  return (
    <div className="pb-32 lg:pb-16">
      <PageHero edition="checkout"
        title="Book tickets"
        highlight="tickets"
        line="Choose a date to start your booking."
        crumbs={[{ label: "Tickets", href: "/tickets/" }, { label: "Book" }]}
      />
      <Container className="pt-10">
        <Suspense fallback={<BookingSkeleton />}>
          <BookingFlow />
        </Suspense>
      </Container>
    </div>
  );
}
