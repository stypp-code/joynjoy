// One set of hours (section 9). The "10:00 AM to 6:00 PM" line on one old page is not used.

export const seasons = [
  {
    id: "summer",
    name: "Summer",
    months: "March to June 15",
    weekday: "10:30 AM to 5:30 PM",
    weekend: "10:30 AM to 6:00 PM",
  },
  {
    id: "monsoon",
    name: "Monsoon",
    months: "June 16 to September",
    weekday: "10:30 AM to 5:00 PM",
    weekend: "10:30 AM to 5:30 PM",
  },
  {
    id: "winter",
    name: "Winter",
    months: "October to February",
    weekday: "10:30 AM to 5:30 PM",
    weekend: "10:30 AM to 6:00 PM",
  },
] as const;

// Sample "today" for the strip: a winter weekend.
export const today = {
  hours: "10:30 AM to 6:00 PM",
  label: "Open all year. Today 10:30 AM to 6:00 PM",
  status: "Open now",
  rain: "No rain",
  crowd: "Crowd: moderate",
};

export const rainPolicy = {
  short: "Weekends stay open in the rain. Online tickets can be rescheduled free.",
  lines: [
    "Weekends stay open in the rain.",
    "Weekdays: gates open when weather allows.",
    "Online tickets can be rescheduled free.",
  ],
};

export const refundRule = "[YOUR REFUND RULE]";
