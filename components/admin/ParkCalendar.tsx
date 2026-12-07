"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { busyDays, closedDays, dayLabel, daysInMonth, sampleMonth, weekdayIndex, weekdayShort } from "@/content/calendar";
import { seasons } from "@/content/seasons";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { SampleTag } from "../Chip";
import { AdminHeader, ConfirmDialog } from "./ui";
import { CloseGlyph } from "../glyphs";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";

export function ParkCalendar() {
  const toast = useToast();
  const [closed, setClosed] = useState<Record<number, string>>(Object.fromEntries(closedDays.map((d) => [d, "[REASON]"])));
  const [day, setDay] = useState<number | null>(16);
  const [reason, setReason] = useState("Maintenance");
  const [confirm, setConfirm] = useState(false);
  const { year, month, label } = sampleMonth;
  const n = daysInMonth(year, month);
  const lead = weekdayIndex(year, month, 1);

  return (
    <>
      <AdminHeader title="Park calendar" icon="admin-calendar-cross" line="Click a day to close it or open it again." />
      <p className="mb-5 flex items-start gap-3 rounded-tile border-2 border-navy/15 bg-sun/40 p-4 text-[16px] font-bold">
        <CloseGlyph className="mt-1 shrink-0" /> Booking is switched off for closed days.
      </p>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="month-h" className="rounded-card border-2 border-navy/15 bg-white p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 id="month-h" className="text-[20px] font-extrabold">{label}</h2>
            <SampleTag />
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {weekdayShort.map((w) => (
              <span key={w} aria-hidden className="pb-1 text-[13px] font-extrabold text-muted">{w}</span>
            ))}
            {Array.from({ length: lead }, (_, i) => <span key={`e${i}`} aria-hidden />)}
            {Array.from({ length: n }, (_, i) => i + 1).map((d) => {
              const isClosed = d in closed;
              const sel = day === d;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={sel}
                  aria-label={`${dayLabel(d)}${isClosed ? ", closed" : busyDays.includes(d) ? ", busy" : ", open"}`}
                  onClick={() => setDay(d)}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center rounded-tile border-2 text-[16px] font-extrabold",
                    sel ? "border-navy bg-navy text-white" : isClosed ? "border-navy/40 bg-slot" : "border-navy/15 bg-ground hover:border-navy",
                  )}
                >
                  <span className={cn(isClosed && "line-through")}>{d}</span>
                  <span className="text-[12px] font-bold">{isClosed ? "Closed" : " "}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="day-h" className="self-start rounded-card border-2 border-navy/15 bg-white p-5">
          {day ? (
            <>
              <h2 id="day-h" className="text-[20px] font-extrabold">{dayLabel(day)} 2026</h2>
              {day in closed ? (
                <>
                  <p className="mt-2 flex items-center gap-2 text-[16px]"><CloseGlyph className="size-4" /> Closed. Reason: {closed[day]}</p>
                  <Button
                    variant="primary"
                    className="mt-5"
                    onClick={() => {
                      setClosed((c) => {
                        const next = { ...c };
                        delete next[day];
                        return next;
                      });
                      toast(`${dayLabel(day)} is open again. Changes saved.`);
                    }}
                  >
                    Open this day
                  </Button>
                </>
              ) : (
                <>
                  <p className="mt-2 text-[16px]">Open. Guests can book this day.</p>
                  <label className="mt-4 block">
                    <span className="mb-1 block text-[14px] font-extrabold">Reason for closing</span>
                    <select value={reason} onChange={(e) => setReason(e.target.value)} className={input}>
                      <option>Maintenance</option>
                      <option>Heavy rain</option>
                      <option>Private event</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <Button variant="primary" className="mt-5" onClick={() => setConfirm(true)}>
                    Mark as closed
                  </Button>
                </>
              )}
            </>
          ) : (
            <p id="day-h" className="text-[16px]">Pick a day on the calendar.</p>
          )}
        </section>
      </div>

      <section aria-labelledby="hours-h" className="mt-8">
        <h2 id="hours-h" className="mb-3 text-[20px] font-extrabold">Season hours</h2>
        <form
          className="grid gap-4 lg:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            toast("Changes saved");
          }}
        >
          {seasons.map((s) => (
            <fieldset key={s.id} className="rounded-card border-2 border-navy/15 bg-white p-4">
              <legend className="px-1 text-[17px] font-extrabold">{s.name}</legend>
              <p className="text-[14px] text-muted">{s.months}</p>
              <label className="mt-3 block">
                <span className="mb-1 block text-[14px] font-extrabold">Weekdays</span>
                <input defaultValue={s.weekday} className={input} />
              </label>
              <label className="mt-3 block">
                <span className="mb-1 block text-[14px] font-extrabold">Weekends</span>
                <input defaultValue={s.weekend} className={input} />
              </label>
            </fieldset>
          ))}
          <div className="lg:col-span-3">
            <Button type="submit" variant="outline">Save season hours</Button>
          </div>
        </form>
      </section>

      <ConfirmDialog
        open={confirm}
        title={day ? `Close the park on ${dayLabel(day)}?` : "Close the park?"}
        confirmLabel="Yes, close this day"
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          if (!day) return;
          setClosed((c) => ({ ...c, [day]: reason }));
          toast(`${dayLabel(day)} marked closed. Changes saved.`);
        }}
      >
        {day ? (
          <p>
            Booking switches off for {dayLabel(day)} 2026 (reason: {reason}). The day shows as closed on the booking calendar. Guests already booked are asked to reschedule, free. Preview: nothing is changed.
          </p>
        ) : null}
      </ConfirmDialog>
    </>
  );
}
