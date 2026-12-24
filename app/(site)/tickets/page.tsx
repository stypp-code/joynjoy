import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { PriceLadder, RainNote, RefundBlock, SeasonTable, TicketExtras } from "@/components/PriceLadder";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { online } from "@/lib/online";
import { parkWithHours } from "@/lib/structured-data";

export const metadata: Metadata = publicMetadata("/tickets/", {
  title: "Tickets and timings",
  // No price here while the server sets them: this text is written when the site is built.
  description: online
    ? "Joy n Joyy day tickets for adults, children under 140 cm, senior citizens and disabled guests. See the opening hours for each season, and book."
    : "Joy n Joyy day tickets: adult ₹789; child under 140 cm, senior citizen and disabled ₹636. See the opening hours for each season, and book.",
});

export default function TicketsPage() {
  return (
    <>
      <JsonLd data={parkWithHours()} />
      <PageHero edition="admission" photo="/images/photos/02-water-slide-riders.jpg" band="aqua"
        title="Tickets and timings"
        highlight="Tickets"
        line={online ? "Prices for weekdays and weekends, and the hours for each season." : "The same price on weekdays and weekends, online and at the gate."}
        crumbs={[{ label: "Tickets and timings" }]}
      />

      <Container className="py-12 md:py-16">
        <SectionHeading title="Day tickets" line="Prices per person, per day." />
        <PriceLadder />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/book/" size="lg" arrow>
            Book tickets
          </Button>
          <Button href="/packages/" variant="outline" size="lg">
            See packages
          </Button>
        </div>
        <TicketExtras className="mt-10" />
      </Container>

      <section aria-labelledby="hours-h" className="bg-white py-12 md:py-16">
        <Container>
          <SectionHeading id="hours-h" title="Hours by season" line="Open all year. Only the closing time changes." />
          <SeasonTable />
          <RainNote className="mt-6" />
        </Container>
      </section>

      <section aria-labelledby="policy-h" className="py-12 md:py-16">
        <Container>
          <SectionHeading id="policy-h" title="Reschedule and refunds" line="For tickets booked online." />
          <RefundBlock />
          <p className="mt-6 text-[16px]">
            Questions? Ask our team: <a className="font-extrabold underline underline-offset-4" href="tel:+919739777566">+91 97397 77566</a>
          </p>
        </Container>
      </section>
    </>
  );
}
