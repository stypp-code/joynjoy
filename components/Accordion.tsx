"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ChevronDown } from "./glyphs";

export type AccordionItem = { id: string; title: string; body: ReactNode };

/** One item open at a time by default; the first is open. Set heading to the level that follows the heading above it. */
export function Accordion({
  items,
  defaultOpen,
  heading: Heading = "h3",
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: string | null;
  heading?: "h2" | "h3";
  className?: string;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen === undefined ? items[0]?.id ?? null : defaultOpen);
  const base = useId();
  return (
    <ul className={cn("visitor-accordion space-y-3", className)}>
      {items.map((it) => {
        const isOpen = open === it.id;
        const panel = `${base}-${it.id}`;
        return (
          <li key={it.id} className={cn("rounded-tile bg-white transition-shadow", isOpen ? "shadow-[0_12px_32px_rgb(11_31_77/0.10)]" : "shadow-[0_4px_14px_rgb(11_31_77/0.05)]")}>
            <Heading>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-tile px-4 py-3 text-left text-[17px] font-extrabold hover:bg-ground md:px-5"
              >
                {it.title}
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full transition",
                    isOpen ? "rotate-180 bg-sun" : "bg-ground",
                  )}
                >
                  <ChevronDown />
                </span>
              </button>
            </Heading>
            <div id={panel} hidden={!isOpen} className="px-4 pb-5 text-[16px] leading-[1.6] text-navy md:px-5 md:text-[17px]">
              {it.body}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
