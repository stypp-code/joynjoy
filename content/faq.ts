// Questions in three groups. Answers use only facts the park has given.

import { address, fromHonnavar } from "./destinations";
import type { TicketType } from "./prices";

// While online booking is on, no answer names a ticket price: the server's own price is shown below it.
export type Faq = { id: string; group: FaqGroup; q: string; a: string; /** Tickets whose price is shown then. */ prices?: TicketType[] };
export type FaqGroup = "tickets" | "kids" | "lockers";

export const faqGroups: { id: FaqGroup; label: string }[] = [
  { id: "tickets", label: "Tickets" },
  { id: "kids", label: "Visiting with kids" },
  { id: "lockers", label: "Lockers and what to bring" },
];

export const faqs: Faq[] = [
  { id: "price", group: "tickets", q: "How much is a day ticket?", prices: ["adult", "child", "senior", "disabled"], a: process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? "Weekdays and weekends can have their own price. Children under 140 cm, senior citizens and disabled guests have their own tickets." : "Adult ₹789. Child (under 140 cm), senior citizen and disabled ₹636. The same price on weekdays and weekends, online and at the gate." },
  { id: "senior", group: "tickets", q: "What do senior citizens need to bring?", prices: ["senior"], a: process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? "A valid photo ID with age proof, for the senior citizen ticket." : "A valid photo ID with age proof, for the ₹636 senior citizen ticket." },
  { id: "hours", group: "tickets", q: "What are the park timings?", a: "Summer (March to June 15) and winter (October to February): weekdays 10:30 AM to 5:30 PM, weekends and holidays to 6:00 PM. Monsoon (June 16 to September): weekdays 10:30 AM to 5:00 PM, weekends and holidays to 5:30 PM." },
  { id: "open", group: "tickets", q: "Is the park open all year?", a: "Yes. Joy n Joyy is open all year. Only the closing time changes with the season." },
  { id: "where", group: "tickets", q: "Where is Joy n Joyy Water Park?", a: `At Mavinakurva, on the Sharavati river, ${fromHonnavar} in North Kanara, Karnataka. The address is ${address}.` },
  { id: "travel", group: "tickets", q: "How do I get to the park?", a: "By train, go to Honnavar Railway Station, then take the park's shuttle, a taxi or an auto. By car it takes about 3 hours from Shivamogga or Goa, 3.5 hours from Haveri or Hubballi, and 4 hours from Mangaluru." },
  { id: "rain", group: "tickets", q: "What happens if it rains?", a: "Weekends stay open in the rain. On weekdays, gates open when the weather allows. Online tickets can be rescheduled once, free." },
  { id: "reschedule", group: "tickets", q: "Can I change my visit date?", a: "Yes, once and free, until 12 AM on the day before your visit. Pick a new date within 90 days. If the new ticket costs more you pay the difference; if it costs less the difference is not refunded. Open My bookings, choose Reschedule my visit, enter the mobile number you booked with and your new date, then send the request to our team on WhatsApp. A rescheduled booking can't be cancelled." },
  { id: "refund", group: "tickets", q: "Can I cancel and get a refund?", a: "Cancel 48 hours or more before your visit for a 95% refund, or less than 48 hours before for 85%. There is no cancellation on the day of the visit, and no refund if you don't come. Refunds take 4–7 working days and go back to the original payment method." },
  { id: "birthday", group: "tickets", q: "Is there a birthday offer?", a: "Yes: a free ticket in your birth month, when the offer is shown on the website. Book before 8 AM and bring a valid ID." },
  { id: "groups", group: "tickets", q: "Do schools, colleges and companies get group plans?", a: "Yes. Schools and colleges have four plans by group size, and companies have three corporate plans. See Packages, or call +91 97397 77566." },
  { id: "heights", group: "kids", q: "What are the height rules?", a: "Water Slide: 120 cm (4 ft) minimum. Wave Pool: 100 cm minimum; below that with adult supervision. Lazy Crazy River: 100 cm minimum; below that with a life jacket and an adult. Rain Dance and Swimming Pools: no height restriction. Children's Play Area: kids only, up to 120 cm." },
  { id: "child-ticket", group: "kids", q: "Who pays the child price?", prices: ["child"], a: process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? "Children under 140 cm pay the child price." : "Children under 140 cm pay ₹636." },
  { id: "jackets", group: "kids", q: "Are life jackets available?", a: "Yes. Life jackets are free at designated areas." },
  { id: "little", group: "kids", q: "Is there something for very small children?", a: "The Children's Play Area is for kids up to 120 cm. Rain Dance and the Swimming Pools have no height restriction." },
  { id: "kidswear", group: "kids", q: "What should my child wear?", a: "100% nylon or synthetic clothing: T-shirts, shorts, bermudas, capris or swimsuits. Kids' wear is sold in the park shop." },
  { id: "wear", group: "lockers", q: "What can I wear in the water?", a: "100% nylon or synthetic clothing: T-shirts, shorts, bermudas, capris or swimsuits." },
  { id: "notwear", group: "lockers", q: "What is not allowed in the water?", a: "Sarees, salwar kameez, dupattas, jeans, formal trousers, dress shirts, burkhas, shawls, scarves and school uniforms." },
  { id: "food", group: "lockers", q: "Can I bring my own food?", a: "Outside food is not allowed. Inside the park there are two restaurants (veg and non-veg) with local coastal food, Taste of China, and counters for snacks, drinks and ice cream." },
  { id: "lockers", group: "lockers", q: "Are there lockers?", a: "Yes, lockers are available for rent." },
  { id: "band", group: "lockers", q: "What is the wrist band?", a: "A prepaid wrist band you use for purchases and lockers in the park. It has a nominal refundable security deposit, and the balance is refunded when you return it." },
  { id: "parking", group: "lockers", q: "Is there parking?", a: "Yes. Spacious parking for cars and bikes." },
];

export const homeFaqIds = ["price", "hours", "rain", "heights", "wear", "food"];
