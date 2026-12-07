"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { adminNav, staffMember } from "@/content/admin-sample";
import { Icon } from "../Slot";
import { CloseGlyph, MenuGlyph } from "../glyphs";

function Brand() {
  return (
    <Link href="/admin/dashboard/" className="flex flex-col rounded-lg leading-none">
      <span className="font-display text-[24px] tracking-wide text-sun uppercase">
        Joy <span className="text-aqua">n</span> Joyy
      </span>
      <span className="text-[12px] font-extrabold tracking-[0.2em] text-white uppercase">Staff panel</span>
    </Link>
  );
}

function NavList({ onPick }: { onPick?: () => void }) {
  const path = usePathname();
  return (
    <ul className="grid gap-1">
      {adminNav.map((n) => {
        const on = path === n.href || path === n.href.replace(/\/$/, "");
        return (
          <li key={n.href}>
            <Link
              href={n.href}
              onClick={onPick}
              aria-current={on ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center gap-3 rounded-tile px-3 text-[16px] font-extrabold",
                on ? "bg-sun text-navy" : "text-white hover:bg-white/10",
              )}
            >
              <Icon name={n.icon} size={24} />
              {n.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function StaffFoot() {
  return (
    <div className="border-t-2 border-white/20 pt-4">
      <p className="text-[15px] font-extrabold text-white">{staffMember.name}</p>
      <p className="text-[13px] text-white/80">{staffMember.role} · Sample</p>
      <Link
        href="/admin/"
        className="mt-3 inline-flex min-h-12 items-center rounded-full border-2 border-white px-4 text-[15px] font-extrabold text-white hover:bg-white hover:text-navy"
      >
        Sign out
      </Link>
    </div>
  );
}

/** Staff layout: 260 px navy sidebar on desktop, a top bar with a menu on phones. White ground. */
export function AdminShell({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <div className="min-h-dvh bg-white lg:grid lg:grid-cols-[260px_1fr]">
      <a
        href="#admin-main"
        className="sr-only z-50 rounded-full border-2 border-navy/15 bg-sun px-4 py-3 font-extrabold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto bg-navy px-4 py-5 lg:flex">
        <Brand />
        <nav aria-label="Staff menu" className="flex-1">
          <NavList />
        </nav>
        <StaffFoot />
      </aside>

      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-navy px-4 py-2 lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white px-4 font-extrabold text-white"
        >
          <MenuGlyph /> Menu
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Staff menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-[300px] max-w-[88vw] bg-navy p-0 backdrop:bg-navy/60"
      >
        <div className="flex min-h-full flex-col gap-5 px-4 py-4">
          <div className="flex items-center justify-between">
            <Brand />
            <button type="button" onClick={close} aria-label="Close menu" className="grid size-12 place-items-center rounded-full border-2 border-white text-white">
              <CloseGlyph />
            </button>
          </div>
          <nav aria-label="Staff menu" className="flex-1">
            <NavList onPick={close} />
          </nav>
          <StaffFoot />
        </div>
      </dialog>

      <main id="admin-main" tabIndex={-1} className="min-w-0 px-4 py-6 outline-none md:px-8 lg:py-8">
        <div className="mx-auto max-w-[1100px]">{children}</div>
      </main>
    </div>
  );
}
