// The eight attractions. Height limits are the per-ride limits from the brief,
// marked [CONFIRM HEIGHT LIMITS]. Thrill levels (1 to 5) are a design assumption.

export type RideTag = "slides" | "pools" | "kids" | "calm" | "waves" | "soon";
export type Audience = "For action fans" | "For little ones" | "For the whole family" | "Calm";
export type HeightBand = "under100" | "100to119" | "120plus";
export type RideStatus = "yes" | "adult" | "no" | "check";

export type Ride = {
  slug: string;
  name: string;
  short: string;
  promise: string;
  thrill: 1 | 2 | 3 | 4 | 5;
  height: string;
  age: string;
  audience: Audience;
  tags: RideTag[];
  comingSoon?: boolean;
  art: string;
  photo: string;
  video: string;
  icon: string;
  /** what the "Can my child ride?" check says for each height band */
  bands: Record<HeightBand, { status: RideStatus; note: string }>;
};

const UNDER_12 = "Under 12: with an adult";

export const rides: Ride[] = [
  {
    slug: "water-slide",
    name: "Water Slide",
    short: "Slide",
    promise: "Twists, turns and one big splash into the pool below.",
    thrill: 5,
    height: "120 cm minimum",
    age: UNDER_12,
    audience: "For action fans",
    tags: ["slides"],
    art: "ART-ride-slide",
    photo: "PHOTO-ride-01",
    video: "VIDEO-ride-01",
    icon: "water-slide",
    bands: {
      under100: { status: "no", note: "From 120 cm" },
      "100to119": { status: "no", note: "From 120 cm" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "wave-pool",
    name: "Wave Pool",
    short: "Waves",
    promise: "Ride rolling waves or float at the shallow edge.",
    thrill: 3,
    height: "100 cm minimum",
    age: UNDER_12,
    audience: "For the whole family",
    tags: ["waves", "pools"],
    art: "ART-ride-wavepool",
    photo: "PHOTO-ride-02",
    video: "VIDEO-ride-02",
    icon: "wave-pool",
    bands: {
      under100: { status: "no", note: "From 100 cm" },
      "100to119": { status: "adult", note: "Under 12 with an adult" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "lazy-crazy-river",
    name: "Lazy Crazy River",
    short: "River",
    promise: "Drift on a tube along a winding river, with a few surprises.",
    thrill: 2,
    height: "100 cm minimum",
    age: UNDER_12,
    audience: "Calm",
    tags: ["pools", "calm"],
    art: "ART-ride-river",
    photo: "PHOTO-ride-03",
    video: "VIDEO-ride-03",
    icon: "lazy-river",
    bands: {
      under100: { status: "no", note: "From 100 cm" },
      "100to119": { status: "adult", note: "Under 12 with an adult" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "rain-dance",
    name: "Rain Dance",
    short: "Rain dance",
    promise: "Dance to the music under a cool shower.",
    thrill: 2,
    height: "No height limit",
    age: UNDER_12,
    audience: "For the whole family",
    tags: ["waves"],
    art: "ART-ride-raindance",
    photo: "PHOTO-ride-04",
    video: "VIDEO-ride-04",
    icon: "rain-dance",
    bands: {
      under100: { status: "adult", note: "With an adult" },
      "100to119": { status: "adult", note: "Under 12 with an adult" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "swimming-pools",
    name: "Swimming Pools",
    short: "Pools",
    promise: "Shallow ends for kids, deeper water for confident swimmers.",
    thrill: 1,
    height: "No height limit",
    age: "Under 100 cm: floats and an adult",
    audience: "Calm",
    tags: ["pools", "calm"],
    art: "ART-ride-pools",
    photo: "PHOTO-ride-05",
    video: "VIDEO-ride-05",
    icon: "swimming-pool",
    bands: {
      under100: { status: "adult", note: "Floats and an adult" },
      "100to119": { status: "adult", note: "Under 12 with an adult" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "childrens-play-area",
    name: "Children's Play Area",
    short: "Kids",
    promise: "Small slides, climbing frames and water jets for little ones.",
    thrill: 1,
    height: "120 cm maximum",
    age: UNDER_12,
    audience: "For little ones",
    tags: ["kids"],
    art: "ART-ride-kids",
    photo: "PHOTO-ride-06",
    video: "VIDEO-ride-06",
    icon: "kids-play",
    bands: {
      under100: { status: "adult", note: "With an adult" },
      "100to119": { status: "adult", note: "With an adult" },
      "120plus": { status: "no", note: "Up to 120 cm" },
    },
  },
  {
    slug: "virtual-reality-theatre",
    name: "Virtual Reality Theatre",
    short: "VR",
    promise: "A virtual reality show. Opening later.",
    thrill: 3,
    height: "100 cm minimum",
    age: UNDER_12,
    audience: "For action fans",
    tags: ["soon"],
    comingSoon: true,
    art: "ART-ride-vr",
    photo: "PHOTO-ride-07",
    video: "VIDEO-ride-07",
    icon: "vr-headset",
    bands: {
      under100: { status: "no", note: "From 100 cm" },
      "100to119": { status: "yes", note: "Under 12 with an adult" },
      "120plus": { status: "yes", note: "Under 12 with an adult" },
    },
  },
  {
    slug: "dashing-cars",
    name: "Dashing Cars",
    short: "Cars",
    promise: "Bumper cars. Opening later.",
    thrill: 3,
    height: "110 cm to drive alone",
    age: UNDER_12,
    audience: "For the whole family",
    tags: ["soon"],
    comingSoon: true,
    art: "ART-ride-cars",
    photo: "PHOTO-ride-08",
    video: "VIDEO-ride-08",
    icon: "bumper-car",
    bands: {
      under100: { status: "check", note: "Drive alone from 110 cm" },
      "100to119": { status: "check", note: "Drive alone from 110 cm" },
      "120plus": { status: "yes", note: "Can drive alone" },
    },
  },
];

export const rideBySlug = (slug: string) => rides.find((r) => r.slug === slug);

export const heightBands: { id: HeightBand; label: string }[] = [
  { id: "under100", label: "Under 100 cm" },
  { id: "100to119", label: "100 to 119 cm" },
  { id: "120plus", label: "120 cm and taller" },
];

export const statusText: Record<RideStatus, string> = {
  yes: "Can ride",
  adult: "With an adult",
  no: "Not yet",
  check: "Ask at entrance",
};

export const heightRules = [
  "Children under 12 need an adult in every water attraction.",
  "Life jackets are free.",
  "Staff check height at each entrance.",
];

// Home "What are you here for?" cards
export const experiences = [
  { id: "all", label: "All fun", art: "ART-exp-all", tag: null },
  { id: "slides", label: "Slides", art: "ART-exp-slides", tag: "slides" },
  { id: "pools", label: "Pools and river", art: "ART-exp-pools", tag: "pools" },
  { id: "kids", label: "Kids", art: "ART-exp-kids", tag: "kids" },
  { id: "waves", label: "Waves and rain", art: "ART-exp-waves", tag: "waves" },
  { id: "soon", label: "Coming soon", art: "ART-exp-soon", tag: "soon" },
] as const;

// Rides page filters
export const rideFilters = [
  { id: "all", label: "All", tag: null },
  { id: "slides", label: "Slides", tag: "slides" },
  { id: "pools", label: "Pools and river", tag: "pools" },
  { id: "kids", label: "Kids", tag: "kids" },
  { id: "calm", label: "Calm", tag: "calm" },
  { id: "soon", label: "Coming soon", tag: "soon" },
] as const;

export const dressCode = {
  wear: "Nylon or Lycra swimwear.",
  notAllowed: [
    "Sarees",
    "Salwar kameez",
    "Dupattas",
    "Jeans",
    "Formal trousers",
    "Dress shirts",
    "Burkhas",
    "Shawls",
    "Scarves",
    "School uniforms",
  ],
};
