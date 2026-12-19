"use client";

import { PhotoPanel } from "./PhotoPanel";
import { useState } from "react";
import { heroPanels } from "@/content/home";

const photos = [
  { ...heroPanels[0], src: "/assets/attractions/slide-tower.webp", label: "The slide tower", pos: "50% 66%" },
  { ...heroPanels[1], src: "/assets/attractions/castle-entrance.webp", label: "The castle entrance", pos: "50% 50%" },
  { ...heroPanels[2], label: "On the tube slide", pos: "50% 64%" },
];

export function HeroGallery() {
  const [index, setIndex] = useState(1);
  const photo = photos[index];
  return (
    <figure className="park-gallery" aria-label="Park photographs">
      <div className="park-panels">
        {[-1, 0, 1].map((offset) => (
          <PhotoPanel key={offset} photos={photos} index={(index + offset + photos.length) % photos.length} center={offset === 0} />
        ))}
      </div>
      <figcaption className="park-gallery-controls">
        <span aria-live="polite">{photo.label}</span>
        <button type="button" aria-label="Previous park photograph" onClick={() => setIndex((index + photos.length - 1) % photos.length)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6" /></svg>
        </button>
        <button type="button" aria-label="Next park photograph" onClick={() => setIndex((index + 1) % photos.length)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m10 6 6 6-6 6" /></svg>
        </button>
      </figcaption>
    </figure>
  );
}
