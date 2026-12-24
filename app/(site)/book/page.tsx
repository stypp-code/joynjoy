import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Container, PageHero } from "@/components/Section";
import { BookingFlow } from "@/components/booking/BookingFlow";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const OnlineBooking = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/booking/OnlineBooking").then((m) => m.OnlineBooking)) : null;

export const metadata: Metadata = publicMetadata("/book/", {
  title: "Book tickets",
  description: "Book Joy n Joyy day tickets in four steps: date, tickets, extras and your details." + (OnlineBooking ? "" : " Adult ₹789; child, senior citizen and disabled ₹636."),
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
        {OnlineBooking ? <OnlineBooking /> : <BookingFlow />}
      </Container>
    </div>
  );
}
