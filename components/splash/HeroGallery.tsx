"use client";

import { HomeBanners } from "./HomeBanners";
import { PhotoPanel } from "./PhotoPanel";
import { useEffect, useState } from "react";
import { heroPanels } from "@/content/home";
import { afterLoad } from "@/lib/after-load";
import type { Banner } from "@/lib/backend";
import { photoOrigin } from "@/lib/online";

// The sign on the castle stays below the headline, text and buttons: its top is at 54% of the photo, which is placed
// so that this point meets the lower edge of the panel (cqw and cqh: the panel's width and height).
const castle = "50% min(0px, calc(90cqh - 88.4cqw))";

const photos = [
  { ...heroPanels[0], src: "/assets/attractions/slide-tower.webp", label: "The slide tower", pos: "50% 66%" },
  { ...heroPanels[1], src: "/assets/attractions/castle-entrance.webp", label: "The castle entrance", pos: castle },
  { ...heroPanels[2], label: "On the tube slide", pos: "50% 64%" },
];

/** The park's own photographs. While online booking is on, the admin's home banners take their place once they have loaded. */
export function HeroGallery() {
  const [index, setIndex] = useState(1);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [place, setPlace] = useState(0);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    // The first condition is written out, so that a build without online booking leaves out the code for the server.
    if (process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" && photoOrigin) {
      let here = true;
      const stop = afterLoad(() => {
        // Without an answer the photographs simply stay.
        import("@/lib/backend").then((backend) => backend.getHomeBanners()).then((found) => here && setBanners(found), () => {});
      });
      return () => {
        here = false;
        stop();
      };
    }
  }, []);

  const at = banners.length ? place % banners.length : 0;
  const count = covered ? banners.length : photos.length;
  const step = (by: number) => (covered ? setPlace((at + by + count) % count) : setIndex((index + by + count) % count));
  const what = covered ? "banner" : "park photograph";
  return (
    <figure className="park-gallery" aria-label={covered ? "Park banners" : "Park photographs"}>
      {covered ? null : (
        <div className="park-panels">
          {[-1, 0, 1].map((offset) => (
            <PhotoPanel key={offset} photos={photos} index={(index + offset + photos.length) % photos.length} center={offset === 0} />
          ))}
        </div>
      )}
      {banners.length ? (
        <HomeBanners
          banners={banners} current={banners[at].id} onShown={() => setCovered(true)}
          // Its place in the list now belongs to the next one.
          onBroken={(id) => setBanners((all) => all.filter((b) => b.id !== id))}
        />
      ) : null}
      {count > 1 ? (
        <figcaption className="park-gallery-controls">
          <span aria-live="polite">{covered ? `${at + 1} of ${count}` : photos[index].label}</span>
          <button type="button" aria-label={`Previous ${what}`} onClick={() => step(-1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label={`Next ${what}`} onClick={() => step(1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m10 6 6 6-6 6" /></svg>
          </button>
        </figcaption>
      ) : null}
    </figure>
  );
}
