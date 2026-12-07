"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Field, WhatsAppSent } from "./forms";

const needs = ["Reschedule my visit", "Cancel my booking", "Something else"] as const;
const phoneOk = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(v.trim());

/** Reschedule, cancel or ask about a booking: the request opens in WhatsApp, ready to send. */
export function ManageBooking() {
  const [need, setNeed] = useState<(typeof needs)[number]>(needs[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string>();
  if (sent) return <WhatsAppSent href={sent} onReset={() => setSent(undefined)} />;
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const get = (k: string) => String(data.get(k) ?? "").trim();
        const next: Record<string, string> = {};
        if (!phoneOk(get("phone"))) next.phone = "Enter the 10-digit mobile number you booked with.";
        setErrors(next);
        if (Object.keys(next).length) {
          e.currentTarget.querySelector<HTMLElement>('[name="phone"]')?.focus();
          return;
        }
        const href = whatsappLink(need, {
          "Mobile number": get("phone"),
          Name: get("name"),
          "Booking date": get("visit"),
          "New date": get("newdate"),
          Message: get("message"),
        });
        window.open(href, "_blank", "noopener");
        setSent(href);
      }}
    >
      <fieldset>
        <legend className="mb-2 text-[16px] font-extrabold">What do you need?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="radiogroup">
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={need === n}
              onClick={() => setNeed(n)}
              className={cn(
                "min-h-12 rounded-full border-2 px-5 text-left text-[16px] font-extrabold transition",
                need === n ? "border-navy bg-navy text-white" : "border-navy/15 bg-white hover:border-teal hover:bg-teal/15",
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>
      <Field label="Mobile number you booked with" name="phone" type="tel" inputMode="tel" autoComplete="tel" required error={errors.phone} />
      <Field label="Name on the booking" name="name" autoComplete="name" />
      <Field label="Visit date booked" name="visit" type="date" />
      {need === "Reschedule my visit" ? <Field label="New date you would like" name="newdate" type="date" hint="Within 90 days." /> : null}
      <Field label="Message" name="message" as="textarea" placeholder="Anything we should know?" />
      <div>
        <Button type="submit" arrow className="w-full sm:w-auto">
          Send on WhatsApp
        </Button>
        <p className="mt-2 text-[14px] text-slate">Opens WhatsApp with your request, ready to send to +91 97397 77566.</p>
      </div>
    </form>
  );
}
