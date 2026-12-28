// Fifteen guest services, each with an icon and one line.

import type { TicketType } from "./prices";

export const services: { name: string; icon: string; line: string; /** Shown from the server while online booking is on. */ prices?: TicketType[] }[] = [
  { name: "Ticketing and Information", icon: "ticket", line: "Buy tickets and ask anything at the main gate." },
  { name: "Wrist Band Facility", icon: "wrist-band", line: "A prepaid wrist band for purchases and lockers, with a refundable deposit." },
  { name: "Changing Rooms and Showers", icon: "shower", line: "Change, rinse off and freshen up before you leave." },
  { name: "Food and Beverage", icon: "veg-plate", line: "Two restaurants, Taste of China, and snacks. Outside food is not allowed." },
  { name: "Medical and First Aid", icon: "first-aid", line: "First aid inside the park." },
  { name: "Guest Assistance", icon: "help-ring", line: "Lost something or someone? Our team will help." },
  { name: "Photo and Video", icon: "camera", line: "Ask about photos of your day at the park." },
  { name: "Retail and Souvenir", icon: "bag", line: "Swimwear, toys and souvenirs. Order online, collect here." },
  { name: "VIP and Group", icon: "vip-star", line: "Help for schools, colleges, companies and large groups." },
  { name: "Entertainment and Events", icon: "music-note", line: "Music at the rain dance. Ask our team: +91\u00a097397\u00a077566 about events." },
  { name: "Transportation and Parking", icon: "parking", line: "Spacious parking for cars and bikes, and the park shuttle from Honnavar station." },
  { name: "Wi-Fi and Connectivity", icon: "wifi", line: "Stay connected while you wait for your group." },
  { name: "Accessibility", icon: "wheelchair", prices: ["disabled"], line: process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? "Disabled guests have their own ticket. Ask us for help on arrival." : "Disabled guests pay ₹636. Ask us for help on arrival." },
  { name: "Booking and Reservations", icon: "calendar", line: "Book online, and reschedule once, free." },
  { name: "Help and Support", icon: "chat", line: "Call or WhatsApp +91\u00a097397\u00a077566." },
];
