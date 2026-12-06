import type { Offer } from "@/content/offers";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Badge } from "./Chip";
import { Slot } from "./Slot";

/** Ticket-shaped offer card: big percentage, audience, dates, term and a claim button. */
export function OfferCard({ offer, className, onBand }: { offer: Offer; className?: string; onBand?: "sun" | "ground" }) {
  const notch = onBand === "sun" ? "bg-sun" : "bg-ground";
  return (
    <article className={cn("relative flex h-full flex-col rounded-card border-2 border-navy bg-white shadow-hard", className)}>
      {/* ticket notches */}
      <span aria-hidden className={cn("absolute top-[118px] -left-[11px] size-5 rounded-full border-2 border-navy", notch, "[clip-path:inset(0_0_0_50%)]")} />
      <span aria-hidden className={cn("absolute top-[118px] -right-[11px] size-5 rounded-full border-2 border-navy", notch, "[clip-path:inset(0_50%_0_0)]")} />

      <div className="flex h-[128px] items-center justify-between gap-3 rounded-t-[20px] bg-coral px-5">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[56px] leading-none tracking-wide">{offer.percent}</span>
          <span className="font-display text-[28px] leading-none">OFF</span>
        </div>
        {offer.hot ? <Badge tone="lime" size="sm">New</Badge> : null}
      </div>
      <div className="mx-5 border-t-2 border-dashed border-navy/40" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-[26px] leading-none tracking-wide uppercase">{offer.title}</h3>
        <p className="text-[15px] font-extrabold text-muted">For: {offer.audience}</p>
        <p className="text-[15px]">
          Valid: <span className="rounded bg-sun/45 px-1 font-extrabold">{offer.dates}</span>
        </p>
        <p className="text-[15px]">
          <span className="rounded bg-sun/45 px-1 font-extrabold">{offer.term}</span>
        </p>
        <div className="mt-auto pt-3">
          <Button href={`/book/?offer=${offer.id}`} variant="outline" size="sm" arrow>
            Claim this offer
          </Button>
        </div>
      </div>
    </article>
  );
}

/** Calm empty state when no offer is live. */
export function OffersEmpty({ className }: { className?: string }) {
  return (
    <div className={cn("grid items-center gap-6 rounded-card border-2 border-navy bg-white p-6 shadow-hard md:grid-cols-[280px_1fr] md:p-8", className)}>
      <div className="mx-auto w-full max-w-[280px]">
        <Slot id="ART-empty-offers" alt="A closed gift box with a small clock" />
      </div>
      <div>
        <h3 className="font-display text-[32px] leading-none tracking-wide uppercase">No offers are live right now</h3>
        <p className="mt-3 max-w-xl text-[17px] text-muted">
          Day tickets are Adult Rs 789 and Child, senior citizen and disabled Rs 636. New offers show up here first, and in the
          newsletter.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href="/book/" arrow>
            Book at the day price
          </Button>
          <Button href="/packages/" variant="outline">
            See packages
          </Button>
        </div>
      </div>
    </div>
  );
}
