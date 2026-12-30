// The eight attractions and the brochure's two ride groups, with the park's height rules. Thrill levels (1 to 5) only drive the
// little thrill meter on the cards.

export type RideTag = "slides" | "pools" | "kids" | "calm" | "waves" | "soon";
export type Audience = "For action fans" | "For little ones" | "For the whole family" | "Calm";
export type HeightBand = "under100" | "100to119" | "120" | "121plus";
export type RideStatus = "yes" | "adult" | "no" | "check" | "ask";

export type Ride = {
  slug: string;
  name: string;
  short: string;
  promise: string;
  /** Left out where the park has not given one. */
  thrill?: 1 | 2 | 3 | 4 | 5;
  height: string;
  age: string;
  audience: Audience;
  tags: RideTag[];
  comingSoon?: boolean;
  /** A ride group from the park brochure, which gives no ride names, heights or ages. */
  askTeam?: boolean;
  art: string;
  photo: string;
  /** What the big photo on the ride's own page shows. */
  photoAlt?: string;
  video: string;
  icon: string;
  /** What the "Can my child ride?" check says for each height band. `why` is the limit, left out where it is already beside the answer. */
  bands: Record<HeightBand, { status: RideStatus; answer: string; why?: string }>;
};

const askTeamBands: Ride["bands"] = {
  under100: { status: "ask", answer: "Ask our team before you ride" },
  "100to119": { status: "ask", answer: "Ask our team before you ride" },
  "120": { status: "ask", answer: "Ask our team before you ride" },
  "121plus": { status: "ask", answer: "Ask our team before you ride" },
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
      under100: { status: "no", answer: "Not yet", why: "From 120 cm (4 ft)" },
      "100to119": { status: "no", answer: "Not yet", why: "From 120 cm (4 ft)" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "adult", answer: "With an adult" },
      "100to119": { status: "yes", answer: "Can ride" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "adult", answer: "With an adult and a life jacket" },
      "100to119": { status: "yes", answer: "Can ride" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "yes", answer: "Can ride" },
      "100to119": { status: "yes", answer: "Can ride" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "yes", answer: "Can ride" },
      "100to119": { status: "yes", answer: "Can ride" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "yes", answer: "Can ride (kids only)" },
      "100to119": { status: "yes", answer: "Can ride (kids only)" },
      "120": { status: "yes", answer: "Can ride (kids only)" },
      "121plus": { status: "no", answer: "Too tall", why: "Up to 120 cm" },
    },
  },
  {
    slug: "family-rides",
    name: "Family Rides",
    short: "Family",
    promise: "Rides to enjoy together as a family.",
    height: "Ask our team",
    age: "Ask our team",
    audience: "For the whole family",
    tags: ["slides"],
    askTeam: true,
    art: "ART-ride-family",
    photo: "PHOTO-ride-09",
    photoAlt: "Two riders splashing down a slide beside the pool",
    video: "VIDEO-ride-09",
    icon: "family",
    bands: askTeamBands,
  },
  {
    slug: "thrill-rides",
    name: "Thrill Rides",
    short: "Thrill",
    promise: "Rides for visitors who love a thrill.",
    height: "Ask our team",
    age: "Ask our team",
    audience: "For action fans",
    tags: ["slides"],
    askTeam: true,
    art: "ART-ride-thrill",
    photo: "PHOTO-ride-10",
    photoAlt: "Tall, colourful slides coming down from the tower",
    video: "VIDEO-ride-10",
    icon: "thrill-bolt",
    bands: askTeamBands,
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
      under100: { status: "adult", answer: "With an adult" },
      "100to119": { status: "yes", answer: "Can ride" },
      "120": { status: "yes", answer: "Can ride" },
      "121plus": { status: "yes", answer: "Can ride" },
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
      under100: { status: "adult", answer: "With an adult" },
      "100to119": { status: "check", answer: "Drive alone from 110 cm, below that with an adult" },
      "120": { status: "yes", answer: "Can drive alone" },
      "121plus": { status: "yes", answer: "Can drive alone" },
    },
  },
];

export const rideBySlug = (slug: string) => rides.find((r) => r.slug === slug);

export const heightBands: { id: HeightBand; label: string }[] = [
  { id: "under100", label: "Under 100 cm" },
  { id: "100to119", label: "100 to 119 cm" },
  { id: "120", label: "120 cm" },
  { id: "121plus", label: "121 cm and taller" },
];

export const heightRules = [
  "Life jackets are free at designated areas.",
  "Questions about a ride? Ask our team: +91\u00a097397\u00a077566.",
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
