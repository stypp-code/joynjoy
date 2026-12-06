import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { MyBookings } from "@/components/account/MyBookings";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "My bookings",
  description: "Your upcoming and past Joy n Joyy bookings, QR tickets, reschedule and cancel, and free entries left on your time pass.",
};

export default function BookingsPage() {
  return (
    <>
      <PageHero
        title="My bookings"
        line="Your tickets, ready to show at the gate. Sample bookings shown in this preview."
        crumbs={[{ label: "My account", href: "/account/" }, { label: "My bookings" }]}
        band="aqua"
      >
        <Button href="/account/" variant="outline" size="sm">Sign out</Button>
      </PageHero>
      <Container className="py-10 pb-24 md:py-14">
        <MyBookings />
      </Container>
    </>
  );
}
