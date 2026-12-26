"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { findBookLinks, keepFlag, watchPage } from "@/lib/watch-book-links";

const takeOver = "joynjoyy-one-book-button";
const onServer = typeof window === "undefined";
/** The same rule as text, for the moment before the page's code has arrived. */
const firstScript = onServer ? `addEventListener("${takeOver}",(${watchPage})(${findBookLinks},${keepFlag}),{once:true})` : "";

/**
 * Pages other than the homepage (its dock has its own rule). data-page-book on <html> says where a Book
 * button is on screen: "page", "footer" or "none". On phones the header's button then yields to either
 * (park.css), and the footer's yields to the page's (Footer.module.css).
 * The script in the page does this from the first picture on. The component then takes over from it.
 */
export function OneBookButton() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    window.dispatchEvent(new Event(takeOver));
    const stop = watchPage(findBookLinks, keepFlag);
    return () => {
      stop();
      delete document.documentElement.dataset.pageBook;
    };
  }, [pathname]);

  // It runs only while the browser reads the page, so in the browser itself it is plain text.
  return <script type={onServer ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: firstScript }} />;
}
