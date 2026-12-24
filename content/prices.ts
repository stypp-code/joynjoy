// Day ticket prices. One price list, used everywhere money is shown.
// The same price on weekdays and weekends, online and at the gate.
// While online booking is on, the server sets the prices and components/LivePrices.tsx shows them instead.

export type TicketType = "adult" | "child" | "senior" | "disabled";

export const tickets: {
  id: TicketType;
  label: string;
  price: number;
  note: string;
}[] = [
  { id: "adult", label: "Adult", price: 789, note: "Full-day entry to every open attraction" },
  { id: "child", label: "Child", price: 636, note: "Children under 140 cm" },
  { id: "senior", label: "Senior citizen", price: 636, note: "Bring a valid photo ID with age proof" },
  { id: "disabled", label: "Disabled", price: 636, note: "Full-day entry to every open attraction" },
];

export const priceOf = (id: TicketType) => tickets.find((t) => t.id === id)!.price;

export const ADULT_PRICE = 789;
export const CONCESSION_PRICE = 636;

/** "Rs 789", "Rs 1,00,000": the only money format on the site. */
export function rs(amount: number) {
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

/** The same lines, with the rupee sign, for price cards. */
export function inr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** For the server's amounts, which can have paise. */
export const exactInr = (amount: number) =>
  Number.isInteger(amount) ? inr(amount) : "₹" + amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const samePriceNote = "Same price on weekdays and weekends, online and at the gate.";

// What every ticket includes, and the two paid extras (no prices given).
export const ticketIncludes = [
  "Every open attraction for the day",
  "Life jackets, free at designated areas",
];

export const extras = [
  { title: "Lockers", line: "Lockers available for rent." },
  {
    title: "Prepaid wrist band",
    line: "Pay for food, shopping and lockers with a prepaid wrist band. It carries a nominal refundable security deposit, and the balance is refunded when you return the band.",
  },
];
