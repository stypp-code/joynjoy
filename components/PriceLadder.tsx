import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { tickets, inr, ticketIncludes, extras, samePriceNote } from "@/content/prices";
import { seasons, rainPolicy, ticketPolicy } from "@/content/seasons";
import { cn } from "@/lib/cn";
import { CheckGlyph } from "./glyphs";
import { Icon } from "./Slot";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePriceCards = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("./LivePrices").then((m) => m.LivePriceCards)) : null;

export const priceCards = "ticket-prices grid min-[420px]:grid-cols-2 gap-3 md:grid-cols-4 md:gap-5";

/** A price stays on one line: four cards side by side on a tablet leave less room, so it gets smaller there. */
export const priceText = "mt-1 font-splash text-[38px] leading-none whitespace-nowrap md:text-[clamp(32px,33cqi,56px)]";

/** Keeps "5:30" and "PM" together when the hours need two lines. */
const hours = (text: string) => text.replace(/ (?=[AP]M)/g, "\u00a0");

/** One ticket. The price goes inside. */
export function PriceCard({ ticket: t, first, children }: { ticket: (typeof tickets)[number]; first: boolean; children: ReactNode }) {
  return (
    <li
      className={cn(
        "@container relative flex flex-col overflow-hidden rounded-card p-4 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-6",
        first ? "bg-[#d7eeef] text-navy" : "bg-white text-navy",
      )}
    >
      <p className="text-[15px] font-extrabold md:text-[17px]">{t.label}</p>
      {children}
      <p className="mt-1 text-[14px] font-bold text-navy/70 md:text-[14px]">per person, per day</p>
      <p className="mt-3 text-[14px] leading-snug md:text-[15px]">{t.note}</p>
      <span aria-hidden className={cn("absolute -right-6 -bottom-6 size-20 rounded-full border-[6px] opacity-30", first ? "border-white" : "border-teal")} />
    </li>
  );
}

/** Four day tickets: a 2 × 2 grid on phones, one row of four from tablet up. */
export function PriceLadder({ className }: { className?: string }) {
  if (LivePriceCards) return <div className={className}><LivePriceCards /></div>;
  return (
    <div className={className}>
      <ol className={priceCards} aria-label="Day ticket prices">
        {tickets.map((t, i) => (
          <PriceCard key={t.id} ticket={t} first={i === 0}>
            <p className={priceText}>{inr(t.price)}</p>
          </PriceCard>
        ))}
      </ol>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal/20 px-4 py-2 text-[15px] font-bold text-navy">
        <CheckGlyph className="text-navy" /> {samePriceNote}
      </p>
    </div>
  );
}

/** What a ticket includes, and the two paid extras. */
export function TicketExtras({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-4 md:grid-cols-3", className)}>
      <li className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
        <span className="grid size-12 place-items-center rounded-full bg-teal/25 text-navy">
          <Icon name="lifebuoy" size={26} />
        </span>
        <p className="mt-3 text-[18px] font-extrabold">Every ticket includes</p>
        <ul className="mt-2 space-y-1.5 text-[16px]">
          {ticketIncludes.map((l) => (
            <li key={l} className="flex gap-2">
              <CheckGlyph className="mt-0.5 text-teal" />
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </li>
      {extras.map((x, i) => (
        <li key={x.title} className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
          <span className="grid size-12 place-items-center rounded-full bg-coral/20 text-navy">
            <Icon name={i === 0 ? "locker" : "wrist-band"} size={26} />
          </span>
          <p className="mt-3 text-[18px] font-extrabold">{x.title}</p>
          <p className="mt-2 text-[16px] leading-relaxed">{x.line}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Park hours by season. A table from tablet up; three stacked cards on phones.
 */
export function SeasonTable({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <ul className="grid gap-3 md:hidden" aria-label="Park hours by season">
        {seasons.map((s) => (
          <li key={s.id} className={cn("rounded-card p-4", dark ? "bg-white/10 text-white" : "bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]")}>
            <p className="font-splash text-[24px] leading-none uppercase">{s.name}</p>
            <p className={cn("text-[14px] font-bold", dark ? "text-white/80" : "text-slate")}>{s.months}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-[15px]">
              <div className={cn("rounded-tile px-2 py-2 min-[390px]:px-3", dark ? "bg-white/10" : "bg-ground")}>
                <dt className="text-[14px] font-extrabold uppercase opacity-75 min-[390px]:tracking-wide">Weekdays</dt>
                <dd className="font-bold">{hours(s.weekday)}</dd>
              </div>
              <div className={cn("rounded-tile px-2 py-2 min-[390px]:px-3", dark ? "bg-white/10" : "bg-sun/30")}>
                <dt className="text-[14px] font-extrabold uppercase opacity-75 min-[390px]:tracking-wide">Weekends & holidays</dt>
                <dd className="font-bold">{hours(s.weekend)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className={cn("hidden overflow-hidden rounded-card md:block", dark ? "bg-white/10" : "bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]")}>
        <table className="w-full text-left text-[17px]">
          <caption className="sr-only">Park hours by season</caption>
          <thead>
            <tr className={dark ? "bg-white/10" : "bg-navy text-white"}>
              <th scope="col" className="px-5 py-3.5 font-extrabold">Season</th>
              <th scope="col" className="px-5 py-3.5 font-extrabold">Weekdays</th>
              <th scope="col" className="px-5 py-3.5 font-extrabold">Weekends & holidays</th>
            </tr>
          </thead>
          <tbody>
            {seasons.map((s) => (
              <tr key={s.id} className={cn("border-b last:border-0", dark ? "border-white/20" : "border-navy/10")}>
                <th scope="row" className="px-5 py-4 align-top">
                  <span className="block font-extrabold">{s.name}</span>
                  <span className={cn("text-[14px] font-bold", dark ? "text-white/80" : "text-slate")}>{s.months}</span>
                </th>
                <td className="px-5 py-4 align-top">{hours(s.weekday)}</td>
                <td className="px-5 py-4 align-top">{hours(s.weekend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RainNote({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-4 rounded-card bg-teal/20 p-5", className)}>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-navy">
        <Icon name="rain-cloud" size={26} />
      </span>
      <div>
        <p className="text-[18px] font-extrabold">If it rains</p>
        <ul className="mt-1 space-y-1 text-[16px] leading-relaxed">
          {rainPolicy.lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Reschedule, cancellation and refund rules: shown wherever a ticket is bought. */
export function RefundBlock({ className, compact, stacked }: { className?: string; compact?: boolean; stacked?: boolean }) {
  const { reschedule, cancellation, refund } = ticketPolicy;
  if (compact) {
    return (
      <div className={cn("rounded-card bg-white p-4 text-[15px] leading-relaxed shadow-[0_12px_32px_rgb(11_31_77/0.08)]", className)}>
        <p className="font-extrabold">Reschedule, cancellation and refunds</p>
        <p className="mt-1">Reschedule once, free, up to 12 AM the day before your visit. Cancel 48 hours or more ahead for a 95% refund, or later for 85%; no cancellation on the visit day. Refunds take 4–7 working days.</p>
      </div>
    );
  }
  return (
    <div className={cn("grid gap-4", !stacked && "md:grid-cols-3", className)}>
      {[
        { ...reschedule, how: reschedule.how as string | undefined },
        { ...cancellation, how: undefined },
        { ...refund, how: undefined },
      ].map((b, i) => (
        <section key={b.title} className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
          <span className={cn("inline-flex rounded-full px-3 py-1 text-[14px] font-extrabold", i === 0 ? "bg-teal text-navy" : i === 1 ? "bg-coral text-navy" : "bg-sun text-navy")}>
            {b.title}
          </span>
          <ul className="mt-3 space-y-2 text-[16px] leading-[1.6]">
            {b.lines.map((l) => (
              <li key={l} className="flex gap-2">
                <CheckGlyph className="mt-1 text-teal" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
          {b.how ? (
            <p className="mt-3 rounded-tile bg-ground p-3 text-[15px] leading-[1.6]">
              <strong>How:</strong> {b.how}
            </p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
