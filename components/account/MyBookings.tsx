"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { rs } from "@/content/prices";
import { dayLabel, dayStatus } from "@/content/calendar";
import { timePasses } from "@/content/packages";
import { Badge, SampleTag } from "../Chip";
import { Button } from "../Button";
import { Slot, Icon } from "../Slot";
import { Tabs } from "../Tabs";
import { PreviewButton } from "../Toast";
import { ArrowLeft, CheckGlyph, CloseGlyph } from "../glyphs";

type Booking = { id: string; date: string; tickets: string; count: number; amount: number; status: "Paid" | "Used"; upcoming: boolean };

// Clearly fake sample bookings. Amounts follow the real ticket prices: 2 x 789 + 636 = 2,214.
const sample: Booking[] = [
  { id: "JNJ-SAMPLE-0001", date: "Sat 12 Dec 2026", tickets: "2 Adult, 1 Child", count: 3, amount: 2214, status: "Paid", upcoming: true },
  { id: "JNJ-SAMPLE-0002", date: "Sun 27 Dec 2026", tickets: "1 Adult", count: 1, amount: 789, status: "Paid", upcoming: true },
  { id: "JNJ-SAMPLE-0000", date: "Sun 15 Nov 2026", tickets: "2 Adult", count: 2, amount: 1578, status: "Used", upcoming: false },
];

type View =
  | { mode: "list" }
  | { mode: "detail" | "reschedule" | "cancel" | "cancelled"; id: string }
  | { mode: "rescheduled"; id: string; day: number };

const newDates = [14, 15, 16, 17, 18, 21, 22].filter((d) => dayStatus(d) !== "closed");

function StatusChip({ status }: { status: Booking["status"] | "Cancelled" | "Rescheduled" }) {
  const tone = status === "Paid" ? "lime" : status === "Cancelled" ? "coral" : status === "Rescheduled" ? "aqua" : "slot";
  return (
    <Badge tone={tone} size="sm" className="py-1 text-[13px]">
      {status === "Cancelled" ? <CloseGlyph className="size-3.5" /> : <CheckGlyph className="size-3.5" />}
      {status}
    </Badge>
  );
}

function BookingCardRow({ b, onOpen }: { b: Booking; onOpen: () => void }) {
  return (
    <article className="flex flex-col gap-4 rounded-card border-2 border-navy bg-white p-5 shadow-hard sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <Icon name="ticket" size={48} />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[19px] font-extrabold">{b.date}</h3>
            <StatusChip status={b.status} />
            <SampleTag />
          </div>
          <p className="mt-1 text-[16px]">{b.tickets} · {rs(b.amount)}</p>
          <p className="text-[14px] text-muted">Booking {b.id}</p>
        </div>
      </div>
      <Button variant={b.upcoming ? "dark" : "outline"} size="sm" onClick={onOpen} arrow>
        {b.upcoming ? "View ticket" : "View details"}
      </Button>
    </article>
  );
}

export function MyBookings() {
  const [view, setView] = useState<View>({ mode: "list" });
  const [pick, setPick] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const b = "id" in view ? sample.find((x) => x.id === view.id) : undefined;

  useEffect(() => {
    if (view.mode === "list") return;
    top.current?.scrollIntoView({ block: "start" });
    top.current?.focus({ preventScroll: true });
  }, [view]);

  const back = (
    <button
      type="button"
      onClick={() => setView({ mode: "list" })}
      className="mb-5 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-white px-4 font-extrabold hover:bg-aqua"
    >
      <ArrowLeft /> My bookings
    </button>
  );

  if (view.mode === "list") {
    const pass = timePasses[0];
    return (
      <div ref={top} tabIndex={-1} className="outline-none">
        <section aria-labelledby="pass-h" className="mb-10 grid gap-4 rounded-card border-2 border-navy bg-navy p-5 text-white shadow-hard-sun md:grid-cols-[1fr_auto] md:items-center md:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="sun" size="sm">Time pass holder</Badge>
              <SampleTag dark />
            </div>
            <h2 id="pass-h" className="mt-3 font-display text-[32px] leading-none tracking-wide text-sun uppercase">
              {pass.name} pass
            </h2>
            <p className="mt-2 text-[16px]">Valid for {pass.years} years. Valid until <span className="rounded bg-sun px-1 font-bold text-navy">[DATE]</span></p>
          </div>
          <div className="rounded-tile border-2 border-white p-4 text-center">
            <p className="text-[14px] font-extrabold uppercase">Free entries left</p>
            <p className="mt-1 font-display text-[48px] leading-none text-sun">[N]</p>
          </div>
        </section>

        <Tabs
          label="Bookings"
          tabs={[
            {
              id: "upcoming",
              label: "Upcoming",
              content: (
                <div className="grid gap-4">
                  {sample.filter((x) => x.upcoming).map((x) => (
                    <BookingCardRow key={x.id} b={x} onOpen={() => setView({ mode: "detail", id: x.id })} />
                  ))}
                </div>
              ),
            },
            {
              id: "past",
              label: "Past",
              content: (
                <div className="grid gap-4">
                  {sample.filter((x) => !x.upcoming).map((x) => (
                    <BookingCardRow key={x.id} b={x} onOpen={() => setView({ mode: "detail", id: x.id })} />
                  ))}
                </div>
              ),
            },
          ]}
        />
      </div>
    );
  }

  if (!b) return null;

  if (view.mode === "detail")
    return (
      <div ref={top} tabIndex={-1} className="outline-none">
        {back}
        <div className="grid gap-8 lg:grid-cols-[420px_1fr] lg:items-start">
          <article aria-label="QR ticket" className="rounded-card border-2 border-navy bg-white shadow-hard">
            <div className="flex items-center justify-between rounded-t-[20px] bg-navy px-5 py-4 text-white">
              <p className="font-display text-[26px] tracking-wide text-sun uppercase">Joy n Joyy</p>
              <SampleTag dark />
            </div>
            <div className="p-5">
              <div className={cn("mx-auto w-56", !b.upcoming && "opacity-50")}>
                <Slot id="ART-qr-sample" alt={`QR code for booking ${b.id}`} />
              </div>
              {!b.upcoming ? <p className="mt-2 text-center text-[15px] font-extrabold">This ticket was used.</p> : null}
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[16px]">
                <div><dt className="text-[13px] font-extrabold text-muted">Booking</dt><dd className="font-extrabold break-all">{b.id}</dd></div>
                <div><dt className="text-[13px] font-extrabold text-muted">Date</dt><dd className="font-extrabold">{b.date}</dd></div>
                <div><dt className="text-[13px] font-extrabold text-muted">Tickets</dt><dd className="font-extrabold">{b.tickets}</dd></div>
                <div><dt className="text-[13px] font-extrabold text-muted">Paid</dt><dd className="font-extrabold">{rs(b.amount)}</dd></div>
                <div className="col-span-2"><dt className="text-[13px] font-extrabold text-muted">Status</dt><dd className="mt-1"><StatusChip status={b.status} /></dd></div>
              </dl>
            </div>
          </article>
          <div>
            <h2 className="font-display text-[36px] leading-none tracking-wide uppercase md:text-[44px]">{b.date}</h2>
            <p className="mt-3 text-[17px]">Carry this ticket and a valid photo ID. Gates open at 10:30 AM.</p>
            {b.upcoming ? (
              <>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Button variant="primary" onClick={() => { setPick(null); setView({ mode: "reschedule", id: b.id }); }}>
                    Reschedule
                  </Button>
                  <Button variant="outline" onClick={() => setView({ mode: "cancel", id: b.id })}>
                    Cancel booking
                  </Button>
                  <PreviewButton variant="whatsapp" message="Preview: the ticket is sent to WhatsApp once live.">Send to WhatsApp</PreviewButton>
                  <PreviewButton message="Preview: the PDF ticket downloads once live.">Download PDF</PreviewButton>
                </div>
                <p className="mt-5 rounded-tile border-2 border-navy bg-lime p-4 text-[16px] font-bold">
                  Raining? Online tickets can be rescheduled free.
                </p>
              </>
            ) : (
              <p className="mt-6 text-[17px]">Past bookings cannot be changed. <Link href="/book/" className="font-extrabold underline underline-offset-4">Book a new visit</Link>.</p>
            )}
          </div>
        </div>
      </div>
    );

  if (view.mode === "reschedule")
    return (
      <div ref={top} tabIndex={-1} className="max-w-2xl outline-none">
        {back}
        <section aria-labelledby="resched-h" className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-8">
          <h2 id="resched-h" className="font-display text-[34px] leading-none tracking-wide uppercase">Pick a new date</h2>
          <p className="mt-3 text-[17px]">
            Moving booking <span className="font-extrabold">{b.id}</span> ({b.tickets}) from {b.date}. Online tickets can be rescheduled free.
          </p>
          <div role="radiogroup" aria-label="New date" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {newDates.map((d) => (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={pick === d}
                onClick={() => setPick(d)}
                className={cn(
                  "min-h-14 rounded-tile border-2 border-navy px-3 text-[16px] font-extrabold",
                  pick === d ? "bg-navy text-white shadow-hard-sm" : "bg-white hover:bg-aqua",
                )}
              >
                {dayLabel(d)}
              </button>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-[14px] text-muted">Dates from the sample calendar. <SampleTag /></p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" disabled={pick === null} onClick={() => pick && setView({ mode: "rescheduled", id: b.id, day: pick })} arrow>
              Confirm new date
            </Button>
            <Button variant="outline" onClick={() => setView({ mode: "detail", id: b.id })}>
              Keep {b.date.replace(" 2026", "")}
            </Button>
          </div>
        </section>
      </div>
    );

  if (view.mode === "rescheduled")
    return (
      <div ref={top} tabIndex={-1} className="max-w-2xl outline-none">
        <section role="status" className="rounded-card border-2 border-navy bg-lime p-6 shadow-hard md:p-8">
          <Badge tone="white"><CheckGlyph /> Rescheduled</Badge>
          <h2 className="mt-4 font-display text-[36px] leading-none tracking-wide uppercase">See you on {dayLabel(view.day)}</h2>
          <p className="mt-3 text-[17px]">
            Booking {b.id} now reads {dayLabel(view.day)} 2026. A fresh QR ticket goes to your WhatsApp. This is a preview, so nothing changed.
          </p>
          <Button variant="dark" className="mt-6" onClick={() => setView({ mode: "list" })}>
            Back to my bookings
          </Button>
        </section>
      </div>
    );

  if (view.mode === "cancel")
    return (
      <div ref={top} tabIndex={-1} className="max-w-2xl outline-none">
        {back}
        <section aria-labelledby="cancel-h" className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-8">
          <span className="grid size-14 place-items-center rounded-full border-2 border-navy bg-coral">
            <CloseGlyph />
          </span>
          <h2 id="cancel-h" className="mt-4 font-display text-[34px] leading-none tracking-wide uppercase">Cancel this booking?</h2>
          <p className="mt-3 text-[17px]">
            This cancels all {b.count} {b.count === 1 ? "ticket" : "tickets"} ({b.tickets}) for {b.date}, booking {b.id}. The QR ticket stops working at the gate.
          </p>
          <p className="mt-3 rounded-tile border-2 border-navy bg-ground p-4 text-[16px]">
            Refund: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR REFUND RULE]</span>
          </p>
          <p className="mt-3 text-[16px] font-bold">Only the date is a problem? Rescheduling is free.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="dark" onClick={() => setView({ mode: "cancelled", id: b.id })}>
              Yes, cancel booking
            </Button>
            <Button variant="outline" onClick={() => setView({ mode: "detail", id: b.id })}>
              Keep my booking
            </Button>
          </div>
        </section>
      </div>
    );

  return (
    <div ref={top} tabIndex={-1} className="max-w-2xl outline-none">
      <section role="status" className="rounded-card border-2 border-navy bg-white p-6 shadow-hard md:p-8">
        <StatusChip status="Cancelled" />
        <h2 className="mt-4 font-display text-[36px] leading-none tracking-wide uppercase">Booking cancelled</h2>
        <p className="mt-3 text-[17px]">
          Booking {b.id} for {b.date} is cancelled. Refund: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR REFUND RULE]</span>. This is a preview, so nothing changed.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="dark" onClick={() => setView({ mode: "list" })}>Back to my bookings</Button>
          <Button href="/book/" variant="outline">Book another day</Button>
        </div>
      </section>
    </div>
  );
}
