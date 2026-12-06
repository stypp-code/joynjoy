// Staff panel sample data. Every row is fake and is shown with a "Sample" label.
// No real names, phone numbers or bookings. Ticket amounts follow the real prices
// (Adult Rs 789; Child, senior citizen and disabled Rs 636) so totals add up.

import { ADULT_PRICE, CONCESSION_PRICE } from "./prices";

export const staffMember = { name: "Sample Staff", role: "Manager" };

export const adminNav = [
  { label: "Dashboard", href: "/admin/dashboard/", icon: "admin-dashboard" },
  { label: "Bookings", href: "/admin/bookings/", icon: "admin-bookings" },
  { label: "Ticket prices", href: "/admin/prices/", icon: "admin-price-tag" },
  { label: "Park calendar", href: "/admin/calendar/", icon: "admin-calendar-cross" },
  { label: "Coupons", href: "/admin/coupons/", icon: "admin-coupon" },
  { label: "Food items", href: "/admin/food/", icon: "admin-fork-knife" },
  { label: "Shop items", href: "/admin/shop/", icon: "admin-bag" },
  { label: "Banners", href: "/admin/banners/", icon: "admin-megaphone" },
  { label: "Enquiries", href: "/admin/enquiries/", icon: "admin-inbox" },
  { label: "Gate check-in", href: "/admin/gate/", icon: "admin-qr-scanner" },
  { label: "Reports", href: "/admin/reports/", icon: "admin-bar-chart" },
  { label: "Settings", href: "/admin/settings/", icon: "admin-gear" },
];

export type BookingStatus = "Paid" | "Pending" | "Failed" | "Cancelled" | "Rescheduled";
export const bookingStatuses: BookingStatus[] = ["Paid", "Pending", "Failed", "Cancelled", "Rescheduled"];

export type AdminBooking = {
  id: string;
  guest: string;
  phone: string;
  date: string; // yyyy-mm-dd
  adult: number;
  child: number;
  senior: number;
  disabled: number;
  extras: string[];
  method: string;
  status: BookingStatus;
};

const b = (
  n: number,
  date: string,
  adult: number,
  child: number,
  status: BookingStatus,
  extras: string[] = [],
  senior = 0,
  disabled = 0,
): AdminBooking => ({
  id: `JNJ-SAMPLE-${1000 + n}`,
  guest: `Sample Guest ${String.fromCharCode(64 + n)}`,
  phone: `+91 00000 000${String(n).padStart(2, "0")}`,
  date,
  adult,
  child,
  senior,
  disabled,
  extras,
  method: status === "Failed" ? "UPI (failed)" : "UPI",
  status,
});

export const adminBookings: AdminBooking[] = [
  b(1, "2026-12-06", 2, 1, "Paid", ["Locker"]),
  b(2, "2026-12-06", 4, 0, "Paid"),
  b(3, "2026-12-06", 1, 1, "Pending"),
  b(4, "2026-12-07", 2, 2, "Paid", ["Locker", "Wrist band"]),
  b(5, "2026-12-08", 1, 0, "Failed"),
  b(6, "2026-12-12", 3, 2, "Paid", ["Lunch: Vegetarian Delights"]),
  b(7, "2026-12-12", 2, 0, "Rescheduled", [], 1),
  b(8, "2026-12-13", 5, 0, "Paid"),
  b(9, "2026-12-13", 1, 0, "Cancelled", [], 0, 1),
  b(10, "2026-12-19", 2, 1, "Paid", ["Branded T-shirt"]),
];

export const ticketCount = (x: AdminBooking) => x.adult + x.child + x.senior + x.disabled;
export const bookingAmount = (x: AdminBooking) => x.adult * ADULT_PRICE + (x.child + x.senior + x.disabled) * CONCESSION_PRICE;
export const ticketSummary = (x: AdminBooking) =>
  [
    x.adult && `${x.adult} Adult`,
    x.child && `${x.child} Child`,
    x.senior && `${x.senior} Senior`,
    x.disabled && `${x.disabled} Disabled`,
  ]
    .filter(Boolean)
    .join(", ");

export const dateLabel = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
};

// Dashboard (all Sample)
export const today = "2026-12-06";
export const lastSevenDays = [
  { day: "Mon 30 Nov", tickets: 64 },
  { day: "Tue 1 Dec", tickets: 58 },
  { day: "Wed 2 Dec", tickets: 71 },
  { day: "Thu 3 Dec", tickets: 66 },
  { day: "Fri 4 Dec", tickets: 90 },
  { day: "Sat 5 Dec", tickets: 158 },
  { day: "Sun 6 Dec", tickets: 142 }, // = todaySold
];

export const priceLog = [
  { when: "1 Dec 2026", who: "Sample Staff", what: "Adult price set to Rs 789" },
  { when: "1 Dec 2026", who: "Sample Staff", what: "Child, senior citizen and disabled set to Rs 636" },
];

export const coupons = [
  { code: "SAMPLE-INAUG", audience: "Inaugural", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 12, on: true },
  { code: "SAMPLE-REGION", audience: "Regional visitors", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 5, on: true },
  { code: "SAMPLE-SCHOOL", audience: "School", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 2, on: true },
  { code: "SAMPLE-COLLEGE", audience: "College", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 0, on: false },
  { code: "SAMPLE-WEEKDAY", audience: "Weekday", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 9, on: true },
  { code: "SAMPLE-BULK", audience: "Bulk booking", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 1, on: false },
  { code: "SAMPLE-CORP", audience: "Corporates", discount: "[XX]%", from: "[DATE]", to: "[DATE]", used: 3, on: true },
];

export const foodGroups = ["Vegetarian", "Non-vegetarian", "Taste of China", "Snacks and drinks"];
export const foodItems = [
  { name: "Sample veg thali", group: "Vegetarian", price: "[YOUR MEAL PRICES]", on: true },
  { name: "Sample chicken rice plate", group: "Non-vegetarian", price: "[YOUR MEAL PRICES]", on: true },
  { name: "Sample noodles", group: "Taste of China", price: "[YOUR MEAL PRICES]", on: true },
  { name: "Sample ice cream cup", group: "Snacks and drinks", price: "[YOUR MEAL PRICES]", on: false },
];

export const shopGroupNames = ["Clothing", "Toys and gifts", "Souvenirs"];
export const shopItems = [
  { name: "Sample branded T-shirt", group: "Clothing", sizes: "S, M, L, XL", price: "[YOUR PRICES]", stock: 40, on: true },
  { name: "Sample cap", group: "Clothing", sizes: "One size", price: "[YOUR PRICES]", stock: 25, on: true },
  { name: "Sample Lycra swimwear", group: "Clothing", sizes: "S, M, L, XL", price: "[YOUR PRICES]", stock: 18, on: true },
  { name: "Sample water float", group: "Toys and gifts", sizes: "None", price: "[YOUR PRICES]", stock: 30, on: true },
  { name: "Sample swim diapers", group: "Toys and gifts", sizes: "S, M", price: "[YOUR PRICES]", stock: 0, on: false },
  { name: "Sample mug", group: "Souvenirs", sizes: "None", price: "[YOUR PRICES]", stock: 22, on: true },
  { name: "Sample keychain", group: "Souvenirs", sizes: "None", price: "[YOUR PRICES]", stock: 60, on: true },
];

export const banners = [
  { id: "b1", text: "Park closed on [DATE]", where: "Announcement bar", from: "[DATE]", to: "[DATE]", on: true },
  { id: "b2", text: "Inaugural offer: [XX]% OFF. [YOUR OFFER DETAILS]", where: "Home strip", from: "[DATE]", to: "[DATE]", on: false },
];

export type EnquiryStatus = "New" | "Called" | "Closed";
export const enquiryTabs = [
  { id: "packages", label: "Package requests" },
  { id: "trips", label: "Custom trips" },
  { id: "bulk", label: "Bulk bookings" },
  { id: "contact", label: "Contact messages" },
  { id: "jobs", label: "Job applications" },
] as const;

export const enquiries: { id: string; tab: (typeof enquiryTabs)[number]["id"]; name: string; phone: string; about: string; received: string; status: EnquiryStatus; message: string }[] = [
  { id: "E-SAMPLE-01", tab: "packages", name: "Sample Guest K", phone: "+91 00000 00011", about: "Time pass: Tide Surfer", received: "6 Dec 2026", status: "New", message: "Sample message: please call about the time pass." },
  { id: "E-SAMPLE-02", tab: "packages", name: "Sample School L", phone: "+91 00000 00012", about: "School group: [GROUP SIZE]", received: "5 Dec 2026", status: "Called", message: "Sample message: school trip in January." },
  { id: "E-SAMPLE-03", tab: "trips", name: "Sample Guest M", phone: "+91 00000 00013", about: "Custom trip: stay and travel", received: "5 Dec 2026", status: "New", message: "Sample message: family of six, two days." },
  { id: "E-SAMPLE-04", tab: "bulk", name: "Sample Company N", phone: "+91 00000 00014", about: "Bulk booking: [GROUP SIZE]", received: "4 Dec 2026", status: "Closed", message: "Sample message: team outing." },
  { id: "E-SAMPLE-05", tab: "contact", name: "Sample Guest O", phone: "+91 00000 00015", about: "Lockers", received: "6 Dec 2026", status: "New", message: "Sample message: are lockers big enough for a bag?" },
  { id: "E-SAMPLE-06", tab: "contact", name: "Sample Guest P", phone: "+91 00000 00016", about: "Rain on weekdays", received: "3 Dec 2026", status: "Called", message: "Sample message: what happens if it rains?" },
];

export const staffList = [
  { name: "Sample Staff", email: "staff1@example.com", role: "Manager" },
  { name: "Sample Staff 2", email: "staff2@example.com", role: "Ticket desk" },
  { name: "Sample Staff 3", email: "staff3@example.com", role: "Gate staff" },
  { name: "Sample Staff 4", email: "staff4@example.com", role: "Food and shop" },
];
export const staffRoles = ["Manager", "Ticket desk", "Gate staff", "Food and shop"];

export const salesByType = [
  { type: "Adult", tickets: 412, price: ADULT_PRICE },
  { type: "Child", tickets: 198, price: CONCESSION_PRICE },
  { type: "Senior citizen", tickets: 36, price: CONCESSION_PRICE },
  { type: "Disabled", tickets: 12, price: CONCESSION_PRICE },
];

// Today's headline numbers (Sample). They match the last bar of the seven-day chart.
export const todayStats = { adult: 98, concession: 44, expected: 168 };
export const todaySold = todayStats.adult + todayStats.concession;
export const todayRevenue = todayStats.adult * ADULT_PRICE + todayStats.concession * CONCESSION_PRICE;
