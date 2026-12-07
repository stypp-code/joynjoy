"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, menuGroups, site, type NavItem } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { Icon } from "./Slot";
import { CloseGlyph, MenuGlyph } from "./glyphs";
import { LangSwitch } from "./LangProvider";

function isActive(pathname: string, item: NavItem) {
  const keys = item.match ?? [item.href.replace(/\/$/, "")];
  return keys.some((k) => pathname === k || pathname.startsWith(k + "/") || pathname === k + "/");
}

/**
 * Sticky header. Slims down once the page scrolls. On the homepage the hero carries its own
 * frosted nav, so this header stays out of sight until the hero has scrolled away.
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  const [slim, setSlim] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const home = pathname === "/";

  useEffect(() => {
    const onScroll = () => setSlim(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hero = home ? document.getElementById("hero") : null;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [home]);
  const tucked = home && heroInView;

  const openMenu = () => dialog.current?.showModal();
  const closeMenu = () => dialog.current?.close();

  return (
    <header
      className={cn(
        "top-0 z-40 border-b-2 border-navy bg-white transition-[padding,translate,visibility] duration-300",
        home ? "fixed inset-x-0" : "sticky",
        tucked && "invisible -translate-y-full",
        slim ? "py-1.5" : "py-2.5 md:py-3.5",
      )}
    >
      <div className="mx-auto flex max-w-content items-center gap-3 px-4 md:px-6 lg:px-8">
        <Logo small={slim} />

        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-12 items-center rounded-full px-3 text-[15px] font-extrabold transition hover:bg-aqua",
                      active && "underline decoration-coral decoration-[3px] underline-offset-[7px]",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <span className="hidden md:block">
            <Button href={site.whatsappHref} variant="whatsapp" size="sm" aria-label="Chat on WhatsApp">
              <Icon name="chat" size={20} />
              WhatsApp
            </Button>
          </span>
          <Button href="/book/" size="sm" className="px-4 md:px-5">
            <span className="md:hidden">Book</span>
            <span className="hidden md:inline">Book ticket</span>
          </Button>
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-white px-3 font-extrabold hover:bg-aqua xl:hidden"
          >
            <MenuGlyph />
            <span className="sr-only md:not-sr-only">Menu</span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ground p-0 text-navy backdrop:bg-navy/60 md:ml-auto md:max-w-md md:border-l-2 md:border-navy"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between border-b-2 border-navy bg-white px-4 py-2.5">
            <Logo small />
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy px-4 font-extrabold hover:bg-aqua"
            >
              <CloseGlyph />
              Close
            </button>
          </div>
          <nav aria-label="All pages" className="flex-1 px-4 py-5">
            {menuGroups.map((g) => (
              <div key={g.title} className="mb-6">
                <p className="mb-2 text-[13px] font-extrabold tracking-[0.14em] text-muted uppercase">{g.title}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={closeMenu}
                        aria-current={isActive(pathname, l) ? "page" : undefined}
                        className="flex min-h-12 items-center rounded-tile border-2 border-navy bg-white px-3 text-[15px] leading-tight font-extrabold aria-[current=page]:bg-aqua"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3 border-t-2 border-navy/15 pt-5">
              <LangSwitch />
              <Button href={site.phoneHref} variant="outline" size="sm">
                <Icon name="phone" size={20} />
                Call
              </Button>
              <Button href={site.whatsappHref} variant="whatsapp" size="sm">
                <Icon name="chat" size={20} />
                WhatsApp
              </Button>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
