"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "../Button";

/** Desktop only: a slim "Adult Rs 789 | Book now" bar once the hero has scrolled away. */
export function StickyPriceBar({ watch = "hero" }: { watch?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById(watch);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [watch]);
  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-4 rounded-full border-2 border-navy bg-navy py-1.5 pr-1.5 pl-6 text-white shadow-hard-sun transition duration-300 md:flex",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0",
      )}
    >
      <p className="text-[16px] font-extrabold whitespace-nowrap">
        Adult <span className="font-display text-[22px] tracking-wide text-sun">Rs 789</span>
        <span className="mx-3 text-white/50">|</span>
        Child <span className="font-display text-[22px] tracking-wide text-aqua">Rs 636</span>
      </p>
      <Button href="/book/" size="sm" tabIndex={show ? 0 : -1}>
        Book now
      </Button>
    </div>
  );
}
