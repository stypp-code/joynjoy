"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TabDef = { id: string; label: string; content: ReactNode };

/**
 * Accessible tabs (arrow keys move between tabs). With syncHash the open tab follows the URL hash,
 * so links like /packages/#corporate open the right tab.
 */
export function Tabs({
  tabs,
  label,
  syncHash,
  className,
  listClassName,
}: {
  tabs: TabDef[];
  label: string;
  syncHash?: boolean;
  className?: string;
  listClassName?: string;
}) {
  const [active, setActive] = useState(tabs[0].id);
  const base = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!syncHash) return;
    const read = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (tabs.some((t) => t.id === h)) setActive(h);
    };
    const t = window.setTimeout(read, 0);
    window.addEventListener("hashchange", read);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", read);
    };
  }, [syncHash, tabs]);

  const choose = (id: string, focus?: boolean) => {
    setActive(id);
    if (syncHash) history.replaceState(null, "", `#${id}`);
    if (focus) refs.current[id]?.focus();
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = tabs.length;
    let j = -1;
    if (e.key === "ArrowRight") j = (i + 1) % n;
    if (e.key === "ArrowLeft") j = (i - 1 + n) % n;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = n - 1;
    if (j >= 0) {
      e.preventDefault();
      choose(tabs[j].id, true);
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className={cn("park-filter-strip no-scrollbar edge-fade -mx-4 flex gap-2 overflow-x-auto px-4 pt-1 pb-3 md:mx-0 md:flex-wrap md:px-0", listClassName)}
      >
        {tabs.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "min-h-12 shrink-0 rounded-full border-2 px-5 text-[16px] font-extrabold whitespace-nowrap transition",
                selected ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy hover:border-teal hover:bg-teal/15",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={t.id !== active}
          tabIndex={0}
          className="mt-6 rounded-card focus-visible:outline-offset-4"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
