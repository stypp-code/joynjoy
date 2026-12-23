// Park hours by season. Open all year; only the closing time changes.

export const seasons = [
  { id: "summer", name: "Summer", months: "Mar – Jun 15", weekday: "10:30 AM – 5:30 PM", weekend: "10:30 AM – 6:00 PM" },
  { id: "monsoon", name: "Monsoon", months: "Jun 16 – Sep", weekday: "10:30 AM – 5:00 PM", weekend: "10:30 AM – 5:30 PM" },
  { id: "winter", name: "Winter", months: "Oct – Feb", weekday: "10:30 AM – 5:30 PM", weekend: "10:30 AM – 6:00 PM" },
] as const;

export const rainPolicy = {
  short: "Weekends stay open in the rain. Online tickets can be rescheduled (see the reschedule rules).",
  lines: [
    "Weekends stay open in the rain.",
    "Weekdays: gates open when the weather allows.",
    "Online tickets can be rescheduled once, free, up to 12 AM the day before your visit.",
  ],
};

// TODO(confirm with park): joynjoyy.com Terms & Conditions and Refund/Return page say tickets are non-refundable, and FAQ says full refund 24h before; this conflicts with the Cancellation page used here.
export const ticketPolicy = {
  reschedule: {
    title: "Reschedule",
    lines: [
      "Free, with one change per booking.",
      "Up to 12 AM on the day before your visit.",
      "Pick a new date within 90 days.",
      "If the new ticket costs more, pay the difference. If it costs less, the difference is not refunded.",
      "A rescheduled booking can't be cancelled.",
    ],
    how: "Open My bookings, choose Reschedule my visit, enter the mobile number you booked with and your new date, then send the request to our team on WhatsApp.",
  },
  cancellation: {
    title: "Cancellation",
    lines: [
      "48 hours or more before your visit: 95% refund.",
      "Less than 48 hours before your visit: 85% refund.",
      "No cancellation on the day of the visit.",
      "No refund if you don't come.",
    ],
  },
  refund: {
    title: "Refunds",
    lines: ["Refunds take 4–7 working days.", "They go back to the original payment method."],
  },
};

/** One-line summary for small spaces. */
export const refundRule = "95% refund up to 48 hours before your visit, 85% after that; no cancellation on the visit day.";
