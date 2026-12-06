// Policies hub: ten policies, each with an "In one line" summary.
// Where the brief gives facts they are used; the rest stays as a placeholder for the park.

export type PolicyBlock = { heading?: string; text?: string; list?: string[]; placeholder?: boolean };
export type Policy = { slug: string; title: string; oneLine: string; blocks: PolicyBlock[] };

const supply = (what: string): PolicyBlock => ({ text: `[${what}: park to supply]`, placeholder: true });

export const policies: Policy[] = [
  {
    slug: "safety-and-hygiene",
    title: "Safety and hygiene",
    oneLine: "Follow the lifeguards, keep children under 12 with an adult, and shower before you swim.",
    blocks: [
      { heading: "In the water", list: ["Children under 12 need an adult in every water attraction.", "Life jackets are free. Ask at any attraction.", "Staff check height at each entrance."] },
      { heading: "Hygiene", list: ["Wear nylon or Lycra swimwear in the water.", "Use the changing rooms and showers inside the park."] },
      supply("SAFETY AND HYGIENE POLICY TEXT"),
    ],
  },
  {
    slug: "rules-and-regulations",
    title: "Rules and regulations",
    oneLine: "No outside food, swimwear in the water, and staff decisions at each ride are final.",
    blocks: [
      { list: ["Outside food is not allowed.", "Nylon or Lycra swimwear only in the water.", "Follow height limits at each attraction."] },
      supply("RULES AND REGULATIONS TEXT"),
    ],
  },
  {
    slug: "dress-code",
    title: "Dress code",
    oneLine: "Nylon or Lycra swimwear in the water. No sarees, jeans or uniforms.",
    blocks: [
      { heading: "Allowed in the water", list: ["Nylon swimwear", "Lycra swimwear"] },
      { heading: "Not allowed in the water", list: ["Sarees", "Salwar kameez", "Dupattas", "Jeans", "Formal trousers", "Dress shirts", "Burkhas", "Shawls", "Scarves", "School uniforms"] },
      { text: "Swimwear is sold in the park shop if you forget yours." },
    ],
  },
  {
    slug: "height-requirements",
    title: "Height requirements",
    oneLine: "Every ride has its own height limit. Staff check height at each entrance.",
    blocks: [
      { list: ["Water Slide: 120 cm minimum", "Lazy Crazy River: 100 cm minimum", "Wave Pool: 100 cm minimum", "Rain Dance: no limit", "Children's Play Area: 120 cm maximum", "Dashing Cars: 110 cm to drive alone", "Virtual Reality Theatre: 100 cm minimum", "Swimming Pools: no limit (under 100 cm: floats and an adult)"] },
      { text: "Children under 12 need an adult in every water attraction. Life jackets are free." },
      { text: "[CONFIRM HEIGHT LIMITS]", placeholder: true },
    ],
  },
  {
    slug: "cancellation-and-refund",
    title: "Cancellation and refund",
    oneLine: "[YOUR REFUND RULE]",
    blocks: [
      { heading: "Refund", text: "[YOUR REFUND RULE]", placeholder: true },
      { heading: "Rain", text: "Online tickets can be rescheduled free. Weekends stay open in the rain; on weekdays, gates open when weather allows." },
    ],
  },
  {
    slug: "food-and-merchandise",
    title: "Refund, return and shipping for food and merchandise",
    oneLine: "Shop orders are collected at the park. There is no home delivery.",
    blocks: [
      { list: ["Order online, collect at the park.", "There is no home delivery."] },
      supply("RETURN AND REFUND RULE FOR FOOD AND SHOP ORDERS"),
    ],
  },
  { slug: "terms-and-conditions", title: "Terms and conditions", oneLine: "[ONE-LINE SUMMARY: park to supply]", blocks: [supply("TERMS AND CONDITIONS")] },
  { slug: "privacy", title: "Privacy", oneLine: "[ONE-LINE SUMMARY: park to supply]", blocks: [supply("PRIVACY POLICY")] },
  {
    slug: "environmental-health-and-safety",
    title: "Environmental and occupational health and safety",
    oneLine: "[ONE-LINE SUMMARY: park to supply]",
    blocks: [supply("ENVIRONMENTAL AND OCCUPATIONAL HEALTH AND SAFETY POLICY")],
  },
  { slug: "services", title: "Services", oneLine: "Fifteen guest services, from lockers to first aid.", blocks: [{ text: "See the full list on the Guest services page." }, supply("SERVICES POLICY TEXT")] },
];

export const policyBySlug = (slug: string) => policies.find((p) => p.slug === slug);
