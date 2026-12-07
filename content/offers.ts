// Offers. The park changes these through the season and there are no live coupons,
// so no card names a percentage or dates: each one asks visitors to call.

export type Offer = { id: string; title: string; audience: string; tab: string; hot?: boolean };

export const offers: Offer[] = [
  { id: "inaugural", title: "Inaugural Offer", audience: "Everyone", tab: "everyone", hot: true },
  { id: "regional", title: "Regional Visitors", audience: "Visitors from the region", tab: "regional" },
  { id: "school", title: "School", audience: "School groups", tab: "schools" },
  { id: "college", title: "College", audience: "College groups", tab: "colleges" },
  { id: "bulk", title: "Bulk Booking", audience: "Large groups", tab: "bulk" },
  { id: "corporate", title: "Corporates", audience: "Companies and teams", tab: "corporate" },
  { id: "weekday", title: "Weekday Offers", audience: "Monday to Friday visits", tab: "weekday" },
];

export const offerLine = "Ask our team about the current deal";
export const offersNote =
  "Offers change through the season. There are no live coupons right now. Call +91 97397 77566 for today's best deal.";

export const birthdayOffer = {
  title: "Birthday month free ticket",
  lines: [
    "A free ticket in your birth month, when the offer is shown on the website.",
    "Book before 8 AM on the day.",
    "Bring a valid ID.",
  ],
};

export const offerTabs = [
  { id: "all", label: "All" },
  { id: "everyone", label: "Inaugural" },
  { id: "regional", label: "Regional" },
  { id: "schools", label: "School" },
  { id: "colleges", label: "College" },
  { id: "bulk", label: "Bulk booking" },
  { id: "corporate", label: "Corporates" },
  { id: "weekday", label: "Weekday" },
];
