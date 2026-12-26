"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { tickets, inr, type TicketType } from "@/content/prices";
import { outsideFoodNote } from "@/content/dining";
import { offersNote } from "@/content/offers";
import { pickupNote, shopPrice } from "@/content/shop";
import { whatsappLink } from "@/lib/whatsapp";
import { Counter, Toggle } from "../Stepper";
import { Field } from "../forms";
import { RefundBlock } from "../PriceLadder";
import { Icon } from "../Slot";
import { BookingFrame, DateStep, dateProblem, hoursFor, iso, shadow, StepHeading, useEarlyDate, useStartingCounts, useSteps, useToday } from "./parts";

/** Shop items that can be pre-ordered and collected at the park, at the prices of the Shop page. */
const shopExtras = [
  { id: "cap", label: "Swim cap", note: "Required for hygiene", price: shopPrice("essentials", "Caps"), icon: "cap" },
  { id: "swimsuit", label: "Swimsuit", price: shopPrice("swimwear", "Swimsuits"), icon: "swimsuit" },
  { id: "tshirt", label: "T-shirt (S – XXL)", price: shopPrice("tshirts", "S – XXL"), icon: "t-shirt" },
  { id: "towel", label: "Quick-dry towel", price: shopPrice("essentials", "Quick-dry towel"), icon: "shower" },
  { id: "goggles", label: "Goggles", price: shopPrice("essentials", "Goggles"), icon: "float-toy" },
];
const parkExtras = [
  { id: "locker", label: "Locker", note: "Available for rent at the park", icon: "locker" },
  { id: "band", label: "Prepaid wrist band", note: "Refundable deposit, balance refunded on return", icon: "wrist-band" },
];

export function BookingFlow() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const { top, step, go } = useSteps();
  const [date, setDate] = useState("");
  useEarlyDate(top, setDate);
  const starting = useStartingCounts();
  const [picked, setPicked] = useState<Partial<Record<TicketType, number>>>({});
  const counts: Record<TicketType, number> = {
    ...starting,
    ...picked,
  };
  const [extras, setExtras] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const today = useToday();
  const info = date ? hoursFor(date) : null;
  const count = Object.values(counts).reduce((a, b) => a + b, 0);
  const ticketTotal = tickets.reduce((sum, t) => sum + counts[t.id] * t.price, 0);
  const chosenShop = shopExtras.filter((e) => extras[e.id]);
  const chosenPark = parkExtras.filter((e) => extras[e.id]);
  const shopTotal = chosenShop.reduce((s, e) => s + e.price, 0);
  const total = ticketTotal + shopTotal;

  const dateError = dateProblem(date, today);
  const canContinue = step === 0 ? !!date && !dateError : step === 1 ? count > 0 : true;

  const send = () => {
    if (sending) return;
    if (!info || date < iso(new Date())) return go(0);
    if (count === 0) return go(1);
    const data = new FormData(formRef.current ?? undefined);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Please enter the name for the booking.";
    if (!/^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(get("phone"))) next.phone = "Enter a 10-digit Indian mobile number, like 98765 43210.";
    if (get("email") && !/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Enter an email address, like name@example.com.";
    setErrors(next);
    if (Object.keys(next).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const lines: Record<string, string> = {
      Date: info ? `${info.label} (${info.hours})` : date,
      Tickets: tickets
        .filter((t) => counts[t.id] > 0)
        .map((t) => `${counts[t.id]} × ${t.label} (${inr(t.price)})`)
        .join(", "),
      "Tickets total": inr(ticketTotal),
      "Shop pre-order": chosenShop.map((e) => `${e.label} (${inr(e.price)})`).join(", "),
      "At the park": chosenPark.map((e) => e.label).join(", "),
      Total: inr(total),
      Name: get("name"),
      Phone: get("phone"),
      Email: get("email"),
    };
    setSending(true);
    window.open(whatsappLink("Ticket booking", lines), "_blank", "noopener");
    router.push("/book/confirmed/");
  };

  const primary = () => {
    if (canContinue && !sending) {
      if (step < 3) go(step + 1);
      else send();
    }
  };
  // ---------- step bodies ----------
  const stepTickets = (
    <div className="space-y-6">
      <StepHeading title="How many are coming?">The same price on weekdays and weekends.</StepHeading>
      <ul className={`divide-y divide-navy/10 rounded-card bg-white ${shadow}`}>
        {tickets.map((t) => (
          <li key={t.id} className="booking-ticket p-4 md:p-5">
            <div className="min-w-0">
              <p className="text-[18px] font-extrabold">{t.label}</p>
              <p className="text-[14px] text-slate">
                {inr(t.price)} each · {t.id === "adult" ? "per day" : t.note.toLowerCase()}
              </p>
            </div>
            <Counter label={t.label} value={counts[t.id]} onChange={(n) => setPicked((c) => ({ ...c, [t.id]: n }))} />
          </li>
        ))}
      </ul>
      {count === 0 ? (
        <p role="alert" className="border-l-4 border-coral pl-3 text-[16px] font-bold text-coral-ink">
          Add at least one ticket to continue.
        </p>
      ) : null}
      <p className="rounded-card bg-sun/25 p-4 text-[15px] leading-relaxed font-bold">{offersNote}</p>
    </div>
  );

  const stepExtras = (
    <div className="space-y-6">
      <StepHeading title="Add extras">All optional. {outsideFoodNote}</StepHeading>
      <fieldset className={`rounded-card bg-white p-4 md:p-5 ${shadow}`}>
        <legend className="sr-only">Shop items</legend>
        <p className="font-splash text-[22px] uppercase">Shop pre-order</p>
        <p className="text-[14px] text-slate">{pickupNote}</p>
        <ul className="mt-2 divide-y divide-navy/10">
          {shopExtras.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-teal/20">
                  <Icon name={e.icon} size={22} />
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-extrabold">
                    {e.label} · {inr(e.price)}
                  </p>
                  {e.note ? <p className="text-[14px] font-bold text-coral-ink">{e.note}</p> : null}
                </div>
              </div>
              <Toggle checked={!!extras[e.id]} onChange={(v) => setExtras((x) => ({ ...x, [e.id]: v }))} label={`Add ${e.label}`} />
            </li>
          ))}
        </ul>
        <Link href="/food-and-shop/#shop" className="mt-2 inline-flex min-h-11 items-center text-[15px] font-extrabold underline underline-offset-4">
          See the full shop price list
        </Link>
      </fieldset>
      <fieldset className={`rounded-card bg-white p-4 md:p-5 ${shadow}`}>
        <legend className="sr-only">At the park</legend>
        <p className="font-splash text-[22px] uppercase">At the park</p>
        <ul className="mt-2 divide-y divide-navy/10">
          {parkExtras.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun/35">
                  <Icon name={e.icon} size={22} />
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-extrabold">{e.label}</p>
                  <p className="text-[14px] text-slate">{e.note}</p>
                </div>
              </div>
              <Toggle checked={!!extras[e.id]} onChange={(v) => setExtras((x) => ({ ...x, [e.id]: v }))} label={`I want a ${e.label.toLowerCase()}`} />
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );

  const stepDetails = (
    <form
      ref={formRef}
      noValidate
      onChange={(event) => {
        if (!(event.target instanceof HTMLInputElement)) return;
        const name = event.target.name;
        if (errors[name]) setErrors((current) => {
          const remaining = { ...current };
          delete remaining[name];
          return remaining;
        });
      }}
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      className="space-y-6"
    >
      <StepHeading title="Your details">Your booking opens in WhatsApp, ready to send. Our team confirms it and how to pay.</StepHeading>
      <div className={`grid gap-5 rounded-card bg-white p-4 md:p-5 ${shadow}`}>
        <Field label="Name for the booking" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" required hint="Our team replies on WhatsApp on this number." error={errors.phone} />
        <Field label="Email (optional)" name="email" type="email" inputMode="email" autoComplete="email" error={errors.email} />
      </div>
      <RefundBlock compact />
      <button type="submit" tabIndex={-1} className="sr-only">
        Request booking
      </button>
    </form>
  );

  const bodies = [<DateStep key="date" date={date} setDate={setDate} today={today} problem={dateError} />, stepTickets, stepExtras];

  // ---------- summary ----------
  const summary = (
    <div className={`booking-summary rounded-card bg-white p-5 ${shadow}`}>
      <h2 className="font-splash text-[26px] leading-none">Booking summary</h2>
      <dl className="mt-4 space-y-3 text-[16px]">
        <div className="flex justify-between gap-3">
          <dt className="font-bold text-slate">Date</dt>
          <dd className="text-right font-extrabold">{info ? info.label : "Not chosen yet"}</dd>
        </div>
        {tickets
          .filter((t) => counts[t.id] > 0)
          .map((t) => (
            <div key={t.id} className="flex justify-between gap-3">
              <dt>
                {counts[t.id]} × {t.label}
              </dt>
              <dd className="font-extrabold">{inr(counts[t.id] * t.price)}</dd>
            </div>
          ))}
        <div className="flex justify-between gap-3 border-t border-line pt-2">
          <dt>Ticket subtotal</dt><dd className="font-extrabold">{inr(ticketTotal)}</dd>
        </div>
        {chosenShop.map((e) => (
          <div key={e.id} className="flex justify-between gap-3">
            <dt>{e.label}</dt>
            <dd className="font-extrabold">{inr(e.price)}</dd>
          </div>
        ))}
        {chosenPark.map((e) => (
          <div key={e.id} className="flex justify-between gap-3">
            <dt>{e.label}</dt>
            <dd className="text-right text-[14px] font-bold text-slate">At the park</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-navy pt-4">
        <p className="font-extrabold">Booking total</p>
        <p aria-live="polite" className="font-splash text-[40px] leading-none">
          {inr(total)}
        </p>
      </div>
      {chosenPark.length > 0 && <p className="mt-2 text-sm text-slate">Locker rental or wrist band deposits are handled at the park and excluded from this total.</p>}
    </div>
  );

  return (
    <BookingFrame
      top={top}
      step={step}
      go={go}
      body={bodies[step]}
      details={stepDetails}
      summary={summary}
      bar={
        <>
          <p className="text-[14px] font-extrabold text-slate">
            Total · {count} ticket{count === 1 ? "" : "s"}
          </p>
          <p aria-live="polite" className="font-splash text-[28px] leading-none">
            {inr(total)}
          </p>
        </>
      }
      action={{ last: "Request booking", onClick: primary, disabled: !canContinue, loading: sending }}
    />
  );
}
