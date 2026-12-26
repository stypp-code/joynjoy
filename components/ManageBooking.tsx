"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppNumber } from "./ParkLink";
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
      onChange={(event) => {
        if (event.target instanceof HTMLInputElement && event.target.name === "phone" && errors.phone && phoneOk(event.target.value)) {
          setErrors({});
        }
      }}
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
        <div className="account-choices">
          {needs.map((option) => (
            <label key={option}>
              <input className="sr-only" type="radio" name="request" value={option}
                checked={need === option} onChange={() => setNeed(option)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Mobile number you booked with" name="phone" type="tel" inputMode="tel" autoComplete="tel" required error={errors.phone} />
      <Field label="Name on the booking" name="name" autoComplete="name" />
      <Field label="Visit date booked" name="visit" type="date" />
      {need === "Reschedule my visit" ? <Field label="New date you would like" name="newdate" type="date" hint="Within 90 days." /> : null}
      <Field label="Message" name="message" as="textarea" placeholder="Anything we should know?" />
      <div>
        <Button variant="primary" type="submit" arrow className="w-full sm:w-auto">
          Send booking request
        </Button>
        <p className="mt-2 text-[14px] text-slate">Opens WhatsApp with your request, ready to send to <WhatsAppNumber />.</p>
      </div>
    </form>
  );
}
