import Link from "next/link";
import Image from "next/image";
import { imageFor } from "@/lib/assets";
import { cn } from "@/lib/cn";

/** Logo: ART-logo once supplied, a type-only wordmark until then. */
export function Logo({ small, dark, className }: { small?: boolean; dark?: boolean; className?: string }) {
  const src = imageFor("ART-logo");
  return (
    <Link
      href="/"
      aria-label="Joy n Joyy Water Park, home"
      className={cn("inline-flex shrink-0 items-center rounded-lg", className)}
    >
      {src ? (
        <Image src={src} alt="" width={180} height={60} className={cn("w-auto transition-all", small ? "h-9" : "h-11 md:h-12")} />
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display tracking-wide uppercase transition-all",
              dark ? "text-sun" : "text-navy",
              small ? "text-[24px]" : "text-[26px] md:text-[30px]",
            )}
          >
            Joy <span className={dark ? "text-aqua" : "text-coral"}>n</span> Joyy
          </span>
          <span className={cn("text-[12px] font-extrabold tracking-[0.2em] uppercase", dark ? "text-white" : "text-muted")}>
            Water Park
          </span>
        </span>
      )}
    </Link>
  );
}
