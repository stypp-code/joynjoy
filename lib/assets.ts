import manifest from "@/content/asset-manifest.json";

const images = manifest.images as Record<string, string>;
const videos = manifest.videos as Record<string, { mp4?: string; webm?: string }>;

const P = "/images/photos/";

/**
 * Slots that the park's own photos fill. No stock or generated pictures: a slot that is not
 * listed here shows a navy card with an icon instead.
 */
const parkPhotos: Record<string, string> = {
  "ART-ride-slide": `${P}13-thrill-rides.jpg`,
  "PHOTO-ride-01": `${P}02-water-slide-riders.jpg`,
  "ART-ride-wavepool": `${P}14-wave-pool.jpg`,
  "PHOTO-ride-02": `${P}14-wave-pool.jpg`,
  "ART-ride-river": `${P}11-lazy-crazy-river.jpg`,
  "PHOTO-ride-03": `${P}11-lazy-crazy-river.jpg`,
  "ART-ride-raindance": `${P}15-rain-dance.jpg`,
  "PHOTO-ride-04": `${P}15-rain-dance.jpg`,
  "ART-ride-pools": `${P}12-family-rides.jpg`,
  "PHOTO-ride-05": `${P}12-family-rides.jpg`,
  "ART-ride-kids": `${P}10-kids-play-zone.jpg`,
  "PHOTO-ride-06": `${P}10-kids-play-zone.jpg`,
  "ART-ride-vr": `${P}200-dry-12d-theatre.jpg`,
  "PHOTO-ride-07": `${P}200-dry-12d-theatre.jpg`,
  "ART-ride-family": `${P}12-family-rides.jpg`,
  "PHOTO-ride-09": `${P}12-family-rides.jpg`,
  "ART-ride-thrill": `${P}13-thrill-rides.jpg`,
  "PHOTO-ride-10": `${P}13-thrill-rides.jpg`,
  "ART-dining-veg": `${P}40-food-lunch.jpg`,
  "ART-dining-nonveg": `${P}43-food-nonveg.jpg`,
  "ART-dining-china": "/images/food/f_rice.jpg",
  "ART-dining-snacks": `${P}41-food-snacks.jpg`,
  "ART-shop-clothing": `${P}swim-shop.jpg`,
  "ART-shop-toys": `${P}swim-shop.jpg`,
  "ART-shop-souvenirs": `${P}swim-shop.jpg`,
  "PHOTO-gallery-01": `${P}01-castle-entrance-gate.jpg`,
  "PHOTO-gallery-02": `${P}14-wave-pool.jpg`,
  "PHOTO-gallery-03": `${P}11-lazy-crazy-river.jpg`,
  "PHOTO-gallery-04": `${P}15-rain-dance.jpg`,
  "PHOTO-gallery-05": `${P}30-resort-exterior.jpg`,
  "ART-hero-poster": `${P}hero-castle-gate.jpg`,
};

/** URL of the file that fills an image slot, or undefined while the slot is empty. */
export function imageFor(id: string): string | undefined {
  return images[id] ?? parkPhotos[id];
}

export function videoFor(id: string): { mp4?: string; webm?: string } | undefined {
  return videos[id];
}
