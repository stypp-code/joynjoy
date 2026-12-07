// Packages: time-sharing plans, corporate plans, schools and colleges, and partners.

/** Every time-sharing and corporate plan includes these. */
export const timeShareBenefits = [
  "Fast-track entry: skip the lines",
  "Special discounts on food and merchandise",
  "Free entry wrist band",
  "Free locker",
];

/** Every time-sharing plan has a one-time, non-refundable deposit. */
export const timePasses = [
  { id: "wave-rider", name: "Wave Rider", price: 50000, years: 2, entries: "60/30*" },
  { id: "tide-surfer", name: "Tide Surfer", price: 100000, years: 3, entries: "125 & 65*", best: true },
  { id: "splash-master", name: "Splash Master", price: 200000, years: 5, entries: "260/140*" },
];
export const timeShareFootnote = "*Each plan consists of special offers and packages designed specifically for you.";

/** Corporate plans: a refundable deposit, with the same benefits as time-sharing. */
export const corporatePackages = [
  { id: "corporate-splash", name: "Corporate Splash", price: 100000, people: "Up to 100 employees", years: 2, entries: "30" },
  { id: "group-wave", name: "Group Wave", price: 300000, people: "101–200 employees", years: 4, entries: "160", best: true },
  { id: "executive-ride", name: "Executive Ride", price: 500000, people: "200+ employees", years: 5, entries: "320" },
];

export const schoolBenefits = ["Special discounts on food and merchandise", "Free entry wrist band"];
export const schoolTiers = [
  { id: "student-splash", name: "Student Splash", size: "Up to 50 students", validity: "4 months" },
  { id: "campus-wave", name: "Campus Wave", size: "51–100 students", validity: "4 months" },
  { id: "academic-adventure", name: "Academic Adventure", size: "101–250 students", validity: "8 months" },
  { id: "aqua-affair", name: "Aqua Affair", size: "250+ students", validity: "8 months" },
];

export const associatePlans = [
  {
    id: "aquaalliance-partner",
    name: "AquaAlliance Partner",
    kind: "Partner plan",
    for: "For resorts and hospitality",
    line: "A collaboration plan for promoters and managers in the service industry to offer water park days to their guests.",
  },
  {
    id: "splash-connect",
    name: "Splash Connect",
    kind: "Rewards plan",
    for: "For the service industry",
    line: "A rewards-based programme for the service industry to promote the park to their clients.",
  },
  {
    id: "wave-builder",
    name: "Wave Builder",
    kind: "Operator plan",
    for: "For tour operators",
    line: "For tour operators who want to add Joy n Joyy to their travel itineraries and destination packages.",
  },
];
export const associateBenefits = [
  "Bulk discounts",
  "Co-branded marketing",
  "Priority group booking",
  "VIP cabanas and premium areas for resort guests",
];

export const packageTabs = [
  { id: "passes", label: "Time-sharing" },
  { id: "corporate", label: "Corporate" },
  { id: "schools", label: "Schools and colleges" },
  { id: "associates", label: "Partners" },
];
