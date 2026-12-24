import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { privateRobots } from "@/lib/public-metadata";
import { Container, PageHero } from "@/components/Section";
import { Button } from "@/components/Button";
import { ManageBooking } from "@/components/ManageBooking";
import { RefundBlock } from "@/components/PriceLadder";

export const metadata: Metadata = {
  robots: privateRobots,
  title: "My bookings",
  description: "Reschedule or cancel a Joy n Joyy booking: the rules, and a quick request to the park's team on WhatsApp.",
};

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const MyBookings = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/account/MyBookings").then((m) => m.MyBookings)) : null;

export default function AccountPage() {
  return (
    <>
      <PageHero edition="checkout"
        title="My bookings"
        highlight="bookings"
        line="Reschedule or cancel a visit, or ask about a booking. Our team replies on WhatsApp."
        crumbs={[{ label: "My bookings" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#manage-h">Manage a booking</Button>
          <Button href="/book/" variant="outline">Book another visit</Button>
        </div>
      </PageHero>
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        {MyBookings ? <MyBookings /> : null}
        <section aria-labelledby="manage-h" className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] sm:p-8">
          <h2 id="manage-h" className="mb-5 font-splash text-[32px] leading-none uppercase">
            Manage a booking
          </h2>
          <ManageBooking />
        </section>
        <div>
          <h2 className="mb-4 font-splash text-[28px] leading-none uppercase">The rules</h2>
          <RefundBlock stacked />
        </div>
      </Container>
    </>
  );
}
