import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, Breadcrumbs } from "@/components/Section";
import { BookingFlow, BookingSkeleton } from "@/components/booking/BookingFlow";
import { KnLine } from "@/components/LangProvider";

export const metadata: Metadata = {
  title: "Book tickets",
  description: "Book Joy n Joyy day tickets in four steps: date, tickets, extras, details and payment. Live total on every screen.",
};

export default function BookPage() {
  return (
    <div className="pb-32 lg:pb-16">
      <section className="bg-sun pt-6 pb-8">
        <Container>
          <Breadcrumbs items={[{ label: "Tickets", href: "/tickets/" }, { label: "Book" }]} />
          <h1 className="font-display text-[44px] leading-[0.95] tracking-wide uppercase md:text-[64px]">Book tickets</h1>
          <KnLine />
          <p className="mt-2 text-[18px] font-bold">Four short steps. Your total updates as you go.</p>
        </Container>
      </section>
      <Container className="pt-8">
        <Suspense fallback={<BookingSkeleton />}>
          <BookingFlow />
        </Suspense>
      </Container>
    </div>
  );
}
