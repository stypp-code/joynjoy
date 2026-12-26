import { useRef, useState } from "react";
import type { Banner } from "@/lib/backend";

/** The picture sizes that the admin asks for, from the screen width at which the original website used each one. */
const sizes = [[1440, "desktop"], [1024, "web"], [834, "tab"]] as const;

/**
 * The admin's banner over the park's own photographs. Those stay in view until the first banner has loaded, and each
 * banner stays until the next one has.
 */
export function HomeBanners({ banners, current, onShown, onBroken }: { banners: Banner[]; current: string; onShown: () => void; onBroken: (id: string) => void }) {
  const panels = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState("");
  const layers = [...new Set([shown, current])].flatMap((id) => banners.find((b) => b.id === id) ?? []);

  const appear = (id: string, image: HTMLImageElement) => {
    const done = () => {
      setShown(id);
      onShown();
    };
    const target = shown ? image : panels.current;
    if (!target?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    const fade = target.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => {
      if (image.isConnected) done();
      fade.cancel();
    };
  };

  return (
    <div ref={panels} className="park-panels" style={{ opacity: shown ? 1 : 0 }}>
      {layers.map((b) => (
        <picture key={b.id}>
          {sizes.map(([from, size]) => <source key={size} media={`(min-width: ${from}px)`} srcSet={b[size] || b.web} />)}
          {/* The admin's own files, at addresses that end after some hours. The image optimizer would only store them again. */}
          <img
            src={b.mobile || b.tab || b.web} alt={b.id === current ? b.name || "Joy n Joyy Water Park" : ""} decoding="async" referrerPolicy="no-referrer"
            className="absolute inset-0 size-full object-cover" style={{ opacity: !shown || b.id === shown ? 1 : 0 }}
            onLoad={b.id === shown ? undefined : (event) => appear(b.id, event.currentTarget)}
            onError={() => onBroken(b.id)}
          />
        </picture>
      ))}
    </div>
  );
}
