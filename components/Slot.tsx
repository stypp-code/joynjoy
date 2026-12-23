import Image from "next/image";
import { imageFor } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { slotDef } from "@/content/slots";
import { iconPaths } from "./icons";

type SlotProps = {
  id: string;
  /** Alt text for the picture. Also the label on the navy card when there is no photo. */
  alt: string;
  className?: string;
  /** Fill the positioned parent instead of keeping the slot's own aspect ratio. */
  fill?: boolean;
  /** Decorative pictures are hidden from screen readers. */
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Short name shown on the navy card when there is no photo. */
  caption?: string;
  /** Icon for the navy card. */
  icon?: string;
};

/** Icon to show on the navy card for slots the park has no photo for. */
function iconForSlot(id: string) {
  if (id.includes("cars")) return "bumper-car";
  if (id.includes("route-map") || id.includes("park-map")) return "map-pin";
  if (id.includes("qr")) return "qr-code";
  if (id.includes("confirmed")) return "check-badge";
  if (id.includes("failed")) return "help-ring";
  if (id.includes("offers")) return "gift-tag";
  if (id.includes("team") || id.includes("guest")) return "family";
  return "lifebuoy";
}

/**
 * A picture slot. Shows the park's own photo when there is one; otherwise a navy card with an
 * icon and a short name (no stock or generated pictures).
 */
export function Slot({ id, alt, className, fill, decorative, priority, sizes, caption, icon }: SlotProps) {
  const def = slotDef(id);
  const src = imageFor(id);
  const ratio = { aspectRatio: `${def.w} / ${def.h}` };

  if (src) {
    return fill ? (
      <Image src={src} alt={decorative ? "" : alt} fill preload={priority} fetchPriority={priority ? "high" : undefined} decoding={priority ? "sync" : "async"} sizes={sizes ?? "(min-width: 1472px) 440px, (min-width: 768px) 45vw, 92vw"} className={cn("object-cover", className)} />
    ) : (
      <Image
        src={src}
        alt={decorative ? "" : alt}
        width={def.w}
        height={def.h}
        preload={priority}
        sizes={sizes ?? "(min-width: 1024px) 33vw, 90vw"}
        className={cn("h-auto w-full object-cover", className)}
        style={ratio}
      />
    );
  }

  return (
    <NavyCard
      icon={icon ?? iconForSlot(id)}
      label={caption}
      alt={decorative ? undefined : alt}
      className={cn(fill ? "absolute inset-0" : "w-full", className)}
      style={fill ? undefined : ratio}
    />
  );
}

/** Navy panel with a teal-ringed icon and an optional name: stands in where there is no photo. */
export function NavyCard({
  icon,
  label,
  alt,
  className,
  style,
}: {
  icon: string;
  label?: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      className={cn("relative isolate grid place-items-center overflow-hidden bg-navy text-center text-white", className)}
      style={style}
    >
      <svg aria-hidden className="absolute inset-x-0 bottom-[12%] -z-10 h-[40%] w-full opacity-[0.12]" preserveAspectRatio="none" viewBox="0 0 400 80">
        {[10, 34, 58].map((y) => (
          <path key={y} d={`M0 ${y} q 25 -10 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`} fill="none" stroke="#fff" strokeWidth="2" />
        ))}
      </svg>
      <div className="flex flex-col items-center gap-3 px-4 py-5">
        <span className="grid size-[64px] place-items-center rounded-full border-[3px] border-teal bg-white/5 text-sun">
          <Icon name={icon} size={32} />
        </span>
        {label ? <span className="font-splash text-[20px] leading-tight tracking-[0.01em] uppercase">{label}</span> : null}
      </div>
    </div>
  );
}

/** A line icon from the site's own set. Icons sit next to a text label, so they are decorative. */
export function Icon({ name, size = 32, className }: { name: string; size?: number; className?: string }) {
  const id = `ICON-${name}`;
  const src = imageFor(id);
  if (src) {
    return <Image src={src} alt="" width={size} height={size} className={cn("shrink-0", className)} aria-hidden />;
  }
  const d = iconPaths[name] ?? iconPaths["lifebuoy"];
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
    >
      <path d={d} />
    </svg>
  );
}
