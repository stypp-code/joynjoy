"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { tickets, inr, type TicketType } from "@/content/prices";
import { outsideFoodNote } from "@/content/dining";
import { seasons } from "@/content/seasons";
import { offersNote } from "@/content/offers";
import { pickupNote } from "@/content/shop";
import { whatsappLink } from "@/lib/whatsapp";
import { Stepper, Counter, Toggle } from "../Stepper";
import { Button } from "../Button";
import { Field } from "../forms";
import { RefundBlock } from "../PriceLadder";
import { Icon } from "../Slot";
import { ArrowLeft } from "../glyphs";

const steps = ["Date", "Tickets", "Extras", "Your details"];

/** Shop items that can be pre-ordered and collected at the park (prices from the park's list). */
const shopExtras = [
  { id: "cap", label: "Swim cap", note: "Required for hygiene", price: 100, icon: "cap" },
  { id: "swimsuit", label: "Swimsuit", price: 100, icon: "swimsuit" },
  { id: "tshirt", label: "T-shirt (S – XXL)", price: 140, icon: "t-shirt" },
  { id: "towel", label: "Quick-dry towel", price: 100, icon: "shower" },
  { id: "goggles", label: "Goggles", price: 150, icon: "float-toy" },
];
const parkExtras = [
  { id: "locker", label: "Locker", note: "Available for rent at the park", icon: "locker" },
  { id: "band", label: "Prepaid wrist band", note: "Refundable deposit, balance refunded on return", icon: "wrist-band" },
];

const clampInt = (v: string | null, d: number) => {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= 0 && n <= 30 ? n : d;
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Season and hours for a yyyy-mm-dd date (weekends are Saturday and Sunday). */
function hoursFor(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  if (iso(date) !== value) return null;
  const md = m * 100 + d;
  const season = md >= 301 && md <= 615 ? seasons[0] : md >= 616 && md <= 930 ? seasons[1] : seasons[2];
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  return {
    label: date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }),
    season: season.name,
    weekend,
    hours: weekend ? season.weekend : season.weekday,
  };
}

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

function listenForVisitDate(refresh: () => void) {
  window.addEventListener("focus", refresh);
  return () => window.removeEventListener("focus", refresh);
}

export function BookingFlow() {
  const router = useRouter();
  const query = useSearchParams();
  const top = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [counts, setCounts] = useState<Record<TicketType, number>>(() => ({
    adult: clampInt(query.get("adults"), 2),
    child: clampInt(query.get("children"), 0),
    senior: 0,
    disabled: 0,
  }));
  const [extras, setExtras] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const today = useSyncExternalStore(listenForVisitDate, () => iso(new Date()), () => "");
  const info = date ? hoursFor(date) : null;
  const count = Object.values(counts).reduce((a, b) => a + b, 0);
  const ticketTotal = tickets.reduce((sum, t) => sum + counts[t.id] * t.price, 0);
  const chosenShop = shopExtras.filter((e) => extras[e.id]);
  const chosenPark = parkExtras.filter((e) => extras[e.id]);
  const shopTotal = chosenShop.reduce((s, e) => s + e.price, 0);
  const total = ticketTotal + shopTotal;

  const tomorrow = today ? new Date(today + "T12:00:00") : null;
  tomorrow?.setDate(tomorrow.getDate() + 1);
  const dateError = date && !info ? "Enter a valid visit date." : date && today && date < today ? "Pick today or a later date." : undefined;
  const canContinue = step === 0 ? !!date && !dateError : step === 1 ? count > 0 : true;

  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => {
      const heading = top.current?.querySelector<HTMLElement>("[data-booking-step]:not([hidden]) h2");
      heading?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  };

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
  const primaryLabel = step < 3 ? "Continue" : "Send booking on WhatsApp";

  // ---------- step bodies ----------
  const stepDate = (
    <div className="space-y-6">
      <div>
        <h2 tabIndex={-1} className="font-splash text-[30px] leading-none uppercase">Pick your day</h2>
        <p className="mt-1 text-[16px] text-slate">The park is open all year. Hours change with the season.</p>
      </div>
      <div className={`rounded-card bg-white p-4 md:p-5 ${shadow}`}>
        <label htmlFor="visit-date" className="mb-1.5 block text-[16px] font-extrabold">
          Visit date
        </label>
        <input
          id="visit-date"
          type="date"
          required
          min={today || undefined}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-invalid={dateError ? true : undefined}
          aria-describedby="visit-date-msg"
          className="block min-h-[52px] w-full rounded-tile border-2 border-navy/15 bg-white px-4 text-[17px] focus:border-teal aria-[invalid=true]:border-coral"
        />
        {today && tomorrow && (
          <div className="booking-dates" role="group" aria-label="Quick visit dates">
            <button type="button" aria-pressed={date === today} onClick={() => setDate(today)}>Today</button>
            <button type="button" aria-pressed={date === iso(tomorrow)} onClick={() => setDate(iso(tomorrow))}>Tomorrow</button>
          </div>
        )}
        <div id="visit-date-msg" aria-live="polite" className="mt-3 min-h-6">
          {dateError ? (
            <p className="border-l-4 border-coral pl-2 text-[15px] font-bold text-coral-ink">{dateError}</p>
          ) : info ? (
            <p className="flex items-start gap-2 rounded-tile bg-teal/20 p-3 text-[16px] font-bold">
              <Icon name="clock" size={22} className="mt-0.5" />
              <span>
                {info.label}: open {info.hours} ({info.season}, {info.weekend ? "weekend" : "weekday"} hours).
              </span>
            </p>
          ) : (
            <p className="text-[15px] text-slate">Pick a date to see that day&rsquo;s hours.</p>
          )}
        </div>
      </div>
    </div>
  );

  const stepTickets = (
    <div className="space-y-6">
      <div>
        <h2 tabIndex={-1} className="font-splash text-[30px] leading-none uppercase">How many are coming?</h2>
        <p className="mt-1 text-[16px] text-slate">The same price on weekdays and weekends.</p>
      </div>
      <ul className={`divide-y divide-navy/10 rounded-card bg-white ${shadow}`}>
        {tickets.map((t) => (
          <li key={t.id} className="booking-ticket p-4 md:p-5">
            <div className="min-w-0">
              <p className="text-[18px] font-extrabold">{t.label}</p>
              <p className="text-[14px] text-slate">
                {inr(t.price)} each · {t.id === "adult" ? "per day" : t.note.toLowerCase()}
              </p>
            </div>
            <Counter label={t.label} value={counts[t.id]} onChange={(n) => setCounts((c) => ({ ...c, [t.id]: n }))} />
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
      <div>
        <h2 tabIndex={-1} className="font-splash text-[30px] leading-none uppercase">Add extras</h2>
        <p className="mt-1 text-[16px] text-slate">All optional. {outsideFoodNote}</p>
      </div>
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
                  {e.note ? <p className="text-[13px] font-bold text-coral-ink">{e.note}</p> : null}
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
                  <p className="text-[13px] text-slate">{e.note}</p>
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
      <div>
        <h2 tabIndex={-1} className="font-splash text-[30px] leading-none uppercase">Your details</h2>
        <p className="mt-1 text-[16px] text-slate">Your booking opens in WhatsApp, ready to send. Our team confirms it and how to pay.</p>
      </div>
      <div className={`grid gap-5 rounded-card bg-white p-4 md:p-5 ${shadow}`}>
        <Field label="Name for the booking" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" required hint="Our team replies on WhatsApp on this number." error={errors.phone} />
        <Field label="Email (optional)" name="email" type="email" inputMode="email" autoComplete="email" error={errors.email} />
      </div>
      <RefundBlock compact />
      <button type="submit" tabIndex={-1} className="sr-only">
        Send booking on WhatsApp
      </button>
    </form>
  );

  const bodies = [stepDate, stepTickets, stepExtras];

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
    <div ref={top} className="booking-steps scroll-mt-28">
      <Stepper steps={steps} current={step} onSelect={go} className="booking-progress mb-6" />
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="min-w-0">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-navy/15 bg-white px-4 font-extrabold hover:border-teal hover:bg-teal/15"
            >
              <ArrowLeft /> Back to {steps[step - 1].toLowerCase()}
            </button>
          ) : (
            <Link href="/tickets/" className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-navy/15 bg-white px-4 font-extrabold hover:border-teal hover:bg-teal/15">
              <ArrowLeft /> Back to tickets and timings
            </Link>
          )}
          {step < 3 && <div data-booking-step>{bodies[step]}</div>}
          <div data-booking-step hidden={step !== 3}>{stepDetails}</div>
          <div className="mt-8 hidden lg:block">
            <Button size="lg" arrow onClick={primary} disabled={!canContinue} loading={sending}>
              {primaryLabel}
            </Button>
          </div>
        </div>
        <aside className="hidden lg:sticky lg:top-28 lg:block" aria-label="Order summary">
          {summary}
        </aside>
      </div>

      {/* Phone and tablet: summary at the end, total and main button pinned to the bottom */}
      <div className="mt-8 lg:hidden">{summary}</div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(11_31_77/0.08)] lg:hidden">
        <div className="mx-auto flex max-w-content items-center justify-between gap-3">
          <div className="shrink-0">
            <p className="text-[13px] font-extrabold text-slate">
              Total · {count} ticket{count === 1 ? "" : "s"}
            </p>
            <p aria-live="polite" className="font-splash text-[28px] leading-none">
              {inr(total)}
            </p>
          </div>
          <Button size="md" arrow={step < 3} onClick={primary} disabled={!canContinue} loading={sending} className="min-w-0 px-5">
            {step < 3 ? "Continue" : "Send on WhatsApp"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function BookingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading booking" className="space-y-4">
      <div className="h-12 w-2/3 animate-pulse rounded-full bg-slot" />
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-card bg-white" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-card bg-slot" />
      </div>
    </div>
  );
}
