import Image from "next/image";
import { useState } from "react";
import type { Pic } from "@/content/home";

/** Keep the last photograph underneath until the replacement has loaded and faded in. */
export function PhotoPanel({ photos, index, center }: { photos: Pic[]; index: number; center: boolean }) {
  const [shown, setShown] = useState(index);
  const layers = shown === index ? [shown] : [shown, index];

  return (
    <div className="park-panel">
      {layers.map((id) => {
        const incoming = id !== shown;
        const photo = photos[id];
        return (
          <Image key={id} src={photo.src} alt={incoming ? "" : photo.alt} fill
            preload={center && id === 1 && !incoming}
            fetchPriority={center && id === 1 && !incoming ? "high" : undefined}
            decoding={center && id === 1 && !incoming ? "sync" : "async"}
            sizes={center ? "(max-width: 700px) 100vw, 54vw" : "31vw"}
            className="park-gallery-photo"
            style={{ objectPosition: photo.pos, opacity: incoming ? 0 : 1 }}
            onLoad={incoming ? (event) => {
              const image = event.currentTarget;
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !image.animate) {
                setShown(id);
                return;
              }
              const transition = image.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: 360, easing: "ease-out", fill: "forwards",
              });
              transition.onfinish = () => {
                if (image.isConnected) setShown(id);
                transition.cancel();
              };
            } : undefined}
          />
        );
      })}
    </div>
  );
}
