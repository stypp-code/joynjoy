import Image from "next/image";
import { imageFor } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { slotDef } from "@/content/slots";

type SlotProps = {
  id: string;
  /** Alt text for the finished picture. Required: every image gets an alt text slot. */
  alt: string;
  className?: string;
  /** Fill the positioned parent instead of keeping the slot's own aspect ratio. */
  fill?: boolean;
  /** Decorative pictures are hidden from screen readers. */
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Extra line shown in the empty box, such as the hero video note. */
  caption?: string;
};

/**
 * A picture slot. If public/assets/<folder>/<id>.<ext> exists at build time it shows the file;
 * otherwise a labelled grey "Sample" box at the slot's exact aspect ratio.
 */
export function Slot({ id, alt, className, fill, decorative, priority, sizes, caption }: SlotProps) {
  const def = slotDef(id);
  const src = imageFor(id);
  const ratio = { aspectRatio: `${def.w} / ${def.h}` };

  if (src) {
    return fill ? (
      <Image
        src={src}
        alt={decorative ? "" : alt}
        fill
        priority={priority}
        sizes={sizes ?? "100vw"}
        className={cn("object-cover", className)}
      />
    ) : (
      <Image
        src={src}
        alt={decorative ? "" : alt}
        width={def.w}
        height={def.h}
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 33vw, 90vw"}
        className={cn("h-auto w-full object-cover", className)}
        style={ratio}
      />
    );
  }

  const real = def.kind === "photo";
  return (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${alt} (placeholder ${id})`}
      aria-hidden={decorative || undefined}
      data-slot={id}
      className={cn(
        "grid place-items-center overflow-hidden border-2 border-dashed border-muted/60 bg-slot text-center",
        fill ? "absolute inset-0 md:justify-items-end md:pr-[10%]" : "w-full",
        className,
      )}
      style={fill ? undefined : ratio}
    >
      <div className="max-w-full px-3 py-2">
        <p className="text-[13px] font-extrabold leading-tight break-all text-navy">{id}</p>
        <p className="mt-0.5 text-[12px] font-bold text-muted">
          {real ? "Real photo" : "Sample"} · {def.w}×{def.h}
        </p>
        {caption ? <p className="mx-auto mt-1 max-w-xs text-[12px] text-muted">{caption}</p> : null}
      </div>
    </div>
  );
}

/**
 * An icon slot (ICON-<name>). Icons sit next to a text label, so they are decorative.
 * Until the Gemini file arrives it shows a small dashed box; hover shows the slot ID.
 */
export function Icon({ name, size = 32, className }: { name: string; size?: number; className?: string }) {
  const id = `ICON-${name}`;
  const src = imageFor(id);
  if (src) {
    return (
      <Image src={src} alt="" width={size} height={size} className={cn("shrink-0", className)} aria-hidden />
    );
  }
  return (
    <span
      aria-hidden
      title={id}
      data-slot={id}
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-lg border-2 border-dashed border-current/45 text-[12px] leading-none font-extrabold opacity-80",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {size >= 56 ? <span className="px-1 break-all">{name}</span> : null}
    </span>
  );
}
