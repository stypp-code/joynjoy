import Image from "next/image";
import { packFind, packImage } from "@/lib/assets";
import { cn } from "@/lib/cn";
import type { PhotoRef } from "@/content/home";

export function resolvePhoto(ref: PhotoRef): string | undefined {
  return (ref.path && packImage(ref.path)) || (ref.match ? packFind(...ref.match) : undefined);
}

type PhotoProps = {
  photo: PhotoRef;
  alt: string;
  /** Required by next/image so the browser picks the right width. */
  sizes: string;
  className?: string;
  /** Only the hero sets this. */
  preload?: boolean;
  decorative?: boolean;
  /** Placeholder colours: dark sections or light ones. */
  tone?: "dark" | "light";
};

/**
 * A photo from the homepage pack that fills its positioned parent (object-cover).
 * Until the file is in public/images it shows a labelled box naming the file it expects.
 */
export function Photo({ photo, alt, sizes, className, preload, decorative, tone = "dark" }: PhotoProps) {
  const src = resolvePhoto(photo);
  if (src) {
    return (
      <Image
        src={src}
        alt={decorative ? "" : alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : undefined}
        fetchPriority={preload ? "high" : undefined}
        className={cn("object-cover", className)}
      />
    );
  }
  return (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${alt} (photo to come)`}
      aria-hidden={decorative || undefined}
      data-photo={photo.label}
      className={cn(
        "absolute inset-0 grid place-items-center overflow-hidden",
        tone === "dark"
          ? "bg-[linear-gradient(135deg,#25488f_0%,#16336b_55%,#0b1f4d_100%)] text-white/80"
          : "bg-[linear-gradient(135deg,#e4eef8_0%,#cfdff0_100%)] text-navy/70",
        className,
      )}
    >
      <span aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(255_255_255/0.05)_14px_28px)]" />
      <span className="relative max-w-[90%] px-2 text-center text-[12px] leading-tight font-bold break-words">
        Photo: {photo.label}
      </span>
    </div>
  );
}
