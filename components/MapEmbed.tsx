"use client";

import { useEffect, useRef, useState } from "react";
import { address, directionsHref, mapEmbed } from "@/content/destinations";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Icon } from "./Slot";

/**
 * Google map of the park's location (loads only when scrolled near). A page cannot see that a frame inside it was
 * blocked, by an ad blocker, a strict network or no connection, so it also asks for the map's address itself. When that
 * fails, the park's address and directions take the place of the browser's grey error box.
 */
export function MapEmbed({ className, title = "Map: Joy n Joyy Water Park, near Honnavar" }: { className?: string; title?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let here = true;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      fetch(mapEmbed, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer" }).catch(() => here && setBlocked(true));
    }, { rootMargin: "600px" });
    near.observe(box.current!);
    return () => {
      here = false;
      near.disconnect();
    };
  }, []);

  return (
    <div ref={box} className={cn("park-map-box overflow-hidden rounded-card bg-navy/5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]", className)}>
      {blocked ? (
        <div role="status" className="park-map-fallback">
          <span className="grid size-14 place-items-center rounded-full bg-white text-ocean"><Icon name="map-pin" size={30} /></span>
          <p className="text-[18px] font-extrabold">The map could not load here</p>
          <p className="text-[16px]">{address}</p>
          <Button href={directionsHref} arrow>Get directions</Button>
        </div>
      ) : (
        <iframe
          src={mapEmbed}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full border-0 md:aspect-[16/7]"
          allowFullScreen
        />
      )}
    </div>
  );
}
