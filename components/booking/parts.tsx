"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { seasons } from "@/content/seasons";
import { Button } from "../Button";
import { ArrowLeft } from "../glyphs";
import { Icon } from "../Slot";
import { Stepper } from "../Stepper";

// Shared by the WhatsApp booking (BookingFlow) and the online one (OnlineBooking).

export const bookingSteps = ["Date", "Tickets", "Extras", "Your details"];
const last = bookingSteps.length - 1;
export const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Season and hours for a yyyy-mm-dd date (weekends are Saturday and Sunday). */
export function hoursFor(value: string) {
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

function listenForVisitDate(refresh: () => void) {
  window.addEventListener("focus", refresh);
  return () => window.removeEventListener("focus", refresh);
}
export const useToday = () => useSyncExternalStore(listenForVisitDate, () => iso(new Date()), () => "");

/** Why this date cannot be booked, from the date alone. */
export const dateProblem = (date: string, today: string) =>
  date && !hoursFor(date) ? "Enter a valid visit date." : date && today && date < today ? "Pick today or a later date." : undefined;

/** On a slow phone a visitor can pick a date before this code runs. Keep it, or the field goes back to empty. */
export function useEarlyDate(top: RefObject<HTMLElement | null>, setDate: (date: string) => void) {
  useEffect(() => {
    const early = top.current?.querySelector<HTMLInputElement>("input[type=date]")?.value;
    if (early) setDate(early);
  }, [top, setDate]);
}

function listenForQuery(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  return () => window.removeEventListener("popstate", refresh);
}
const clampInt = (v: string | null, d: number) => {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= 0 && n <= 30 ? n : d;
};
/** Ticket numbers picked on another page. Read from the address bar, not useSearchParams, so the form itself is in the prerendered page. */
export function useStartingCounts() {
  const query = new URLSearchParams(useSyncExternalStore(listenForQuery, () => window.location.search, () => ""));
  return { adult: clampInt(query.get("adults"), 2), child: clampInt(query.get("children"), 0), senior: 0, disabled: 0 };
}

/** The current step. Going to a step also moves the focus and the page to it. */
export function useSteps() {
  const top = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => {
      const heading = top.current?.querySelector<HTMLElement>("[data-booking-step]:not([hidden]) h2");
      heading?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  };
  return { top, step, go };
}

export function StepHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 tabIndex={-1} className="font-splash text-[30px] leading-none uppercase">{title}</h2>
      <p className="mt-1 text-[16px] text-slate">{children}</p>
    </div>
  );
}

export function DateStep({ date, setDate, today, problem }: { date: string; setDate: (date: string) => void; today: string; problem?: string }) {
  const info = date ? hoursFor(date) : null;
  const tomorrow = today ? new Date(today + "T12:00:00") : null;
  tomorrow?.setDate(tomorrow.getDate() + 1);
  return (
    <div className="space-y-6">
      <StepHeading title="Pick your day">The park is open all year. Hours change with the season.</StepHeading>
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
          aria-invalid={problem ? true : undefined}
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
          {problem ? (
            <p className="border-l-4 border-coral pl-2 text-[15px] font-bold text-coral-ink">{problem}</p>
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
}

const backClass = "mb-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-navy/15 bg-white px-4 font-extrabold hover:border-teal hover:bg-teal/15";

/** Steps on the left, summary on the right. On phones the summary comes last and the main button stays at the bottom. */
export function BookingFrame({ top, step, go, body, details, summary, bar, action }: {
  top: RefObject<HTMLDivElement | null>;
  step: number;
  go: (n: number) => void;
  body: ReactNode;
  /** The last step. It stays in the page while hidden, so that what was typed is kept. */
  details: ReactNode;
  summary: ReactNode;
  /** Beside the main button on phones. */
  bar: ReactNode;
  action: { last: string; onClick: () => void; disabled: boolean; loading: boolean };
}) {
  const label = step < last ? "Continue" : action.last;
  return (
    <div ref={top} className="booking-steps scroll-mt-28">
      <Stepper steps={bookingSteps} current={step} onSelect={go} className="booking-progress mb-6" />
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="min-w-0">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className={backClass}>
              <ArrowLeft /> Back to {bookingSteps[step - 1].toLowerCase()}
            </button>
          ) : (
            <Link href="/tickets/" className={backClass}>
              <ArrowLeft /> Back to tickets and timings
            </Link>
          )}
          {step < last && <div data-booking-step>{body}</div>}
          <div data-booking-step hidden={step !== last}>{details}</div>
          <div className="mt-8 hidden lg:block">
            <Button size="lg" arrow onClick={action.onClick} disabled={action.disabled} loading={action.loading}>
              {label}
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
          <div className="shrink-0">{bar}</div>
          <Button size="md" arrow={step < last} onClick={action.onClick} disabled={action.disabled} loading={action.loading} className="min-w-0 px-5">
            {label}
          </Button>
        </div>
      </div>
    </div>
  );
}
