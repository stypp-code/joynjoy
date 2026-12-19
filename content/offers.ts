// Offers. The park changes these through the season and there are no live coupons,
// so no card names a percentage or dates: each one asks visitors to call.

export type Offer = { id: string; title: string; audience: string; tab: string; hot?: boolean; image: string; description: string; ticket?: boolean };

export const offers: Offer[] = [
  { id: "inaugural", title: "Inaugural Offer", audience: "Everyone", tab: "everyone", hot: true, image: "/assets/tickets/aqua-splash.webp", description: "Ask about the current park-wide offer for your visit.", ticket: true },
  { id: "regional", title: "Regional Visitors", audience: "Visitors from the region", tab: "regional", image: "/assets/attractions/castle-entrance.webp", description: "Visiting from the region? Check which local visitor offers apply." },
  { id: "school", title: "School", audience: "School groups", tab: "schools", image: "/images/photos/10-kids-play-zone.jpg", description: "Discuss entry for your school group with the park team." },
  { id: "college", title: "College", audience: "College groups", tab: "colleges", image: "/images/photos/220-dry-zipline.jpg", description: "Ask about a college outing for your group size and dates." },
  { id: "bulk", title: "Bulk Booking", audience: "Large groups", tab: "bulk", image: "/images/photos/14-wave-pool.jpg", description: "Get a group enquiry started with your headcount and preferred date." },
  { id: "corporate", title: "Corporates", audience: "Companies and teams", tab: "corporate", image: "/images/photos/30-resort-exterior.jpg", description: "Talk to the park about an outing for your company or team." },
  { id: "weekday", title: "Weekday Offers", audience: "Monday to Friday visits", tab: "weekday", image: "/assets/tickets/sunshine.webp", description: "Check the current offer for a Monday to Friday visit.", ticket: true },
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
