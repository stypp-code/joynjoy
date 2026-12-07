import Link from "next/link";
import { mapEmbed, directionsHref, address } from "@/content/destinations";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Icon } from "./Slot";

/** Google map of the park's location (loads only when scrolled near). */
export function MapEmbed({ className, title = "Map: Joy n Joyy Water Park, near Honnavar" }: { className?: string; title?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card bg-navy/5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]", className)}>
      <iframe
        src={mapEmbed}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] w-full border-0 md:aspect-[16/7]"
        allowFullScreen
      />
    </div>
  );
}

const inside = [
  { icon: "water-slide", label: "Rides and pools", href: "/rides/" },
  { icon: "veg-plate", label: "Restaurants and snacks", href: "/food-and-shop/#dining" },
  { icon: "bag", label: "Park shop", href: "/food-and-shop/#shop" },
  { icon: "locker", label: "Lockers for rent", href: "/tickets/" },
  { icon: "lifebuoy", label: "Free life jackets", href: "/tickets/" },
  { icon: "parking", label: "Parking for cars and bikes", href: "/plan-your-visit/#getting-here" },
];

/** Where the park is, and what is inside. */
export function ParkMap({ showButton, className }: { showButton?: boolean; className?: string }) {
  return (
    <div className={className}>
      <MapEmbed />
      <p className="mt-4 flex items-start gap-2 text-[16px] font-semibold">
        <Icon name="map-pin" size={22} className="mt-0.5 text-coral" /> {address}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {inside.map((x) => (
          <li key={x.label}>
            <Link
              href={x.href}
              className="flex min-h-[64px] items-center gap-3 rounded-card bg-white p-3 text-[15px] font-extrabold shadow-[0_12px_32px_rgb(11_31_77/0.08)] transition-transform hover:-translate-y-0.5 md:text-[16px]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-teal/25 text-navy">
                <Icon name={x.icon} size={22} />
              </span>
              {x.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button href={directionsHref} arrow>
          Get directions
        </Button>
        {showButton ? (
          <Button href="/park-map/" variant="outline" arrow>
            Park map
          </Button>
        ) : null}
      </div>
    </div>
  );
}
