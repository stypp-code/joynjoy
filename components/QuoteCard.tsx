import { Slot } from "./Slot";
import { Badge } from "./Chip";
import { cn } from "@/lib/cn";

export function QuoteCard({
  title,
  quote,
  name,
  place,
  photo,
  className,
}: {
  title: string;
  quote: string;
  name: string;
  place: string;
  photo: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex h-full flex-col rounded-card border-2 border-navy bg-white p-5 shadow-hard", className)}>
      <Badge tone="ground" size="sm" className="self-start">
        Pre-opening quote
      </Badge>
      <p className="mt-3 font-display text-[24px] leading-tight tracking-wide uppercase">{title}</p>
      <blockquote className="mt-2 flex-1 text-[16px]">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t-2 border-navy/15 pt-4">
        <div className="w-12 shrink-0 overflow-hidden rounded-full">
          <Slot id={photo} alt={`Photo of ${name}`} className="rounded-full" />
        </div>
        <div>
          <p className="font-extrabold">{name}</p>
          <p className="text-[14px] text-muted">{place}</p>
        </div>
      </figcaption>
    </figure>
  );
}

/** Rating summary slot. No rating is shown until real reviews exist. */
export function RatingSlot({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-card border-2 border-dashed border-navy bg-white p-5", className)}>
      <p className="text-[13px] font-extrabold tracking-[0.14em] text-muted uppercase">Rating summary</p>
      <p className="mt-2 font-display text-[44px] leading-none">[RATING]</p>
      <p className="mt-1 text-[15px] font-bold">
        from <span className="rounded bg-sun/45 px-1">[N]</span> reviews
      </p>
      <p className="mt-3 text-[14px] text-muted">
        Shows real visitor ratings once the park connects its review source. Nothing is invented here.
      </p>
    </div>
  );
}
