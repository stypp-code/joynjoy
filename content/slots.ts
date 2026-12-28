// Every picture, icon and video slot on the site (section 8).
// A file in public/assets/<folder>/<ID>.<ext> fills the slot with the same ID.

export type SlotKind = "icon" | "art" | "photo" | "video";
export type SlotDef = { id: string; kind: SlotKind; w: number; h: number; where: string; note?: string };

const iconSets: Record<string, string[]> = {
  "A. Actions": ["ticket", "calendar", "clock", "phone", "chat", "globe", "map-pin", "search", "user", "bag", "gift-tag", "share"],
  "B. Park services": ["locker", "wrist-band", "shower", "first-aid", "wifi", "wheelchair", "camera", "vip-star", "music-note", "help-ring", "parking", "shuttle-bus"],
  "C. Rides": ["water-slide", "wave-pool", "lazy-river", "rain-dance", "swimming-pool", "kids-play", "vr-headset", "bumper-car", "lifeguard-buoy", "thrill-bolt", "height-ruler", "swimsuit"],
  "D. Food, shop, audience": ["veg-plate", "chicken-leg", "noodle-bowl", "ice-cream", "cold-drink", "t-shirt", "cap", "float-toy", "mug", "family", "graduation-cap", "briefcase"],
  "E. Trip and status": ["bus", "train", "car", "rain-cloud", "sun", "crowd", "open-sign", "closed-sign", "palm-tree", "river-wave", "check-badge", "qr-code"],
  "F. Admin": ["admin-dashboard", "admin-bookings", "admin-price-tag", "admin-calendar-cross", "admin-coupon", "admin-fork-knife", "admin-bag", "admin-megaphone", "admin-inbox", "admin-qr-scanner", "admin-bar-chart", "admin-gear"],
};

export const iconSetList = Object.entries(iconSets);

const icons: SlotDef[] = iconSetList.flatMap(([set, names]) =>
  names.map((n) => ({ id: `ICON-${n}`, kind: "icon" as const, w: 96, h: 96, where: `Icon set ${set}` })),
);

const n2 = (n: number) => String(n).padStart(2, "0");
const range = (count: number) => Array.from({ length: count }, (_, i) => n2(i + 1));

const art: SlotDef[] = [
  { id: "ART-hero-poster", kind: "art", w: 1920, h: 1080, where: "Home hero while video loads" },
  { id: "ART-logo", kind: "art", w: 360, h: 120, where: "Header and footer logo (until then a text wordmark shows)" },
  ...["all", "slides", "pools", "kids", "waves", "soon"].map((s) => ({ id: `ART-exp-${s}`, kind: "art" as const, w: 460, h: 280, where: "Home experience card" })),
  ...["slide", "wavepool", "river", "raindance", "pools", "kids", "vr", "cars", "family", "thrill"].map((s) => ({ id: `ART-ride-${s}`, kind: "art" as const, w: 800, h: 600, where: "Ride cards" })),
  ...["veg", "nonveg", "china", "snacks"].map((s) => ({ id: `ART-dining-${s}`, kind: "art" as const, w: 640, h: 400, where: "Dining card" })),
  ...["clothing", "toys", "souvenirs"].map((s) => ({ id: `ART-shop-${s}`, kind: "art" as const, w: 640, h: 400, where: "Shop card" })),
  ...["family", "campus", "corporate"].map((s) => ({ id: `ART-joy-${s}`, kind: "art" as const, w: 640, h: 480, where: "Choose your joy card" })),
  ...range(5).map((n) => ({ id: `ART-reel-poster-${n}`, kind: "art" as const, w: 540, h: 960, where: "Reel tile poster" })),
  { id: "ART-empty-offers", kind: "art", w: 600, h: 400, where: "Offers empty state" },
  { id: "ART-payment-failed", kind: "art", w: 600, h: 400, where: "Payment failed screen" },
  { id: "ART-confirmed", kind: "art", w: 600, h: 400, where: "Booking confirmation" },
  { id: "ART-404", kind: "art", w: 600, h: 400, where: "Page not found" },
  { id: "ART-park-map", kind: "art", w: 1280, h: 640, where: "In-park map (home, Plan your visit, Park map)" },
  { id: "ART-route-map", kind: "art", w: 1280, h: 560, where: "Getting here map", note: "Use a real map export, not generated art" },
  { id: "ART-qr-sample", kind: "art", w: 320, h: 320, where: "QR ticket (generated per booking once payment is live)" },
];

const photos: SlotDef[] = [
  ...range(10).map((n) => ({ id: `PHOTO-dest-${n}`, kind: "photo" as const, w: 640, h: 400, where: "Nearby destination card" })),
  ...range(10).map((n) => ({ id: `PHOTO-ride-${n}`, kind: "photo" as const, w: 800, h: 600, where: "Ride detail page" })),
  ...range(6).map((n) => ({ id: `PHOTO-team-${n}`, kind: "photo" as const, w: 480, h: 480, where: "About: team card" })),
  ...range(6).map((n) => ({ id: `PHOTO-guest-${n}`, kind: "photo" as const, w: 160, h: 160, where: "Visitor quote card" })),
  ...range(5).map((n) => ({ id: `PHOTO-gallery-${n}`, kind: "photo" as const, w: 800, h: 600, where: "About: photo gallery" })),
];

const videos: SlotDef[] = [
  { id: "VIDEO-hero-desktop", kind: "video", w: 1920, h: 1080, where: "Home hero, full bleed", note: "16:9, 8 to 12 s, muted loop, MP4 and WebM, under 6 MB" },
  { id: "VIDEO-hero-phone", kind: "video", w: 1080, h: 1920, where: "Home hero on a phone", note: "9:16, same clip re-framed, under 4 MB" },
  ...range(5).map((n) => ({ id: `VIDEO-reel-${n}`, kind: "video" as const, w: 1080, h: 1920, where: "See the fun row, Visitor stories", note: "9:16, 6 to 15 s" })),
  ...range(10).map((n) => ({ id: `VIDEO-ride-${n}`, kind: "video" as const, w: 1280, h: 720, where: "Ride detail page", note: "16:9, 10 to 20 s, first-person view" })),
];

export const allSlots: SlotDef[] = [...icons, ...art, ...photos, ...videos];

const byId = new Map(allSlots.map((s) => [s.id, s]));

export function slotDef(id: string): SlotDef {
  return byId.get(id) ?? { id, kind: id.startsWith("PHOTO") ? "photo" : "art", w: 800, h: 600, where: "" };
}
