import Image from "next/image";
import Link from "next/link";
import { logoSrc } from "@/content/home";
import { cn } from "@/lib/cn";

/** The Joy n Joyy logo (public/images/joynjoyy-logo.png), linking home. Size and position come from className. */
export function BrandLogo({ className, preload }: { className?: string; preload?: boolean }) {
  return (
    <Link href="/" aria-label="Joy n Joyy Water Park, home" className={cn("block shrink-0", className)}>
      <span className="relative block size-full">
        <Image
          src={logoSrc}
          alt=""
          fill
          sizes="(min-width: 1024px) 120px, 84px"
          preload={preload}
          loading={preload ? "eager" : undefined}
          fetchPriority={preload ? "high" : undefined}
          className="object-contain"
        />
      </span>
    </Link>
  );
}
