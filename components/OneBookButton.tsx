"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { watchBookLinks } from "@/lib/watch-book-links";

/**
 * Pages other than the homepage (its dock has its own rule). data-page-book on <html> says where a Book
 * button is on screen: "page", "footer" or "none". On phones the header's button then yields to either
 * (park.css), and the footer's yields to the page's (Footer.module.css).
 */
export function OneBookButton() {
  const pathname = usePathname();

  useEffect(() => {
    const flags = document.documentElement.dataset;
    let stop = () => {};
    const start = () => {
      stop();
      stop = watchBookLinks((onScreen) => {
        flags.pageBook = onScreen.some((a) => a.closest("main")) ? "page" : onScreen.length ? "footer" : "none";
      });
    };
    start();
    window.addEventListener("resize", start);
    return () => {
      window.removeEventListener("resize", start);
      stop();
      delete flags.pageBook;
    };
  }, [pathname]);

  return null;
}
