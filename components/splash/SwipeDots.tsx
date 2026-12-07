"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Position dots for a swipe row (phones). Follows the scroll of the element with id `target`. */
export function SwipeDots({ target, count, dark, className }: { target: string; count: number; dark?: boolean; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const on = () => {
      const kids = el.children;
      if (kids.length < 2) return;
      const a = kids[0] as HTMLElement;
      const b = kids[1] as HTMLElement;
      const pitch = b.offsetLeft - a.offsetLeft || a.offsetWidth;
      const max = el.scrollWidth - el.clientWidth;
      setI(el.scrollLeft >= max - 4 ? count - 1 : Math.round(el.scrollLeft / pitch));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [target, count]);
  return (
    <ol aria-hidden className={cn("flex justify-center gap-2", className)}>
      {Array.from({ length: count }, (_, k) => (
        <li
          key={k}
          className={cn(
            "h-2 rounded-full transition-all duration-300",
            k === i ? cn("w-5", dark ? "bg-white" : "bg-navy") : cn("w-2", dark ? "bg-white/35" : "bg-navy/25"),
          )}
        />
      ))}
    </ol>
  );
}
