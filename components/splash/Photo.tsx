import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Pic } from "@/content/home";

type PhotoProps = {
  pic: Pic;
  /** Required by next/image so the browser picks the right width. */
  sizes: string;
  className?: string;
  /** Only the hero sets these: preload the likely LCP photo, load the other panels eagerly. */
  preload?: boolean;
  eager?: boolean;
  /** Overrides pic.alt, e.g. "" when a caption already names the photo. */
  alt?: string;
};

/** A photo that fills its positioned parent: object-fit cover, cropped like the frame. */
export function Photo({ pic, sizes, className, preload, eager, alt }: PhotoProps) {
  return (
    <Image
      src={pic.src}
      alt={alt ?? pic.alt}
      fill
      sizes={sizes}
      preload={preload}
      loading={preload || eager ? "eager" : undefined}
      fetchPriority={preload ? "high" : undefined}
      className={cn("object-cover", className)}
      style={pic.pos ? { objectPosition: pic.pos } : undefined}
    />
  );
}
