// Day ticket prices (section 9). One price list, used everywhere money is shown.

export type TicketType = "adult" | "child" | "senior" | "disabled";

export const tickets: {
  id: TicketType;
  label: string;
  price: number;
  note: string;
}[] = [
  { id: "adult", label: "Adult", price: 789, note: "Full-day entry to every open attraction" },
  { id: "child", label: "Child", price: 636, note: "Full-day entry to every open attraction" },
  {
    id: "senior",
    label: "Senior citizen",
    price: 636,
    note: "Full-day entry. Carry a valid photo ID",
  },
  { id: "disabled", label: "Disabled", price: 636, note: "Full-day entry. Carry a valid photo ID" },
];

export const priceOf = (id: TicketType) => tickets.find((t) => t.id === id)!.price;

export const ADULT_PRICE = 789;
export const CONCESSION_PRICE = 636;

/** "Rs 789", "Rs 1,00,000": the only money format on the site. */
export function rs(amount: number) {
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

// What every ticket includes. Life jackets are free (brief). The rest is marked.
export const ticketIncludes = [
  "Every open attraction for the day",
  "Free life jacket",
  "Lockers and wrist band: [YOUR PRICES]",
];
