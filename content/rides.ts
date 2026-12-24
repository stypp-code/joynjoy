// The eight attractions, with the park's height rules. Thrill levels (1 to 5) only drive the
// little thrill meter on the cards.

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
  /** What the big photo on the ride's own page shows. */
  photoAlt?: string;
  video: string;
  icon: string;
  /** what the "Can my child ride?" check says for each height band */
  bands: Record<HeightBand, { status: RideStatus; note: string }>;
};


export const rides: Ride[] = [
  {
    slug: "water-slide",
    name: "Water Slide",
    short: "Slide",
    promise: "Twists, turns and one big splash into the pool below.",
    thrill: 5,
    height: "120 cm (4 ft) minimum",
    age: "Riders must be at least 120 cm tall",
    audience: "For action fans",
    tags: ["slides"],
    art: "ART-ride-slide",
    photo: "PHOTO-ride-01",
    photoAlt: "The water slide tower",
    video: "VIDEO-ride-01",
    icon: "water-slide",
    bands: {
      under100: { status: "no", note: "From 120 cm (4 ft)" },
      "100to119": { status: "no", note: "From 120 cm (4 ft)" },
      "120plus": { status: "yes", note: "Can ride" },
    },
  },
  {
    slug: "wave-pool",
    name: "Wave Pool",
    short: "Waves",
    promise: "Ride rolling waves or float at the shallow edge.",
    thrill: 3,
    height: "100 cm minimum",
    age: "Under 100 cm: with adult supervision",
    audience: "For the whole family",
    tags: ["waves", "pools"],
    art: "ART-ride-wavepool",
    photo: "PHOTO-ride-02",
    photoAlt: "Visitors in the wave pool",
    video: "VIDEO-ride-02",
    icon: "wave-pool",
    bands: {
      under100: { status: "adult", note: "With adult supervision" },
      "100to119": { status: "yes", note: "Can ride" },
      "120plus": { status: "yes", note: "Can ride" },
    },
  },
  {
    slug: "lazy-crazy-river",
    name: "Lazy Crazy River",
    short: "River",
    promise: "Drift on a tube along a winding river, with a few surprises.",
    thrill: 2,
    height: "100 cm minimum",
    age: "Under 100 cm: with a life jacket and an adult",
    audience: "Calm",
    tags: ["pools", "calm"],
    art: "ART-ride-river",
    photo: "PHOTO-ride-03",
    photoAlt: "Rings floating down the lazy river",
    video: "VIDEO-ride-03",
    icon: "lazy-river",
    bands: {
      under100: { status: "adult", note: "With a life jacket and an adult" },
      "100to119": { status: "yes", note: "Can ride" },
      "120plus": { status: "yes", note: "Can ride" },
    },
  },
  {
    slug: "rain-dance",
    name: "Rain Dance",
    short: "Rain dance",
    promise: "Dance to the music under a cool shower.",
    thrill: 2,
    height: "No height restriction",
    age: "Everyone",
    audience: "For the whole family",
    tags: ["waves"],
    art: "ART-ride-raindance",
    photo: "PHOTO-ride-04",
    photoAlt: "People dancing under the rain dance showers",
    video: "VIDEO-ride-04",
    icon: "rain-dance",
    bands: {
      under100: { status: "yes", note: "No height restriction" },
      "100to119": { status: "yes", note: "No height restriction" },
      "120plus": { status: "yes", note: "No height restriction" },
    },
  },
  {
    slug: "swimming-pools",
    name: "Swimming Pools",
    short: "Pools",
    promise: "Shallow ends for kids, deeper water for confident swimmers.",
    thrill: 1,
    height: "No height restriction",
    age: "Everyone",
    audience: "Calm",
    tags: ["pools", "calm"],
    art: "ART-ride-pools",
    photo: "PHOTO-ride-05",
    photoAlt: "The pool in front of the water slides",
    video: "VIDEO-ride-05",
    icon: "swimming-pool",
    bands: {
      under100: { status: "yes", note: "No height restriction" },
      "100to119": { status: "yes", note: "No height restriction" },
      "120plus": { status: "yes", note: "No height restriction" },
    },
  },
  {
    slug: "childrens-play-area",
    name: "Children's Play Area",
    short: "Kids",
    promise: "Small slides, climbing frames and water jets for little ones.",
    thrill: 1,
    height: "120 cm maximum",
    age: "Kids only",
    audience: "For little ones",
    tags: ["kids"],
    art: "ART-ride-kids",
    photo: "PHOTO-ride-06",
    photoAlt: "Small slides and climbing frames in the kids' play area",
    video: "VIDEO-ride-06",
    icon: "kids-play",
    bands: {
      under100: { status: "yes", note: "Kids only" },
      "100to119": { status: "yes", note: "Kids only" },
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
    age: "Under 100 cm: with an adult",
    audience: "For action fans",
    tags: ["soon"],
    comingSoon: true,
    art: "ART-ride-vr",
    photo: "PHOTO-ride-07",
    video: "VIDEO-ride-07",
    icon: "vr-headset",
    bands: {
      under100: { status: "adult", note: "With an adult" },
      "100to119": { status: "yes", note: "Can ride" },
      "120plus": { status: "yes", note: "Can ride" },
    },
  },
  {
    slug: "dashing-cars",
    name: "Dashing Cars",
    short: "Cars",
    promise: "Bumper cars. Opening later.",
    thrill: 3,
    height: "110 cm to drive alone",
    age: "Under 110 cm: ride with an adult",
    audience: "For the whole family",
    tags: ["soon"],
    comingSoon: true,
    art: "ART-ride-cars",
    photo: "PHOTO-ride-08",
    video: "VIDEO-ride-08",
    icon: "bumper-car",
    bands: {
      under100: { status: "adult", note: "Ride with an adult" },
      "100to119": { status: "check", note: "Drive alone from 110 cm; below that ride with an adult" },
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
  check: "Depends on height",
};

export const heightRules = [
  "Life jackets are free at designated areas.",
  "Questions about a ride? Ask our team: +91 97397 77566.",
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
  wear: "100% nylon or synthetic clothing: T-shirts, shorts, bermudas, capris or swimsuits.",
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
