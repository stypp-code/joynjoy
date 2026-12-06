// Packages (section 2). Fast-track, instalments and combo tickets are not confirmed,
// so they are never shown as live prices.

export const timePasses = [
  { id: "wave-rider", name: "Wave Rider", price: 50000, years: 2 },
  { id: "tide-surfer", name: "Tide Surfer", price: 100000, years: 3, best: true },
  { id: "splash-master", name: "Splash Master", price: 200000, years: 5 },
];

export const passRows = [
  { label: "Free entries", value: "[N]" },
  { label: "Fast-track entry", value: "Not confirmed" },
  { label: "Wrist band", value: "[TO CONFIRM]" },
  { label: "Locker", value: "[TO CONFIRM]" },
];

export const schoolTiers = [
  { id: "s50", name: "Up to 50 students", size: "Up to 50" },
  { id: "s100", name: "51 to 100 students", size: "51 to 100" },
  { id: "s250", name: "101 to 250 students", size: "101 to 250" },
  { id: "s250plus", name: "More than 250 students", size: "250+" },
];

export const corporatePackages = [
  { id: "corporate-splash", name: "Corporate Splash", price: 100000 },
  { id: "group-wave", name: "Group Wave", price: 300000, best: true },
  { id: "executive-ride", name: "Executive Ride", price: 500000 },
];

export const associatePlans = [
  { id: "aquaalliance", name: "AquaAlliance Partner" },
  { id: "splash-connect", name: "Splash Connect" },
  { id: "wave-builder", name: "Wave Builder" },
];

export const associateBenefits = ["[BENEFIT 1]", "[BENEFIT 2]", "[BENEFIT 3]", "[BENEFIT 4]"];

export const packageTabs = [
  { id: "passes", label: "Time passes" },
  { id: "schools", label: "Schools and colleges" },
  { id: "corporate", label: "Corporate" },
  { id: "associates", label: "Associates" },
];
