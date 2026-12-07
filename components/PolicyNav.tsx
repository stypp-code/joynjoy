import Link from "next/link";
import { policies } from "@/content/policies";
import { cn } from "@/lib/cn";
import { ChevronRight } from "./glyphs";

/** Left list of all policies. On phones it sits above the text as a compact list. */
export function PolicyNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
      <p className="mb-2 text-[13px] font-extrabold tracking-[0.14em] text-slate uppercase">All policies</p>
      <ul className="grid gap-1 rounded-card bg-white p-2 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
        {policies.map((p) => {
          const on = p.slug === current;
          return (
            <li key={p.slug}>
              <Link
                href={`/policies/${p.slug}/`}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between gap-2 rounded-tile px-3 py-2 text-[16px] leading-tight font-extrabold",
                  on ? "bg-navy text-white" : "hover:bg-teal/15",
                )}
              >
                {p.title}
                <ChevronRight className="shrink-0" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
