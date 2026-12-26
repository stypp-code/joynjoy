"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "./glyphs";
import { iconPaths } from "./icons";
import { findBookLinks, keepFlag } from "@/lib/watch-book-links";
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
    let stop = () => {};

    const observe = () => {
      stop();
      const { bottom, height } = getComputedStyle(nav);
      const dockTop = Math.floor(window.innerHeight - parseFloat(bottom) - parseFloat(height) - 8);
      const stopCards = keepFlag("homeCards", () => {
        const { top, bottom: end } = cards.getBoundingClientRect();
        return String(end >= dockTop && top <= window.innerHeight);
      }, [cards], `${-Math.max(0, dockTop)}px 0px 0px 0px`);

      const book = findBookLinks();
      const stopLinks = keepFlag("homeBook", () => String(book.onScreen().length > 0), book.links, book.rootMargin);
      stop = () => {
        stopCards();
        stopLinks();
      };
    };

    observe();
    window.addEventListener("resize", observe);
    return () => {
      window.removeEventListener("resize", observe);
      stop();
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
