import { tickets, rs, ticketIncludes } from "@/content/prices";
import { seasons, rainPolicy, refundRule } from "@/content/seasons";
import { cn } from "@/lib/cn";
import { CheckGlyph } from "./glyphs";
import { Icon } from "./Slot";

/**
 * Price ladder. "compact" shows the two price steps (home night band);
 * the full version lists all four tickets with what they include.
 */
export function PriceLadder({ compact, dark }: { compact?: boolean; dark?: boolean }) {
  if (compact) {
    return (
      <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
        <div className="rounded-card border-2 border-navy bg-sun p-4 text-navy shadow-hard-white sm:p-6">
          <p className="text-[15px] font-extrabold">Adult</p>
          <p className="font-display text-[48px] leading-none sm:text-[72px]">{rs(789)}</p>
          <p className="mt-1 text-[14px] font-bold">per person, per day</p>
        </div>
        <div className="rounded-card border-2 border-navy bg-aqua p-4 text-navy shadow-hard-white sm:p-6">
          <p className="text-[15px] leading-tight font-extrabold">Child, senior citizen, disabled</p>
          <p className="font-display text-[40px] leading-none sm:text-[60px]">{rs(636)}</p>
          <p className="mt-1 text-[14px] font-bold">per person, per day</p>
        </div>
      </div>
    );
  }
  return (
    <ol className="grid gap-4 md:grid-cols-4" aria-label="Day ticket prices">
      {tickets.map((t, i) => (
        <li
          key={t.id}
          className={cn(
            "flex flex-col rounded-card border-2 border-navy p-5 shadow-hard",
            i === 0 ? "bg-sun md:mt-0" : "bg-white",
            i === 1 && "md:mt-6",
            i === 2 && "md:mt-10",
            i === 3 && "md:mt-14",
            dark && i > 0 && "bg-white",
          )}
        >
          <p className="text-[17px] font-extrabold">{t.label}</p>
          <p className="font-display text-[52px] leading-none">{rs(t.price)}</p>
          <p className="mt-1 text-[14px] font-bold text-navy/80">per person, per day</p>
          <ul className="mt-4 space-y-1.5 text-[15px]">
            {[t.note, ...ticketIncludes.slice(1)].map((line) => (
              <li key={line} className="flex gap-2">
                <CheckGlyph className="mt-0.5" />
                <span>{line.includes("[") ? <span className="rounded bg-sun/45 px-1 font-bold">{line}</span> : line}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/** One season table, used on every page that shows hours. */
export function SeasonTable({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-card border-2", dark ? "border-white" : "border-navy bg-white shadow-hard", className)}>
      <table className="w-full min-w-[480px] text-left text-[16px]">
        <caption className="sr-only">Park hours by season</caption>
        <thead>
          <tr className={cn("border-b-2", dark ? "border-white bg-white/10" : "border-navy bg-ground")}>
            <th scope="col" className="px-4 py-3 font-extrabold">Season</th>
            <th scope="col" className="px-4 py-3 font-extrabold">Weekdays</th>
            <th scope="col" className="px-4 py-3 font-extrabold">Weekends</th>
          </tr>
        </thead>
        <tbody>
          {seasons.map((s) => (
            <tr key={s.id} className={cn("border-b last:border-0", dark ? "border-white/25" : "border-navy/20")}>
              <th scope="row" className="px-4 py-3 align-top">
                <span className="block font-extrabold">{s.name}</span>
                <span className={cn("text-[14px] font-bold", dark ? "text-white/85" : "text-muted")}>{s.months}</span>
              </th>
              <td className="px-4 py-3 align-top">{s.weekday}</td>
              <td className="px-4 py-3 align-top">{s.weekend}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RainNote({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex gap-3 rounded-card border-2 p-4", dark ? "border-aqua" : "border-navy bg-aqua", className)}>
      <Icon name="rain-cloud" size={36} />
      <div>
        <p className="font-extrabold">If it rains</p>
        <ul className="mt-1 space-y-0.5 text-[16px]">
          {rainPolicy.lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The one refund block. Shown wherever a ticket is bought. */
export function RefundBlock({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-card border-2 border-dashed border-navy bg-white p-4", className)}>
      <p className="font-extrabold">Cancellation and refund</p>
      <p className="mt-1 text-[16px]">
        <span className="rounded bg-sun/45 px-1 font-extrabold">{refundRule}</span>
      </p>
      <p className="mt-1 text-[14px] text-muted">Online tickets can be rescheduled free.</p>
    </div>
  );
}
