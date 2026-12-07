import Image from "next/image";
import Link from "next/link";
import { packImage } from "@/lib/assets";
import { cn } from "@/lib/cn";

/**
 * The real logo from public/images/joynjoyy-logo.png. Until that file is there,
 * a type-only stand-in in the logo's colours.
 */
export function BrandLogo({ className, link = true, preload }: { className?: string; link?: boolean; preload?: boolean }) {
  const src = packImage("joynjoyy-logo.png");
  const art = src ? (
    <Image
      src={src}
      alt=""
      fill
      sizes="(min-width: 1024px) 120px, 72px"
      preload={preload}
      loading={preload ? "eager" : undefined}
      className="object-contain drop-shadow-[0_2px_4px_rgb(0_0_0/0.25)]"
    />
  ) : (
    <span aria-hidden className="absolute inset-0 grid place-content-center text-center leading-[0.82] drop-shadow-[0_2px_3px_rgb(0_0_0/0.3)]">
      <span className="font-splash text-[clamp(20px,34cqw,40px)] text-sun [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff]">
        Joy <span className="text-coral">n</span>
      </span>
      <span className="font-splash text-[clamp(20px,34cqw,40px)] text-teal [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff]">
        Joyy
      </span>
      <span className="mt-1 font-splash text-[clamp(9px,13cqw,15px)] text-white [text-shadow:1px_1px_0_#0b1f4d]">Water Park</span>
    </span>
  );
  const box = cn("relative block shrink-0 [container-type:inline-size]", className);
  return link ? (
    <Link href="/" aria-label="Joy n Joyy Water Park, home" className={cn(box, "rounded-2xl")}>
      {art}
    </Link>
  ) : (
    <span className={box} role="img" aria-label="Joy n Joyy Water Park">
      {art}
    </span>
  );
}
