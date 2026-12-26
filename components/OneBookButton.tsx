"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { findBookLinks, keepFlag } from "@/lib/watch-book-links";

/**
 * Pages other than the homepage (its dock has its own rule). data-page-book on <html> says where a Book
 * button is on screen: "page", "footer" or "none". On phones the header's button then yields to either
 * (park.css), and the footer's yields to the page's (Footer.module.css).
 */
export function OneBookButton() {
  const pathname = usePathname();

  useEffect(() => {
    let stop = () => {};
    const start = () => {
      stop();
      const book = findBookLinks();
      stop = keepFlag("pageBook", () => {
        const onScreen = book.onScreen();
        return onScreen.some((a) => a.closest("main")) ? "page" : onScreen.length ? "footer" : "none";
      }, book.links, book.rootMargin);
    };
    start();
    window.addEventListener("resize", start);
    return () => {
      window.removeEventListener("resize", start);
      stop();
      delete document.documentElement.dataset.pageBook;
    };
  }, [pathname]);

  return null;
}
