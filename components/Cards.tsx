import Image from "next/image";
import type { Destination } from "@/content/destinations";
import { byCar, byTrain, parking, fromHonnavar } from "@/content/destinations";
import type { dining } from "@/content/dining";
import type { ShopGroup } from "@/content/shop";
import { inr } from "@/content/prices";
import { pickupNote } from "@/content/shop";
import { cn } from "@/lib/cn";
import { Icon, NavyCard } from "./Slot";
import { Badge } from "./Chip";

const card = "rounded-card bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

/** A park photo with a slow zoom on hover. `cover` fills a positioned parent instead of sizing itself. */
function Photo({ src, alt, className, sizes, cover }: { src: string; alt: string; className?: string; sizes?: string; cover?: boolean }) {
  return (
    <div className={cn("overflow-hidden", cover ? "absolute inset-0" : "relative", className)}>
      <Image src={src} alt={alt} fill sizes={sizes ?? "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
  );
}

export function DiningCard({ d, className }: { d: (typeof dining)[number]; className?: string }) {
  return (
    <article className={cn("group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1", card, className)}>
      <Photo src={d.photo} alt={d.name} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="grid size-10 place-items-center rounded-full bg-teal/25 text-navy">
          <Icon name={d.icon} size={22} />
        </span>
        <h3 className="font-splash text-[24px] leading-[1.05] uppercase">{d.name}</h3>
        <p className="text-[16px] leading-relaxed text-slate">{d.line}</p>
      </div>
    </article>
  );
}

/** One shop group as a price list. */
export function ShopPriceCard({ g, className }: { g: ShopGroup; className?: string }) {
  return (
    <section aria-labelledby={`shop-${g.id}`} className={cn("p-5", card, className)}>
      <h3 id={`shop-${g.id}`} className="font-splash text-[22px] leading-none uppercase">
        {g.name}
      </h3>
      <dl className="mt-3 divide-y divide-navy/10 text-[16px]">
        {g.items.map((i) => (
          <div key={i.name} className="flex items-baseline justify-between gap-3 py-2">
            <dt className="font-semibold">
              {i.name}
              {i.note ? <span className="block text-[13px] font-bold text-coral-ink">{i.note}</span> : null}
            </dt>
            <dd className="shrink-0 font-extrabold">{inr(i.price)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ShopCard({ name, line, photo, className }: { name: string; line: string; photo: string; className?: string }) {
  return (
    <article className={cn("group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1", card, className)}>
      <Photo src={photo} alt={`The park shop: ${name.toLowerCase()}`} className="aspect-[16/10]" sizes="(min-width: 768px) 33vw, 100vw" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-splash text-[24px] leading-none uppercase">{name}</h3>
        <p className="text-[16px] text-slate">{line}</p>
      </div>
    </article>
  );
}

export function PickupNote({ className }: { className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 rounded-card bg-teal/20 p-4 text-[16px] font-extrabold", className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-navy">
        <Icon name="bag" size={22} />
      </span>
      {pickupNote}
    </p>
  );
}

const destIcon: Record<string, string> = {
  "haigunda-islands": "island",
  "mirjan-fort": "fort",
  "chaturmukha-basadi": "temple",
  "yana-caves": "cave",
  "basavarayana-durga": "fort",
};

/** A nearby place: the park's photo, or a navy card with an icon and the name when there is none. */
export function DestinationCard({ d, className }: { d: Destination; className?: string }) {
  return (
    <article className={cn("group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1", card, className)}>
      <div className="relative aspect-[16/10]">
        {d.photo ? (
          <Photo src={d.photo} alt={d.name} cover sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" />
        ) : (
          <NavyCard icon={destIcon[d.id] ?? "map-pin"} label={d.name} className="absolute inset-0" />
        )}
        <Badge tone="sun" size="sm" className="absolute top-3 left-3">
          {d.km} km
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-[18px] leading-tight font-extrabold">{d.name}</h3>
        {d.note ? <p className="text-[15px] text-slate">{d.note}</p> : null}
      </div>
    </article>
  );
}

function RouteList({ rows }: { rows: { from: string; km: number; time: string }[] }) {
  return (
    <ul className="mt-3 divide-y divide-navy/10 text-[16px]">
      {rows.map((r) => (
        <li key={r.from} className="flex justify-between gap-3 py-2">
          <span className="font-bold">{r.from}</span>
          <span className="font-extrabold">
            {r.km} km <span className="font-semibold text-slate">· {r.time}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Train and car, each as a card with the distances to the park. */
export function RouteCards({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2", className)}>
      <article className={cn("p-5", card)}>
        <h3 className="flex items-center gap-3 font-splash text-[26px] uppercase">
          <span className="grid size-11 place-items-center rounded-full bg-teal/25"><Icon name="train" size={24} /></span> By train
        </h3>
        <p className="mt-2 text-[16px] leading-relaxed">{byTrain.line}</p>
        <RouteList rows={byTrain.routes} />
      </article>
      <article className={cn("p-5", card)}>
        <h3 className="flex items-center gap-3 font-splash text-[26px] uppercase">
          <span className="grid size-11 place-items-center rounded-full bg-sun/40"><Icon name="car" size={24} /></span> By car
        </h3>
        <p className="mt-2 text-[16px] leading-relaxed">
          The park is {fromHonnavar}. {parking}
        </p>
        <RouteList rows={byCar} />
      </article>
    </div>
  );
}
