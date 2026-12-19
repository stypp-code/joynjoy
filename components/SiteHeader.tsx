"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { drawerNav, headerNav, site, type NavItem } from "@/content/site";
import { cn } from "@/lib/cn";
import { CallIcon, CloseIcon, FacebookIcon, InstagramIcon, MenuIcon, WhatsAppIcon, YouTubeIcon } from "./splash/icons";

function isActive(pathname: string, item: NavItem) {
  const keys = item.match ?? [item.href.replace(/\/$/, "")];
  return keys.some((k) => pathname === k || pathname.startsWith(k + "/"));
}

const socialIcons = { Instagram: InstagramIcon, YouTube: YouTubeIcon, Facebook: FacebookIcon } as const;

function HeaderLogo({ current }: { current: boolean }) {
  return (
    <Link href="/" aria-label="Joy n Joyy Water Park home" aria-current={current ? "page" : undefined} className="park-brand">
      <Image src="/assets/brand/joy-n-joyy.svg" alt="" width={64} height={64} loading="eager" />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    const opener = menuBtn.current;
    element.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
      if (element.open) element.close();
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const close = () => {
    setOpen(false);
  };
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const s = touch.current;
    touch.current = null;
    if (!s) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    if (dx > 70 && Math.abs(t.clientY - s.y) < 60) close();
  };

  return (
    <>
      <a href="#main" className="park-skip">Skip to content</a>
      <header className="park-header">
        <nav aria-label="Main" className="park-nav">
          <HeaderLogo current={pathname === "/"} />
          <ul className="park-primary-links">
            {headerNav.map((l) => {
              const active = isActive(pathname, l);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className="park-nav-link"
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="park-nav-actions">
            <Link href="/account/" aria-current={pathname.startsWith("/account") ? "page" : undefined} className="park-account park-nav-link">
              Account
            </Link>
            <Link href="/book/" aria-current={pathname.startsWith("/book/") ? "page" : undefined} className="park-button park-button-primary">Book tickets</Link>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="park-menu-toggle"
            >
              <MenuIcon className="size-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu, below 1024px */}
      <dialog
        id="site-menu"
        ref={dialog}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="drawer m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-navy p-0 text-white backdrop:bg-navy/70"
      >
        <div className="flex min-h-full flex-col px-5 pt-3 pb-[calc(24px+env(safe-area-inset-bottom))]">
          <div className="relative flex h-[60px] items-center justify-end">
            <Link href="/" aria-label="Joy n Joyy Water Park home" onClick={close} className="absolute top-1/2 left-0 -translate-y-1/2">
              <Image src="/assets/brand/joy-n-joyy.svg" alt="" width={64} height={64} className="h-[44px] w-auto" />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <nav aria-label="All pages" className="mt-4 flex-1">
            <ul className="park-drawer-links">
              {drawerNav.map((l, i) => {
                const active = isActive(pathname, l);
                return (
                  <li key={l.href} className="drawer-item" style={{ animationDelay: `${60 + i * 40}ms` }}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[52px] items-center font-body text-[22px] font-extrabold leading-tight transition-colors hover:text-sun",
                        active && "text-sun",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="drawer-item mt-6 grid grid-cols-2 gap-3" style={{ animationDelay: `${60 + drawerNav.length * 40}ms` }}>
            <a
              href={site.phoneHref}
              className="flex h-[52px] items-center justify-center gap-2 rounded-full border-2 border-white text-[16px] font-extrabold"
            >
              <CallIcon className="size-5" /> Call
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#25d366] text-[16px] font-extrabold text-navy"
            >
              <WhatsAppIcon className="size-5" /> WhatsApp
            </a>
          </div>
          <p className="mt-4 text-center text-[16px] font-bold text-white/85">
            <a href={site.phoneHref} className="underline-offset-4 hover:underline">
              {site.phone}
            </a>
          </p>
          <ul className="mt-4 flex justify-center gap-3" aria-label="Follow us">
            {site.social.map((s) => {
              const Ico = socialIcons[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="grid size-11 place-items-center rounded-full border-2 border-sun text-sun hover:bg-sun hover:text-navy"
                  >
                    <Ico className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>

      {/* Phones: sticky Book Tickets and WhatsApp bar. Not on the booking flow, which has its own bar. */}
      {!pathname.startsWith("/book") && !open ? (
        <nav aria-label="Quick booking and contact" className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-3 pt-[10px] pb-[calc(10px+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(11_31_77/0.12)] backdrop-blur md:hidden">
          <div className="grid grid-cols-2 gap-[10px]">
            <Link href="/book/" className="flex h-[48px] items-center justify-center rounded-full bg-sun text-[16px] font-black text-navy uppercase">
              Book Tickets
            </Link>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#25d366] text-[16px] font-extrabold text-navy"
            >
              <WhatsAppIcon className="size-[22px]" /> WhatsApp
            </a>
          </div>
        </nav>
      ) : null}

      {/* 768px and up: the round WhatsApp button, bottom right */}
      <nav aria-label="Contact the park">
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
          className={cn("lift fixed right-6 bottom-6 z-40 hidden size-[58px] place-items-center rounded-full bg-[#25d366] text-navy shadow-[0_10px_24px_rgb(11_31_77/0.3)]", pathname === "/book/" || pathname === "/book" ? "lg:grid" : "md:grid")}
        >
          <WhatsAppIcon className="size-[30px]" />
        </a>
      </nav>
    </>
  );
}
