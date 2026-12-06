// Offer cards by audience. Every number and term stays a placeholder until the park sets them.

export type Offer = {
  id: string;
  title: string;
  audience: string;
  tab: string;
  percent: string;
  term: string;
  dates: string;
  hot?: boolean;
};

export const offers: Offer[] = [
  { id: "inaugural", title: "Inaugural Offer", audience: "Everyone", tab: "everyone", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]", hot: true },
  { id: "regional", title: "Regional Visitors", audience: "Visitors from North Kanara", tab: "regional", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
  { id: "school", title: "School groups", audience: "Schools", tab: "schools", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
  { id: "college", title: "College groups", audience: "Colleges", tab: "colleges", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
  { id: "weekday", title: "Weekday Offers", audience: "Monday to Friday visits", tab: "weekday", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
  { id: "bulk", title: "Bulk Booking", audience: "Large groups", tab: "bulk", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
  { id: "corporate", title: "Corporates", audience: "Companies", tab: "corporate", percent: "[XX]%", term: "[YOUR OFFER DETAILS]", dates: "[DATES]" },
];

export const offerTabs = [
  { id: "all", label: "All" },
  { id: "everyone", label: "Inaugural" },
  { id: "regional", label: "Regional" },
  { id: "schools", label: "Schools" },
  { id: "colleges", label: "Colleges" },
  { id: "weekday", label: "Weekday" },
  { id: "bulk", label: "Bulk booking" },
  { id: "corporate", label: "Corporates" },
];
