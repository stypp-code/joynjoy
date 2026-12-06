import type { Metadata } from "next";
import { BookCTA, Container, PageHero, SectionHeading } from "@/components/Section";
import { PriceLadder, RainNote, RefundBlock, SeasonTable } from "@/components/PriceLadder";
import { LiveChips } from "@/components/BookingCard";
import { Button } from "@/components/Button";
import { SampleTag } from "@/components/Chip";
import { today } from "@/content/seasons";
import { dayStatus, weekdayIndex, weekdayShort, sampleMonth } from "@/content/calendar";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Tickets and timings",
  description:
    "Day tickets: Adult Rs 789. Child, senior citizen and disabled Rs 636. Hours by season, rain policy and the refund rule, all on one page.",
};

const strip = Array.from({ length: 14 }, (_, i) => 7 + i);

export default function TicketsPage() {
  return (
    <>
      <PageHero
        title="Tickets and timings"
        line="One price list, one set of hours, one refund rule. The same everywhere you see them."
        crumbs={[{ label: "Tickets and timings" }]}
        band="sun"
      />

      <Container className="py-10 md:py-14">
        {/* Open-today strip */}
        <div className="flex flex-col gap-4 rounded-card border-2 border-navy bg-white p-5 shadow-hard md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[14px] font-extrabold tracking-[0.14em] text-muted uppercase">Open today</p>
            <p className="font-display text-[34px] leading-none tracking-wide md:text-[44px]">{today.hours}</p>
          </div>
          <LiveChips />
        </div>

        <SectionHeading className="mt-14" title="Day tickets" line="Prices per person, per day. Pay the same online and at the gate." />
        <PriceLadder />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/book/" size="lg" arrow>
            Book now
          </Button>
          <Button href="/packages/" variant="outline" size="lg">
            See time passes
          </Button>
        </div>
      </Container>

      <section aria-labelledby="hours-h" className="bg-white py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading id="hours-h" title="Hours by season" line="Open all year. Only the closing time changes." />
            <SeasonTable />
          </div>
          <div>
            <h2 className="mb-4 font-display text-[36px] leading-none tracking-wide uppercase md:text-[44px]">Next two weeks</h2>
            <p className="mb-4 flex items-center gap-2 text-[16px] text-muted">
              Closed and busy days for {sampleMonth.label}. <SampleTag />
            </p>
            <ol className="grid grid-cols-7 gap-1.5" aria-label="Calendar, next 14 days">
              {strip.map((d) => {
                const s = dayStatus(d);
                return (
                  <li
                    key={d}
                    className={cn(
                      "flex min-h-20 flex-col items-center justify-center rounded-tile border-2 border-navy p-1 text-center",
                      s === "closed" ? "bg-slot" : s === "busy" ? "bg-sun" : "bg-ground",
                    )}
                  >
                    <span className="text-[12px] font-extrabold">{weekdayShort[weekdayIndex(sampleMonth.year, sampleMonth.month, d)]}</span>
                    <span className={cn("font-display text-[24px] leading-none", s === "closed" && "line-through")}>{d}</span>
                    <span className="text-[12px] leading-tight font-bold">{s === "closed" ? "Closed" : s === "busy" ? "Busy" : "Open"}</span>
                  </li>
                );
              })}
            </ol>
            <ul className="mt-4 flex flex-wrap gap-4 text-[14px] font-bold">
              <li className="flex items-center gap-2"><span className="size-4 rounded border-2 border-navy bg-ground" /> Open</li>
              <li className="flex items-center gap-2"><span className="size-4 rounded border-2 border-navy bg-sun" /> Busy</li>
              <li className="flex items-center gap-2"><span className="size-4 rounded border-2 border-navy bg-slot" /> Closed</li>
            </ul>
          </div>
        </Container>
      </section>

      <Container className="grid gap-6 py-12 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="mb-4 font-display text-[32px] leading-none tracking-wide uppercase">Rain policy</h2>
          <RainNote />
        </div>
        <div>
          <h2 className="mb-4 font-display text-[32px] leading-none tracking-wide uppercase">Refund rule</h2>
          <RefundBlock />
        </div>
      </Container>
      <div className="h-10" />
      <BookCTA />
    </>
  );
}
