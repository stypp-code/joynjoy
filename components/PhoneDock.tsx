"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Slot";

const items = [
  { label: "Rides", href: "/rides/", icon: "water-slide" },
  { label: "Offers", href: "/offers/", icon: "gift-tag" },
  { label: "Tickets", href: "/book/", icon: "ticket", raised: true },
  { label: "Call", href: site.phoneHref, icon: "phone" },
  { label: "Plan", href: "/plan-your-visit/", icon: "map-pin" },
];

/** Phone-only bottom dock: 84 px, five items, a raised yellow Tickets button in the middle. */
export function PhoneDock() {
  const pathname = usePathname() ?? "/";
  // The booking flow has its own bottom bar with the total and the Pay button.
  if (pathname.startsWith("/book")) return null;
  return (
    <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 h-[84px] border-t-2 border-navy bg-white md:hidden">
      <ul className="mx-auto grid h-full max-w-md grid-cols-5 items-end px-1 pb-2">
        {items.map((it) => {
          const active = !it.href.startsWith("tel") && pathname.startsWith(it.href.replace(/\/$/, ""));
          const inner = it.raised ? (
            <>
              <span className="-mt-7 grid size-16 place-items-center rounded-full border-2 border-navy bg-sun shadow-hard-sm">
                <Icon name={it.icon} size={28} />
              </span>
              <span className="text-[13px] font-extrabold">{it.label}</span>
            </>
          ) : (
            <>
              <Icon name={it.icon} size={26} className={active ? "text-coral" : undefined} />
              <span className={cn("text-[13px] font-extrabold", active && "underline decoration-coral decoration-2 underline-offset-4")}>
                {it.label}
              </span>
            </>
          );
          const cls = "flex min-h-14 flex-col items-center justify-end gap-1 rounded-xl px-1 text-navy";
          return (
            <li key={it.label} className="flex justify-center">
              {it.href.startsWith("tel") ? (
                <a href={it.href} className={cls} aria-label={`Call ${site.phone}`}>
                  {inner}
                </a>
              ) : (
                <Link href={it.href} className={cls} aria-current={active ? "page" : undefined}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function WhatsAppButton() {
  const pathname = usePathname() ?? "/";
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={cn(
        "fixed right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-lime px-4 font-extrabold text-navy shadow-hard transition hover:-translate-y-1 md:right-6 md:bottom-6",
        pathname.startsWith("/book") ? "bottom-[104px]" : "bottom-[100px]",
      )}
    >
      <Icon name="chat" size={22} />
      <span className="text-[15px]">WhatsApp</span>
    </a>
  );
}
