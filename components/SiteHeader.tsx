"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { drawerNav, headerNav, site, type NavItem } from "@/content/site";
import { logoSrc } from "@/content/home";
import { cn } from "@/lib/cn";
import { CallIcon, CloseIcon, FacebookIcon, InstagramIcon, MenuIcon, WhatsAppIcon, YouTubeIcon } from "./splash/icons";

function isActive(pathname: string, item: NavItem) {
  const keys = item.match ?? [item.href.replace(/\/$/, "")];
  return keys.some((k) => pathname === k || pathname.startsWith(k + "/"));
}

const socialIcons = { Instagram: InstagramIcon, YouTube: YouTubeIcon, Facebook: FacebookIcon } as const;

/** The logo, linking home. 64px tall on desktop, 48px once the page scrolls, 44px on phones. */
function HeaderLogo({ small }: { small: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Joy n Joyy Water Park home"
      className="absolute top-1/2 left-[14px] block -translate-y-1/2 rounded-full lg:left-[20px]"
    >
      <Image
        src={logoSrc}
        alt=""
        width={61}
        height={64}
        loading="eager"
        className={cn(
          "h-[44px] w-auto origin-left drop-shadow-[0_3px_6px_rgb(0_0_0/0.28)] transition-transform duration-300 lg:h-[64px]",
          small && "lg:scale-75",
        )}
      />
    </Link>
  );
}

/**
 * One floating nav bar for every visitor page (rendered once in app/layout.tsx).
 * Frosted glass over the top of the homepage hero; navy once the page scrolls 80px and on
 * every other page. Slides away on scroll down and comes back on scroll up.
 * Below 1024px: logo, Book Tickets and a menu button that opens a full-screen navy menu.
 * Below 768px a sticky bottom bar (Book Tickets and WhatsApp) replaces the round WhatsApp button.
 */
export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 80);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    update();
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A new page always starts with the bar in view.
  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  // The menu is a modal <dialog>: focus stays inside, Esc closes it, the page behind can't scroll.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const glass = isHome && !scrolled;
  const close = () => {
    setOpen(false);
    menuBtn.current?.focus();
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
      <header
        className={cn(
          "fixed left-1/2 z-50 w-[calc(100%-24px)] max-w-[1350px] -translate-x-1/2 lg:w-[calc(100%-90px)]",
          "top-[12px] lg:top-[16px]",
          glass && "lg:top-[26px]",
          hidden && !open && "-translate-y-[calc(100%+40px)]",
        )}
        style={{ transition: "translate 250ms ease, top 300ms ease" }}
      >
        <nav
          aria-label="Main"
          className={cn(
            "relative flex h-[60px] items-center rounded-full border pr-[8px] pl-[72px] text-white backdrop-blur-md lg:h-[63px] lg:pr-[7px] lg:pl-[110px] xl:pl-[150px]",
            glass
              ? "border-white/30 bg-white/15"
              : "border-white/10 bg-[#0b1f4d]/[0.92] shadow-[0_12px_32px_rgb(11_31_77/0.35)]",
          )}
          style={{ transition: "background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease" }}
        >
          <HeaderLogo small={scrolled} />

          <ul className="hidden lg:mr-auto lg:ml-[40px] lg:flex lg:gap-[2px] xl:ml-[224px]">
            {headerNav.map((l) => {
              const active = isActive(pathname, l);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full px-[14px] text-[13.5px] font-extrabold tracking-[0.1em] whitespace-nowrap uppercase transition-colors hover:text-sun",
                      active && "underline decoration-sun decoration-[3px] underline-offset-[8px]",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-[6px] lg:ml-0 lg:gap-[7px]">
            <Link
              href="/account/"
              aria-current={pathname.startsWith("/account") ? "page" : undefined}
              className={cn(
                "hidden min-h-11 items-center rounded-full px-3 text-[13.5px] font-extrabold tracking-[0.1em] uppercase transition-colors hover:text-sun lg:inline-flex",
                pathname.startsWith("/account") && "underline decoration-sun decoration-[3px] underline-offset-[8px]",
              )}
            >
              Login
            </Link>
            <Link
              href="/book/"
              className="lift inline-flex h-11 items-center rounded-full bg-sun px-4 text-[13px] font-black tracking-[0.06em] whitespace-nowrap text-navy uppercase lg:h-[44px] lg:px-[25px] lg:text-[14px] lg:tracking-[0.08em]"
            >
              Book tickets
            </Link>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 lg:hidden"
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
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="drawer m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-navy p-0 text-white backdrop:bg-navy/70"
      >
        <div className="flex min-h-full flex-col px-5 pt-3 pb-[calc(24px+env(safe-area-inset-bottom))]">
          <div className="relative flex h-[60px] items-center justify-end">
            <Link href="/" aria-label="Joy n Joyy Water Park home" onClick={close} className="absolute top-1/2 left-0 -translate-y-1/2">
              <Image src={logoSrc} alt="" width={61} height={64} className="h-[44px] w-auto" />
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
            <ul>
              {drawerNav.map((l, i) => {
                const active = isActive(pathname, l);
                return (
                  <li key={l.href} className="drawer-item" style={{ animationDelay: `${60 + i * 40}ms` }}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[52px] items-center font-splash text-[28px] leading-none uppercase transition-colors hover:text-sun",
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
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-3 pt-[10px] pb-[calc(10px+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(11_31_77/0.12)] backdrop-blur md:hidden">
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
        </div>
      ) : null}

      {/* 768px and up: the round WhatsApp button, bottom right */}
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="lift fixed right-6 bottom-6 z-40 hidden size-[58px] place-items-center rounded-full bg-[#25d366] text-navy shadow-[0_10px_24px_rgb(11_31_77/0.3)] md:grid"
      >
        <WhatsAppIcon className="size-[30px]" />
      </a>
    </>
  );
}
