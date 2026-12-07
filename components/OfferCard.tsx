import type { Offer } from "@/content/offers";
import { offerLine } from "@/content/offers";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Badge } from "./Chip";
import { Icon } from "./Slot";

const tones = ["bg-coral", "bg-teal", "bg-sun", "bg-navy"] as const;

/** Ticket-shaped offer card: audience, the offer name and an Enquire call button. */
export function OfferCard({ offer, index = 0, className }: { offer: Offer; index?: number; className?: string }) {
  const tone = tones[index % tones.length];
  // White text only on navy: on coral it falls below 4.5:1, so coral headers use navy text.
  const onDark = tone === "bg-navy";
  return (
    <article className={cn("relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(11_31_77/0.14)]", className)}>
      <div className={cn("relative flex min-h-[112px] items-end justify-between gap-3 px-5 pt-5 pb-4", tone, onDark ? "text-white" : "text-navy")}>
        <h3 className="font-splash text-[30px] leading-[0.95] uppercase">{offer.title}</h3>
        {offer.hot ? <Badge tone="sun" size="sm">New</Badge> : null}
        <span aria-hidden className="absolute top-3 right-4 opacity-40">
          <Icon name="gift-tag" size={30} />
        </span>
      </div>
      {/* ticket notches and tear line */}
      <div className="relative h-0">
        <span aria-hidden className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-ground" />
        <span aria-hidden className="absolute -top-2.5 -right-2.5 size-5 rounded-full bg-ground" />
      </div>
      <div className="mx-5 border-t-2 border-dashed border-navy/20" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-[14px] font-extrabold tracking-wide text-slate uppercase">For: {offer.audience}</p>
        <p className="text-[17px] leading-snug font-bold">{offerLine}.</p>
        <div className="mt-auto pt-3">
          <Button href="tel:+919739777566" variant="outline" size="sm" arrow aria-label={`Enquire about the ${offer.title}: call +91 97397 77566`}>
            Enquire
          </Button>
        </div>
      </div>
    </article>
  );
}
