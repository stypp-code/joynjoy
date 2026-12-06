import { busRoutes } from "@/content/destinations";
import { dining } from "@/content/dining";
import { shopGroups, pickupNote } from "@/content/shop";
import { cn } from "@/lib/cn";
import { Icon, Slot } from "./Slot";
import { Badge } from "./Chip";
import { Button } from "./Button";

export function DiningCard({ d, className }: { d: (typeof dining)[number]; className?: string }) {
  return (
    <article className={cn("flex h-full flex-col overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard transition hover:-translate-y-1", className)}>
      <div className="border-b-2 border-navy">
        <Slot id={d.art} alt={`Illustration: ${d.name}`} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-[24px] leading-tight tracking-wide uppercase">{d.name}</h3>
        <p className="text-[16px] text-muted">{d.line}</p>
        <p className="mt-auto pt-2 text-[15px] font-extrabold">
          Prices: <span className="rounded bg-sun/45 px-1">[YOUR MEAL PRICES]</span>
        </p>
      </div>
    </article>
  );
}

export function ShopCard({ g, className }: { g: (typeof shopGroups)[number]; className?: string }) {
  return (
    <article className={cn("flex h-full flex-col overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard transition hover:-translate-y-1", className)}>
      <div className="border-b-2 border-navy">
        <Slot id={g.art} alt={`Illustration: ${g.name}`} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-[26px] leading-none tracking-wide uppercase">{g.name}</h3>
        <ul className="flex flex-wrap gap-2">
          {g.items.map((i) => (
            <li key={i}>
              <Badge tone="ground" size="sm" className="py-1 text-[14px]">
                {i}
              </Badge>
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-2 text-[15px] font-extrabold">
          Prices: <span className="rounded bg-sun/45 px-1">[YOUR PRICES]</span>
        </p>
      </div>
    </article>
  );
}

export function PickupNote({ className, href = "/food-and-shop/#shop" }: { className?: string; href?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-card border-2 border-navy bg-lime p-4 sm:flex-row sm:items-center sm:justify-between", className)}>
      <p className="flex items-center gap-3 font-extrabold">
        <Icon name="bag" size={32} />
        {pickupNote}
      </p>
      <Button href={href} variant="outline" size="sm" arrow>
        Order online
      </Button>
    </div>
  );
}

export function DestinationCard({
  d,
  className,
  small,
}: {
  d: { name: string; note: string; photo: string; distance: string };
  className?: string;
  small?: boolean;
}) {
  return (
    <article className={cn("flex h-full flex-col overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard", className)}>
      <div className="border-b-2 border-navy">
        <Slot id={d.photo} alt={`Photo of ${d.name}`} />
      </div>
      <div className={cn("flex flex-1 flex-col gap-1", small ? "p-3" : "p-5")}>
        <h3 className={cn("leading-tight font-extrabold", small ? "text-[16px]" : "text-[20px]")}>{d.name}</h3>
        <p className={cn("text-muted", small ? "text-[14px]" : "text-[16px]")}>
          {d.note.startsWith("[") ? <span className="rounded bg-sun/45 px-1 font-bold text-navy">{d.note}</span> : d.note}
        </p>
        <p className="mt-auto pt-1 text-[14px] font-extrabold">
          <span className="rounded bg-sun/45 px-1">{d.distance}</span> from the park
        </p>
      </div>
    </article>
  );
}

/** Bus, train and car, each as a card with a route icon. */
export function RouteCards({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4", className)}>
      <article className="rounded-card border-2 border-navy bg-white p-5 shadow-hard">
        <h3 className="flex items-center gap-3 font-display text-[26px] tracking-wide uppercase">
          <Icon name="bus" size={36} /> By bus
        </h3>
        <p className="mt-1 text-[15px] text-muted">Buses run to Honnavar. The park is 2.5 km from town.</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[16px] sm:grid-cols-3">
          {busRoutes.map((r) => (
            <li key={r.from} className="flex justify-between gap-2 border-b border-navy/15 py-1.5">
              <span className="font-bold">{r.from}</span>
              <span className="font-extrabold">{r.km} km</span>
            </li>
          ))}
        </ul>
      </article>
      <div className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-card border-2 border-navy bg-white p-5 shadow-hard">
          <h3 className="flex items-center gap-3 font-display text-[26px] tracking-wide uppercase">
            <Icon name="train" size={36} /> By train
          </h3>
          <p className="mt-2 text-[16px]">
            Get off at Honnavar station, then take <span className="rounded bg-sun/45 px-1 font-bold">[LAST-MILE ROUTE]</span> to the park.
          </p>
        </article>
        <article className="rounded-card border-2 border-navy bg-white p-5 shadow-hard">
          <h3 className="flex items-center gap-3 font-display text-[26px] tracking-wide uppercase">
            <Icon name="car" size={36} /> By car
          </h3>
          <p className="mt-2 text-[16px]">Honnavar is 2.5 km away. Parking at the park is free.</p>
        </article>
      </div>
    </div>
  );
}
