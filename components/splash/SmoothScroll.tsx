"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling for the homepage. Off for visitors who prefer reduced motion,
 * and it leaves dialogs and side-scrolling rows to the browser.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      anchors: { offset: -96 },
      allowNestedScroll: true,
      prevent: (node) => node.nodeName === "DIALOG" || !!node.closest?.("dialog"),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
