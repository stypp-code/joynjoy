"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { tickets, rs, type TicketType } from "@/content/prices";
import { dining, outsideFoodNote } from "@/content/dining";
import {
  sampleMonth,
  daysInMonth,
  weekdayIndex,
  weekdayShort,
  dayStatus,
  dayLabel,
} from "@/content/calendar";
import { rainPolicy } from "@/content/seasons";
import { cn } from "@/lib/cn";
import { Stepper, Counter, Toggle } from "../Stepper";
import { Button } from "../Button";
import { Field } from "../forms";
import { RefundBlock } from "../PriceLadder";
import { Icon } from "../Slot";
import { SampleTag } from "../Chip";
import { ArrowLeft, CheckGlyph, CloseGlyph } from "../glyphs";

const steps = ["Date", "Tickets", "Extras", "Details and payment"];

const extrasList = [
  { id: "locker", group: "Park", label: "Locker", price: "[YOUR PRICES]", icon: "locker" },
  { id: "band", group: "Park", label: "Wrist band", price: "[YOUR PRICES]", icon: "wrist-band" },
  ...dining.map((d) => ({ id: `meal-${d.id}`, group: "Meals", label: d.name, price: "[YOUR MEAL PRICES]", icon: d.icon })),
  { id: "tshirt", group: "Shop (collect at the park)", label: "Branded T-shirt", price: "[YOUR PRICES]", icon: "t-shirt" },
  { id: "cap", group: "Shop (collect at the park)", label: "Cap", price: "[YOUR PRICES]", icon: "cap" },
  { id: "float", group: "Shop (collect at the park)", label: "Float", price: "[YOUR PRICES]", icon: "float-toy" },
  { id: "diapers", group: "Shop (collect at the park)", label: "Swim diapers", price: "[YOUR PRICES]", icon: "swimsuit" },
];

const payMethods = [
  { id: "upi", label: "UPI", line: "Pay from any UPI app" },
  { id: "other-1", label: "[YOUR PAYMENT METHODS]", line: "Second method" },
  { id: "other-2", label: "[YOUR PAYMENT METHODS]", line: "Third method" },
];

const clampInt = (v: string | null, d: number) => {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= 0 && n <= 30 ? n : d;
};

export function BookingFlow() {
  const params = useSearchParams();
  const router = useRouter();
  const top = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [day, setDay] = useState<number | null>(() => {
    // ?date=9 preselects a day of the sample month (used to preview the "Park closed" state).
    const d = Number(params.get("date"));
    return Number.isInteger(d) && d >= 7 && d <= 31 ? d : null;
  });
  const [counts, setCounts] = useState<Record<TicketType, number>>({
    adult: clampInt(params.get("adults"), 2),
    child: clampInt(params.get("children"), 0),
    senior: 0,
    disabled: 0,
  });
  const [coupon, setCoupon] = useState(params.get("offer")?.toUpperCase() ?? "");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [extras, setExtras] = useState<Record<string, boolean>>({});
  const [method, setMethod] = useState("upi");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);

  const count = Object.values(counts).reduce((a, b) => a + b, 0);
  const ticketTotal = tickets.reduce((sum, t) => sum + counts[t.id] * t.price, 0);
  const chosenExtras = extrasList.filter((e) => extras[e.id]);
  const status = day ? dayStatus(day) : null;

  const canContinue = useMemo(() => {
    if (step === 0) return !!day && status !== "closed";
    if (step === 1) return count > 0;
    return true;
  }, [step, day, status, count]);

  const go = (n: number) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pay = (form: HTMLFormElement | null) => {
    const data = form ? new FormData(form) : new FormData();
    const next: Record<string, string> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Please enter the name for the ticket.";
    if (!/^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(String(data.get("phone") ?? "").trim()))
      next.phone = "Enter a 10-digit Indian mobile number. Your QR ticket is sent here on WhatsApp.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? ""))) next.email = "Enter an email address, like name@example.com.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setPaying(true);
    window.setTimeout(() => router.push("/book/confirmed/"), 900);
  };

  const formRef = useRef<HTMLFormElement>(null);
  const primary = () => (step < 3 ? go(step + 1) : pay(formRef.current));
  const primaryLabel = step < 3 ? "Continue" : `Pay ${rs(ticketTotal)}`;

  // ---------- step bodies ----------
  const first = weekdayIndex(sampleMonth.year, sampleMonth.month, 1);
  const total = daysInMonth(sampleMonth.year, sampleMonth.month);
  const week = Array.from({ length: 7 }, (_, i) => 7 + i);

  const stepDate = (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-[30px] leading-none tracking-wide uppercase">Pick your day</h2>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-[16px] text-muted">
          Closed days are crossed out. Busy days carry a tag. <SampleTag />
        </p>
      </div>

      <div>
        <p className="mb-2 font-extrabold">This week</p>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0" role="group" aria-label="This week">
          {week.map((d) => {
            const s = dayStatus(d);
            const selected = day === d;
            return (
              <button
                key={d}
                type="button"
                aria-pressed={selected}
                onClick={() => setDay(d)}
                className={cn(
                  "flex min-h-20 min-w-[68px] shrink-0 flex-col items-center justify-center rounded-tile border-2 border-navy px-2 font-extrabold transition",
                  selected ? "bg-navy text-white shadow-hard-sm" : s === "closed" ? "bg-slot text-muted" : "bg-white hover:bg-aqua",
                )}
              >
                <span className="text-[13px]">{weekdayShort[weekdayIndex(sampleMonth.year, sampleMonth.month, d)]}</span>
                <span className={cn("font-display text-[26px] leading-none", s === "closed" && "line-through")}>{d}</span>
                <span className="text-[12px]">{s === "closed" ? "Closed" : s === "busy" ? "Busy" : " "}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-card border-2 border-navy bg-white p-4 md:p-5">
        <p className="mb-3 font-display text-[24px] tracking-wide uppercase">{sampleMonth.label}</p>
        <div className="grid grid-cols-7 gap-1 text-center text-[13px] font-extrabold text-muted" aria-hidden>
          {weekdayShort.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1" role="group" aria-label={`Dates in ${sampleMonth.label}`}>
          {Array.from({ length: first }, (_, i) => (
            <span key={`b${i}`} />
          ))}
          {Array.from({ length: total }, (_, i) => i + 1).map((d) => {
            const s = dayStatus(d);
            const selected = day === d;
            const past = d < 7;
            return (
              <button
                key={d}
                type="button"
                disabled={past}
                aria-pressed={selected}
                aria-label={`${dayLabel(d)}${s === "closed" ? ", park closed" : s === "busy" ? ", busy day" : ""}`}
                onClick={() => setDay(d)}
                className={cn(
                  "relative flex aspect-square min-h-12 flex-col items-center justify-center rounded-xl border-2 text-[16px] font-extrabold transition",
                  past && "border-transparent text-muted/50",
                  s === "busy" && !past && "pb-3.5",
                  !past && !selected && s === "closed" && "border-navy/30 bg-slot text-muted line-through",
                  !past && !selected && s !== "closed" && "border-navy/20 bg-ground hover:border-navy hover:bg-aqua",
                  selected && "border-navy bg-navy text-white shadow-hard-sm",
                )}
              >
                {d}
                {s === "busy" && !past ? (
                  <span className={cn("absolute bottom-0.5 rounded-full px-1 text-[12px] leading-tight", selected ? "bg-sun text-navy" : "bg-sun")}>
                    Busy
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {status === "closed" && day ? (
        <div role="alert" className="flex flex-col gap-4 rounded-card border-2 border-navy bg-slot p-5 md:flex-row md:items-center">
          <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-navy bg-white">
            <CloseGlyph />
          </span>
          <div>
            <p className="font-display text-[28px] leading-none tracking-wide uppercase">Park closed on {dayLabel(day)}</p>
            <p className="mt-1 text-[16px]">The park is closed for the day. Please pick another date. Online tickets can be rescheduled free.</p>
          </div>
        </div>
      ) : null}
      {status === "busy" && day ? (
        <p className="rounded-tile border-2 border-navy bg-sun p-3 text-[16px] font-bold">
          {dayLabel(day)} is usually busy. Arrive early for the shortest queues. <SampleTag />
        </p>
      ) : null}
    </div>
  );

  const stepTickets = (
    <div className="space-y-6">
      <h2 className="font-display text-[30px] leading-none tracking-wide uppercase">How many are coming?</h2>
      <ul className="divide-y-2 divide-navy/10 rounded-card border-2 border-navy bg-white">
        {tickets.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5">
            <div>
              <p className="text-[18px] font-extrabold">{t.label}</p>
              <p className="text-[15px] text-muted">
                {rs(t.price)} each{t.id === "senior" || t.id === "disabled" ? " · carry a valid photo ID" : ""}
              </p>
            </div>
            <Counter label={t.label} value={counts[t.id]} onChange={(n) => setCounts((c) => ({ ...c, [t.id]: n }))} />
          </li>
        ))}
      </ul>
      {count === 0 ? (
        <p role="alert" className="border-l-4 border-coral pl-3 text-[16px] font-bold">Add at least one ticket to continue.</p>
      ) : null}

      <div className="rounded-card border-2 border-navy bg-white p-4 md:p-5">
        <form
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            setCouponMsg(coupon.trim() ? "No offers are live right now" : "Type a coupon code first.");
          }}
        >
          <div className="flex-1">
            <label htmlFor="coupon" className="mb-1.5 block font-extrabold">
              Coupon code
            </label>
            <input
              id="coupon"
              value={coupon}
              onChange={(e) => {
                setCoupon(e.target.value);
                setCouponMsg(null);
              }}
              aria-describedby="coupon-msg"
              autoCapitalize="characters"
              className="block min-h-14 w-full rounded-tile border-2 border-navy bg-white px-4 text-[17px] uppercase"
            />
          </div>
          <Button type="submit" variant="outline">
            Apply
          </Button>
        </form>
        <p id="coupon-msg" aria-live="polite" className="mt-2 min-h-6 text-[15px] font-bold">
          {couponMsg ?? <span className="font-normal text-muted">No offers are live right now.</span>}
        </p>
      </div>
    </div>
  );

  const groups = Array.from(new Set(extrasList.map((e) => e.group)));
  const stepExtras = (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-[30px] leading-none tracking-wide uppercase">Add extras</h2>
        <p className="mt-1 text-[16px] text-muted">All optional. {outsideFoodNote} Shop items are collected at the park; there is no home delivery.</p>
      </div>
      {groups.map((g) => (
        <fieldset key={g} className="rounded-card border-2 border-navy bg-white p-4 md:p-5">
          <legend className="px-2 font-display text-[22px] tracking-wide uppercase">{g}</legend>
          <ul className="divide-y-2 divide-navy/10">
            {extrasList
              .filter((e) => e.group === g)
              .map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <Icon name={e.icon} size={36} />
                    <div>
                      <p className="text-[17px] font-extrabold">{e.label}</p>
                      <p className="text-[14px]">
                        <span className="rounded bg-sun/45 px-1 font-bold">{e.price}</span>
                      </p>
                    </div>
                  </div>
                  <Toggle checked={!!extras[e.id]} onChange={(v) => setExtras((x) => ({ ...x, [e.id]: v }))} label={`Add ${e.label}`} />
                </li>
              ))}
          </ul>
        </fieldset>
      ))}
    </div>
  );

  const stepPay = (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        pay(e.currentTarget);
      }}
      className="space-y-6"
    >
      <h2 className="font-display text-[30px] leading-none tracking-wide uppercase">Your details</h2>
      <div className="grid gap-5 rounded-card border-2 border-navy bg-white p-4 md:p-5">
        <Field label="Name on the ticket" name="name" autoComplete="name" required error={errors.name} />
        <Field
          label="Mobile number"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          hint="Your QR ticket is sent here on WhatsApp."
          error={errors.phone}
        />
        <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" required error={errors.email} />
      </div>

      <fieldset>
        <legend className="mb-3 font-display text-[30px] leading-none tracking-wide uppercase">Pay with</legend>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
          {payMethods.map((m) => {
            const selected = method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setMethod(m.id)}
                className={cn(
                  "flex min-h-28 flex-col items-start justify-between gap-2 rounded-card border-2 border-navy p-4 text-left transition",
                  selected ? "bg-aqua shadow-hard" : "bg-white hover:bg-ground",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className={cn("font-display text-[26px] leading-none tracking-wide", m.label.startsWith("[") && "font-body text-[15px] font-extrabold")}>
                    {m.label.startsWith("[") ? <span className="rounded bg-sun/60 px-1">{m.label}</span> : m.label}
                  </span>
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-2 border-navy", selected ? "bg-navy text-white" : "bg-white")}>
                    {selected ? <CheckGlyph className="size-4" /> : null}
                  </span>
                </span>
                <span className="text-[14px] font-bold">{m.line}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <ul className="space-y-2 rounded-card border-2 border-navy bg-lime p-4 text-[16px] font-bold">
        <li className="flex gap-2"><CheckGlyph className="mt-0.5" /> Your tickets arrive as a QR ticket and on WhatsApp.</li>
        <li className="flex gap-2"><CheckGlyph className="mt-0.5" /> {rainPolicy.lines[2]} Weekends stay open in the rain.</li>
      </ul>
      <RefundBlock />
      <p className="text-[14px] text-muted">
        Taxes: <span className="rounded bg-sun/45 px-1 font-bold text-navy">[YOUR TAX RULE]</span>. This preview takes no payment.{" "}
        <Link href="/book/failed/" className="font-bold underline underline-offset-4">See the payment-failed screen</Link>
      </p>
      <button type="submit" className="sr-only">Pay</button>
    </form>
  );

  const bodies = [stepDate, stepTickets, stepExtras, stepPay];

  // ---------- summary ----------
  const summary = (
    <div className="rounded-card border-2 border-navy bg-white p-5 shadow-hard">
      <p className="font-display text-[26px] leading-none tracking-wide uppercase">Your order</p>
      <dl className="mt-4 space-y-3 text-[16px]">
        <div className="flex justify-between gap-3">
          <dt className="font-bold text-muted">Date</dt>
          <dd className="text-right font-extrabold">{day ? dayLabel(day) + " 2026" : "Not chosen yet"}</dd>
        </div>
        {tickets
          .filter((t) => counts[t.id] > 0)
          .map((t) => (
            <div key={t.id} className="flex justify-between gap-3">
              <dt>
                {counts[t.id]} × {t.label}
              </dt>
              <dd className="font-extrabold">{rs(counts[t.id] * t.price)}</dd>
            </div>
          ))}
        {chosenExtras.map((e) => (
          <div key={e.id} className="flex justify-between gap-3">
            <dt>{e.label}</dt>
            <dd className="text-right text-[14px] font-bold">{e.price}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-3 border-t-2 border-navy/15 pt-3 text-[14px]">
          <dt className="text-muted">Taxes</dt>
          <dd className="font-bold">[YOUR TAX RULE]</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-navy pt-4">
        <p className="font-extrabold">Total</p>
        <p aria-live="polite" className="font-display text-[40px] leading-none">
          {rs(ticketTotal)}
        </p>
      </div>
      {chosenExtras.length ? <p className="mt-1 text-right text-[13px] text-muted">plus extras at [YOUR PRICES]</p> : null}
      <p className="mt-4 text-[14px] text-muted">QR ticket on WhatsApp. Free reschedule if it rains.</p>
    </div>
  );

  return (
    <div ref={top} className="scroll-mt-28">
      <Stepper steps={steps} current={step} onSelect={(i) => go(i)} className="mb-8" />
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div>
          {step > 0 ? (
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="mb-5 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-white px-4 font-extrabold hover:bg-aqua"
            >
              <ArrowLeft /> Back to {steps[step - 1].toLowerCase()}
            </button>
          ) : (
            <Link href="/tickets/" className="mb-5 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-white px-4 font-extrabold hover:bg-aqua">
              <ArrowLeft /> Back to tickets and timings
            </Link>
          )}
          {bodies[step]}
          <div className="mt-8 hidden lg:block">
            <Button size="lg" arrow={step < 3} onClick={primary} disabled={!canContinue} loading={paying}>
              {primaryLabel}
            </Button>
          </div>
        </div>
        <aside className="hidden lg:sticky lg:top-28 lg:block" aria-label="Order summary">
          {summary}
        </aside>
      </div>

      {/* Phone and tablet: summary at the end, total and main button in a bottom bar */}
      <div className="mt-8 lg:hidden">{summary}</div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-navy bg-white px-4 py-3 lg:hidden">
        <div className="mx-auto flex max-w-content items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-extrabold text-muted">
              Total · {count} ticket{count === 1 ? "" : "s"}
            </p>
            <p aria-live="polite" className="font-display text-[30px] leading-none">
              {rs(ticketTotal)}
            </p>
          </div>
          <Button size="md" arrow={step < 3} onClick={primary} disabled={!canContinue} loading={paying}>
            {primaryLabel}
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
            <div key={i} className="h-28 animate-pulse rounded-card border-2 border-slot bg-white" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-card bg-slot" />
      </div>
    </div>
  );
}
