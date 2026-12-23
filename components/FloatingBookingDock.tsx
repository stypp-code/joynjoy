"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "./glyphs";
import { iconPaths } from "./icons";
import styles from "./FloatingBookingDock.module.css";

function DockIcon({ kind }: { kind: "slide" | "tag" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "slide" ? <path d={iconPaths["water-slide"]} /> : <>
        <path d="M3 4h8l10 10-7 7L3 10Z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </>}
    </svg>
  );
}

/**
 * The homepage dock. Two flags on <html> decide what shows (styles here and in homepage.css):
 * data-home-cards: the "Pick your splash" cards are where the dock sits, so the dock steps aside.
 * data-home-book: a Book button in the page itself is on screen, so phones need no second one.
 */
export function FloatingBookingDock() {
  const dock = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = dock.current;
    const cards = document.getElementById("splash-cards");
    if (!nav || !cards) return;
    const flags = document.documentElement.dataset;
    const bookLinks = [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/book"], footer a[href^="/book"]')]
      .filter((a) => /book/i.test(a.textContent ?? ""));
    let observers: IntersectionObserver[] = [];

    const observe = () => {
      observers.forEach((o) => o.disconnect());
      const { bottom, height } = getComputedStyle(nav);
      const dockTop = Math.floor(window.innerHeight - parseFloat(bottom) - parseFloat(height) - 8);
      const overCards = new IntersectionObserver(([entry]) => {
        flags.homeCards = String(entry.isIntersecting);
      }, { rootMargin: `${-Math.max(0, dockTop)}px 0px 0px 0px` });
      overCards.observe(cards);

      const headerBottom = Math.ceil(document.querySelector(".park-header")?.getBoundingClientRect().bottom ?? 0);
      const onScreen = new Set<Element>();
      const inPage = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
        flags.homeBook = String(onScreen.size > 0);
      }, { rootMargin: `${-headerBottom}px 0px 0px 0px` });
      bookLinks.forEach((a) => inPage.observe(a));
      observers = [overCards, inPage];
    };

    observe();
    window.addEventListener("resize", observe);
    return () => {
      window.removeEventListener("resize", observe);
      observers.forEach((o) => o.disconnect());
      delete flags.homeCards;
      delete flags.homeBook;
    };
  }, []);

  return (
    <div className={styles.clearance}>
      <nav ref={dock} className={styles.dock} aria-label="Park shortcuts">
        <Link href="/rides/"><DockIcon kind="slide" />Rides</Link>
        <Link href="/offers/"><DockIcon kind="tag" />Offers</Link>
        <Link className={styles.book} href="/book/">Book Now<ArrowRight /></Link>
      </nav>
    </div>
  );
}
