// Twenty questions in three groups. Answers use only facts from the brief;
// anything the park has not confirmed stays in square brackets.

export type Faq = { id: string; group: FaqGroup; q: string; a: string };
export type FaqGroup = "tickets" | "kids" | "lockers";

export const faqGroups: { id: FaqGroup; label: string }[] = [
  { id: "tickets", label: "Tickets" },
  { id: "kids", label: "Visiting with kids" },
  { id: "lockers", label: "Lockers and what to bring" },
];

export const faqs: Faq[] = [
  { id: "price", group: "tickets", q: "How much is a day ticket?", a: "Adult Rs 789. Child, senior citizen and disabled Rs 636. The same prices apply online and at the gate." },
  { id: "hours", group: "tickets", q: "What are the park timings?", a: "Summer (March to June 15) and winter (October to February): weekdays 10:30 AM to 5:30 PM, weekends to 6:00 PM. Monsoon (June 16 to September): weekdays 10:30 AM to 5:00 PM, weekends to 5:30 PM." },
  { id: "open", group: "tickets", q: "Is the park open all year?", a: "Yes. Joy n Joyy is open all year. Only the closing time changes with the season." },
  { id: "rain", group: "tickets", q: "What happens if it rains?", a: "Weekends stay open in the rain. On weekdays, gates open when the weather allows. Online tickets can be rescheduled free." },
  { id: "reschedule", group: "tickets", q: "Can I change my visit date?", a: "Yes. Open My bookings, choose the booking and tap Reschedule. Online tickets can be rescheduled free." },
  { id: "refund", group: "tickets", q: "Can I cancel and get a refund?", a: "[YOUR REFUND RULE]" },
  { id: "groups", group: "tickets", q: "Do schools, colleges and companies get group rates?", a: "Yes. Schools and colleges have four tiers by group size, and there are three corporate packages. See Packages, or ask us on WhatsApp." },
  { id: "heights", group: "kids", q: "What are the height limits?", a: "Water Slide 120 cm minimum. Lazy Crazy River and Wave Pool 100 cm minimum. Rain Dance and Swimming Pools have no limit. Children's Play Area 120 cm maximum. [CONFIRM HEIGHT LIMITS]" },
  { id: "adult", group: "kids", q: "Does my child need an adult with them?", a: "Yes. Children under 12 need an adult in every water attraction." },
  { id: "jackets", group: "kids", q: "Are life jackets available?", a: "Yes, and they are free." },
  { id: "check", group: "kids", q: "Who checks my child's height?", a: "Staff check height at the entrance of each attraction." },
  { id: "little", group: "kids", q: "Is there something for very small children?", a: "The Children's Play Area is made for little ones up to 120 cm. In the swimming pools, children under 100 cm use floats and stay with an adult." },
  { id: "toddlers", group: "kids", q: "Can toddlers go in the pool?", a: "Yes. Swimming Pools have no height limit. Under 100 cm, a child needs floats and an adult." },
  { id: "kidswear", group: "kids", q: "What should my child wear?", a: "Nylon or Lycra swimwear. Swim diapers are sold in the park shop." },
  { id: "wear", group: "lockers", q: "What can I wear in the water?", a: "Nylon or Lycra swimwear." },
  { id: "notwear", group: "lockers", q: "What is not allowed in the water?", a: "Sarees, salwar kameez, dupattas, jeans, formal trousers, dress shirts, burkhas, shawls, scarves and school uniforms." },
  { id: "food", group: "lockers", q: "Can I bring my own food?", a: "Outside food is not allowed. Inside the park you can eat at four dining spots: Vegetarian Delights, Non-Vegetarian Feasts, Taste of China, and Snacks Beverages and Ice Cream." },
  { id: "lockers", group: "lockers", q: "Are there lockers and showers?", a: "Yes. Lockers, changing rooms and showers are inside the park. Locker price: [YOUR PRICES]." },
  { id: "band", group: "lockers", q: "What is the wrist band?", a: "The park runs a wrist band facility for guests. Price and how it works: [YOUR PRICES]." },
  { id: "parking", group: "lockers", q: "Is parking free?", a: "Yes, parking is free." },
];

export const homeFaqIds = ["price", "hours", "rain", "heights", "wear", "food"];
