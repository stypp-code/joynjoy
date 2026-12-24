"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { exactInr, tickets, type TicketType } from "@/content/prices";
import { site } from "@/content/site";
import { getBookingRules, type TicketPrices } from "@/lib/backend";
import { Button } from "./Button";
import { CheckGlyph } from "./glyphs";
import { PriceCard, priceCards } from "./PriceLadder";

// Ticket prices from the park's backend, used in place of content/prices.ts while online booking is on. When the
// server does not answer, the page says so and never falls back to the website's own prices.

type Prices = { weekday: TicketPrices; weekend: TicketPrices };
type Asked = { prices?: Prices; failed?: boolean };
const checking: Asked = {};
let now = checking;
let asking = false;
let askedAt = 0;
const listeners = new Set<() => void>();
const show = (next: Asked) => {
  now = next;
  listeners.forEach((listener) => listener());
};

/** One question for the whole page. The answer is used for five minutes. */
function ask() {
  if (asking || (now.prices && Date.now() - askedAt < 5 * 60_000)) return;
  asking = true;
  askedAt = Date.now();
  if (now.failed) show(checking);
  getBookingRules()
    .then(({ weekday, weekend }) => show({ prices: { weekday, weekend } }), () => show({ failed: true }))
    .finally(() => { asking = false; });
}

function useTicketPrices() {
  useEffect(ask, []);
  return useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, () => now, () => checking);
}

const label = (kind: TicketType) => tickets.find((t) => t.id === kind)!.label;
const same = (prices: Prices, kinds: TicketType[]) => kinds.every((kind) => prices.weekday[kind] === prices.weekend[kind]);

/** "Adult ₹811 · Child ₹655", or without names "₹645 to ₹655". A ticket without a price is not sold. */
function words(day: TicketPrices, kinds: TicketType[], named?: boolean) {
  const sold = kinds.filter((kind) => day[kind] !== undefined);
  if (!sold.length) return "Not on sale online";
  if (named) return sold.map((kind) => `${label(kind)} ${exactInr(day[kind]!)}`).join(" · ");
  const amounts = sold.map((kind) => day[kind]!);
  const [low, high] = [Math.min(...amounts), Math.max(...amounts)];
  return low === high ? exactInr(low) : `${exactInr(low)} to ${exactInr(high)}`;
}

/** The price of some tickets inside a sentence, card or row. Weekdays and weekends get a line each when they differ. */
export function LivePrice({ kinds, named, weekday, after = "" }: { kinds: TicketType[]; named?: boolean; /** Only the Monday to Friday price. */ weekday?: boolean; after?: string }) {
  const { prices, failed } = useTicketPrices();
  if (!prices) return failed ? "Price unavailable right now" : "Checking the price…";
  if (weekday || same(prices, kinds)) return words(prices.weekday, kinds, named) + after;
  return (
    <>
      <span className="block">Weekdays: {words(prices.weekday, kinds, named)}{after}</span>
      <span className="block">Weekends: {words(prices.weekend, kinds, named)}{after}</span>
    </>
  );
}

const Day = ({ name, price }: { name: string; price?: number }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
    <dt className="text-[14px] font-bold text-navy/70">{name}</dt>
    <dd className="font-splash text-[28px] leading-tight lg:text-[34px]">{price === undefined ? "Not sold" : exactInr(price)}</dd>
  </div>
);

/** The four day tickets of the Tickets page. */
export function LivePriceCards() {
  const { prices, failed } = useTicketPrices();
  if (failed) {
    return (
      <div role="status" className="max-w-2xl rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-6">
        <p className="font-splash text-[28px] leading-none uppercase">Ticket prices are unavailable right now</p>
        <p className="mt-3 text-[17px] leading-relaxed">
          Please try again in a few minutes, or call the park on <a href={site.phoneHref} className="font-extrabold whitespace-nowrap underline underline-offset-4">{site.phone}</a>.
        </p>
        <Button className="mt-5" onClick={ask}>Try again</Button>
      </div>
    );
  }
  const kinds = tickets.map((t) => t.id);
  const sold = prices ? tickets.filter(({ id }) => prices.weekday[id] !== undefined || prices.weekend[id] !== undefined) : tickets;
  let note: ReactNode = "Checking today’s prices…";
  if (prices) note = <><CheckGlyph className="text-navy" /> {same(prices, kinds) ? "The same price on weekdays and weekends, tax included." : "Weekend prices are for Saturday and Sunday. Tax included."}</>;
  return (
    <>
      <ol className={priceCards} aria-label="Day ticket prices">
        {sold.map((t, i) => (
          <PriceCard key={t.id} ticket={t} first={i === 0}>
            {!prices ? (
              <p aria-hidden className="mt-1 font-splash text-[38px] leading-none text-navy/30 md:text-[56px]">₹…</p>
            ) : same(prices, [t.id]) ? (
              <p className="mt-1 font-splash text-[38px] leading-none md:text-[56px]">{exactInr(prices.weekday[t.id]!)}</p>
            ) : (
              <dl className="mt-1"><Day name="Weekdays" price={prices.weekday[t.id]} /><Day name="Weekends" price={prices.weekend[t.id]} /></dl>
            )}
          </PriceCard>
        ))}
      </ol>
      <p role="status" className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal/20 px-4 py-2 text-[15px] font-bold text-navy">{note}</p>
    </>
  );
}
