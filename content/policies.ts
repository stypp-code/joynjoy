// Policies hub: each policy with an "In one line" summary, then the park's full text (content/policy-texts.ts).
//
// TODO(confirm with park): joynjoyy.com Terms & Conditions and Refund/Return page say tickets are non-refundable, and FAQ says full refund 24h before; this conflicts with the Cancellation page used here.

import { privacyDate } from "@/lib/privacy-date";
import { ticketPolicy } from "./seasons";
import { policyTexts, type PolicyText } from "./policy-texts";

export type PolicyBlock = { heading?: string; text?: string; list?: string[] };
export type Policy = {
  slug: string;
  title: string;
  oneLine: string;
  /** What search engines show, when the title is too long for them or oneLine states terms that belong on the page only. */
  search?: { title?: string; description: string };
  /** The day from which the text applies, when it is known. */
  effective?: { day: string; label: string };
  text?: PolicyText;
  blocks?: PolicyBlock[];
};

export const policies: Policy[] = [
  {
    slug: "safety-and-hygiene",
    title: "Safety and hygiene",
    oneLine: "Lifeguards at every pool and ride, free life jackets, clean water, and an adult with every child under 12.",
    text: policyTexts["safety-and-hygiene"],
  },
  {
    slug: "rules-and-regulations",
    title: "Rules and regulations",
    oneLine: "One person per ticket, no outside food or alcohol, the right swimwear, and follow the staff at every ride.",
    text: policyTexts["rules-and-regulations"],
  },
  {
    slug: "dress-code",
    title: "Dress code",
    oneLine: "100% nylon or synthetic clothing in the water. No sarees, jeans or uniforms.",
    text: policyTexts["dress-code"],
  },
  {
    slug: "height-requirements",
    title: "Height requirements",
    oneLine: "Every ride has its own height rule, and staff check it at each ride entrance.",
    text: policyTexts["height-requirements"],
  },
  {
    slug: "cancellation-and-refund",
    title: "Cancellation and refund",
    oneLine: "Reschedule once, free. Cancel 48 hours ahead for 95% back, or later for 85%; no cancellation on the visit day.",
    search: { description: "How to reschedule or cancel a Joy n Joyy Water Park booking. Read the park's full cancellation and refund policy." },
    blocks: [
      { heading: ticketPolicy.reschedule.title, list: ticketPolicy.reschedule.lines, text: `How: ${ticketPolicy.reschedule.how}` },
      { heading: ticketPolicy.cancellation.title, list: ticketPolicy.cancellation.lines },
      { heading: ticketPolicy.refund.title, list: ticketPolicy.refund.lines },
      { heading: "Rain", text: "Weekends stay open in the rain; on weekdays, gates open when the weather allows." },
    ],
  },
  {
    slug: "refund-and-return",
    title: "Refund, return, shipping and cancellation",
    oneLine: "Pre-ordered food and collected merchandise are not refunded, faulty items can be exchanged, and nothing is shipped.",
    search: { title: "Refund, return and shipping policy", description: "Read the full refund, return, shipping and cancellation policy of Joy n Joyy Water Park, Honnavar." },
    text: policyTexts["refund-and-return"],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and conditions",
    oneLine: "Up to 20 tickets per online booking, one entry per ticket, photo ID at the gate, and the dress code in the water.",
    text: policyTexts["terms-and-conditions"],
  },
  {
    slug: "privacy",
    title: "Privacy",
    oneLine: "What details the park collects, how they are used and protected, and how to ask for a copy or deletion.",
    effective: privacyDate,
    text: policyTexts["privacy"],
  },
  {
    slug: "environmental-health-and-safety",
    title: "Environmental and occupational health and safety",
    oneLine: "How the park looks after its staff, its visitors and the Sharavati riverside.",
    search: { title: "Environment, health and safety policy", description: "Read the environmental and occupational health and safety policy of Joy n Joyy Water Park, Honnavar." },
    text: policyTexts["environmental-health-and-safety"],
  },
  { slug: "services", title: "Services", oneLine: "Fifteen guest services, from lockers to first aid.", search: { description: "Fifteen guest services at Joy n Joyy Water Park, Honnavar, from ticketing and lockers to first aid and parking." }, blocks: [{ text: "See the full list on the Guest services page." }] },
];

export const policyBySlug = (slug: string) => policies.find((p) => p.slug === slug);
