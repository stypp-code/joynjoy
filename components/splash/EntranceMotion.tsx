"use client";

import { useEffect, useRef } from "react";

/** Observe the home chapters and a few decorations once. All content starts visible. */
export function EntranceMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const footer = marker.current?.closest("footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const main = footer.previousElementSibling;
    const targets = [
      ...(main?.matches(".joy-home") ? main.querySelectorAll("section h2, [data-park-motion]") : []),
      ...footer.querySelectorAll("[data-park-motion]"),
    ];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-motion-played", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });
    const sync = () => {
      observer.disconnect();
      if (!preference.matches) {
        targets.filter((target) => !target.hasAttribute("data-motion-played")).forEach((target) => observer.observe(target));
      }
    };
    sync();
    preference.addEventListener("change", sync);
    return () => { observer.disconnect(); preference.removeEventListener("change", sync); };
  }, []);
  return <span ref={marker} hidden />;
}
