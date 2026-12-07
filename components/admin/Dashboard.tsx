"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { adminBookings, bookingAmount, dateLabel, lastSevenDays, ticketSummary, todaySold, todayRevenue, todayStats } from "@/content/admin-sample";
import { closedDays, dayLabel } from "@/content/calendar";
import { rs } from "@/content/prices";
import { useToast } from "../Toast";
import { SampleTag } from "../Chip";
import { Button } from "../Button";
import { AdminHeader, ConfirmDialog, SampleCell, StatCard, StatusChip, TableFrame, td, th, tr } from "./ui";
import { BarChart } from "./BarChart";
import { CheckGlyph, CloseGlyph } from "../glyphs";

export function Dashboard() {
  const toast = useToast();
  const [open, setOpen] = useState(true);
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <AdminHeader
        title="Dashboard"
        icon="admin-dashboard"
        line={<>Sun 6 Dec 2026. Every number on this screen is sample data. <SampleTag /></>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tickets sold today" value={String(todaySold)} line={`${todayStats.adult} adult, ${todayStats.concession} child and concession`} icon="ticket" />
        <StatCard label="Visitors expected" value={String(todayStats.expected)} line="Including gate sales" icon="crowd" />
        <StatCard label="Sample revenue" value={rs(todayRevenue)} line="Tickets sold today" icon="admin-bar-chart" />
        <div className={cn("flex flex-col justify-between gap-3 rounded-card border-2 border-navy/15 p-5 shadow-hard-sm", open ? "bg-lime" : "bg-slot")}>
          <p className="text-[15px] font-extrabold">Park today</p>
          <button
            type="button"
            role="switch"
            aria-checked={open}
            onClick={() => {
              if (open) {
                setConfirm(true);
                return;
              }
              setOpen(true);
              toast("Park open. Booking for today is on again.");
            }}
            className="flex min-h-16 flex-col items-start justify-center gap-0.5 rounded-tile border-2 border-navy/15 bg-white px-4 py-2 text-left"
          >
            <span className="flex items-center gap-2 text-[22px] font-extrabold whitespace-nowrap">
              {open ? <CheckGlyph /> : <CloseGlyph />}
              {open ? "Park open" : "Park closed"}
            </span>
            <span className="text-[14px] font-bold text-muted">{open ? "Tap to close" : "Tap to open"}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="week-h" className="rounded-card border-2 border-navy/15 bg-white p-5">
          <div className="mb-8 flex items-center justify-between gap-2">
            <h2 id="week-h" className="text-[18px] font-extrabold">Tickets sold, last seven days</h2>
            <SampleTag />
          </div>
          <BarChart label="Tickets sold, last seven days" unit="Tickets" data={lastSevenDays.map((d) => ({ label: d.day, value: d.tickets }))} />
        </section>

        <section aria-labelledby="closed-h" className="rounded-card border-2 border-navy/15 bg-white p-5">
          <h2 id="closed-h" className="text-[18px] font-extrabold">Upcoming closed days</h2>
          <ul className="mt-4 grid gap-3">
            {closedDays.map((d) => (
              <li key={d} className="flex items-center justify-between gap-3 rounded-tile border-2 border-navy/15 bg-ground px-4 py-3">
                <span className="flex items-center gap-2 font-extrabold">
                  <CloseGlyph className="size-4" /> {dayLabel(d)} 2026
                </span>
                <span className="text-[14px] text-muted">Reason: [REASON]</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[14px] text-muted">Booking is switched off for closed days.</p>
          <Button href="/admin/calendar/" variant="outline" size="sm" className="mt-4" arrow>
            Open park calendar
          </Button>
        </section>
      </div>

      <section aria-labelledby="recent-h" className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="recent-h" className="text-[18px] font-extrabold">Recent bookings</h2>
          <Link href="/admin/bookings/" className="inline-flex min-h-12 items-center font-extrabold underline underline-offset-4">
            All bookings
          </Link>
        </div>
        <TableFrame label="Recent bookings" minWidth={640}>
          <thead>
            <tr>
              <th scope="col" className={th}>Booking</th>
              <th scope="col" className={th}>Visit date</th>
              <th scope="col" className={th}>Tickets</th>
              <th scope="col" className={cn(th, "text-right")}>Amount</th>
              <th scope="col" className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {adminBookings.slice(0, 5).map((b) => (
              <tr key={b.id} className={tr}>
                <td className={td}><SampleCell>{b.id}</SampleCell></td>
                <td className={td}>{dateLabel(b.date)}</td>
                <td className={td}>{ticketSummary(b)}</td>
                <td className={cn(td, "text-right tabular-nums")}>{rs(bookingAmount(b))}</td>
                <td className={td}><StatusChip status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      </section>

      <ConfirmDialog
        open={confirm}
        title="Close the park today?"
        confirmLabel="Yes, close the park"
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          setOpen(false);
          toast("Park closed for today. Booking for today is off.");
        }}
      >
        <p>This switches off booking for today, Sun 6 Dec 2026, and shows &ldquo;Park closed today&rdquo; in the announcement bar.</p>
        <p className="mt-3">Guests already booked for today keep their tickets and can reschedule free. Preview: nothing is changed.</p>
      </ConfirmDialog>
    </>
  );
}
