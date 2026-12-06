"use client";

import { useId, useState } from "react";
import { ADULT_PRICE, CONCESSION_PRICE, rs } from "@/content/prices";
import { today } from "@/content/seasons";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Counter } from "./Stepper";
import { SampleTag } from "./Chip";

/** Quick-booking card on the home page: date, adults, children and a live total. */
export function BookingCard({ className }: { className?: string }) {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const dateId = useId();
  const total = adults * ADULT_PRICE + children * CONCESSION_PRICE;
  const none = adults + children === 0;

  return (
    <section
      aria-labelledby={`${dateId}-h`}
      className={cn("rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-7", className)}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 id={`${dateId}-h`} className="font-display text-[30px] leading-none tracking-wide uppercase md:text-[36px]">
            Quick booking
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-[1.1fr_1fr_1fr] md:items-end">
            <div>
              <label htmlFor={dateId} className="mb-1.5 block font-extrabold">
                Visit date
              </label>
              <input
                id={dateId}
                type="date"
                className="block min-h-14 w-full rounded-tile border-2 border-navy bg-white px-4 text-[17px]"
              />
            </div>
            <div>
              <p className="mb-1.5 font-extrabold">
                Adults <span className="font-bold text-muted">{rs(ADULT_PRICE)} each</span>
              </p>
              <Counter label="Adult" value={adults} onChange={setAdults} />
            </div>
            <div>
              <p className="mb-1.5 font-extrabold">
                Children <span className="font-bold text-muted">{rs(CONCESSION_PRICE)} each</span>
              </p>
              <Counter label="Child" value={children} onChange={setChildren} />
            </div>
          </div>
          <p className="mt-3 text-[14px] text-muted">Senior citizen and disabled tickets ({rs(CONCESSION_PRICE)}) are on the next screen.</p>
        </div>
        <div className="flex flex-col gap-3 rounded-card border-2 border-navy bg-ground p-4 lg:min-w-[260px]">
          <p className="text-[15px] font-extrabold">Total</p>
          <p aria-live="polite" className="font-display text-[44px] leading-none">
            {rs(total)}
          </p>
          <p className="text-[14px] text-muted">Taxes: [YOUR TAX RULE]</p>
          <Button
            href={none ? "/book/" : `/book/?adults=${adults}&children=${children}`}
            size="lg"
            arrow
            aria-disabled={none || undefined}
          >
            Continue to book
          </Button>
          {none ? <p className="text-[14px] font-bold">Add at least one ticket to continue.</p> : null}
        </div>
      </div>
    </section>
  );
}

/** Three live chips: open now, rain, crowd. Values are samples until live data exists. */
export function LiveChips({ className }: { className?: string }) {
  const chips = [
    { label: today.status, tone: "bg-lime" },
    { label: today.rain, tone: "bg-aqua" },
    { label: today.crowd, tone: "bg-white" },
  ];
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)} aria-label="Park status today">
      {chips.map((c) => (
        <li key={c.label} className={cn("inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-navy px-3.5 text-[15px] font-extrabold", c.tone)}>
          <span aria-hidden className="size-2.5 rounded-full bg-navy" />
          {c.label}
        </li>
      ))}
      <li>
        <SampleTag />
      </li>
    </ul>
  );
}
