// Facts copied exactly from the brief (section 9). Change them here only.

export const site = {
  name: "Joy n Joyy Water Park",
  short: "Joy n Joyy",
  tagline: "Ride the Wave of Excitement!",
  address:
    "Door No 75, Angadihitlu, PO Mavinakurva, Honnavara, North Kanara, Karnataka 581335",
  phone: "+91 97397 77566",
  phoneHref: "tel:+919739777566",
  whatsappHref: "https://wa.me/919739777566",
  phones: [
    { label: "+91 97397 77566", href: "tel:+919739777566", note: "Phone and WhatsApp" },
    { label: "+91 63668 69961", href: "tel:+916366869961" },
    { label: "+91 63668 69958", href: "tel:+916366869958" },
  ],
  email: "joynjoyy2024@gmail.com",
  emailHref: "mailto:joynjoyy2024@gmail.com",
  company: "Atharva Adventures and Resorts Pvt. Ltd.",
  venture: "A venture of Atharva Adventures and Resorts Pvt. Ltd.",
  social: [
    {
      label: "Instagram",
      handle: "joynjoyywaterpark",
      href: "https://www.instagram.com/joynjoyywaterpark/",
    },
    {
      label: "YouTube",
      handle: "@JoynjoyyWaterpark",
      href: "https://www.youtube.com/@JoynjoyyWaterpark",
    },
    {
      label: "Facebook",
      handle: "Joy n Joyy Water Park",
      href: "https://www.facebook.com/profile.php?id=61573875244052",
    },
  ],
} as const;

export type NavItem = { label: string; href: string; match?: string[] };

/** The floating header, from 1024px up: the hero frame's five links, then Login and Book Tickets. */
export const headerNav: NavItem[] = [
  { label: "Tickets", href: "/tickets/", match: ["/tickets", "/book"] },
  { label: "Rides", href: "/rides/" },
  { label: "Offers", href: "/offers/", match: ["/offers", "/packages"] },
  { label: "Food", href: "/food-and-shop/" },
  { label: "Plan your visit", href: "/plan-your-visit/", match: ["/plan-your-visit", "/park-map", "/nearby", "/faq"] },
];

/** The full-screen menu below 1024px. */
export const drawerNav: NavItem[] = [
  { label: "Tickets", href: "/tickets/" },
  { label: "Rides", href: "/rides/" },
  { label: "Offers", href: "/offers/" },
  { label: "Food & Shop", href: "/food-and-shop/" },
  { label: "Group bookings & packages", href: "/packages/" },
  { label: "Adventure Resort", href: "/#resort" },
  { label: "Guest facilities", href: "/guest-services/" },
  { label: "Plan your visit", href: "/plan-your-visit/" },
  { label: "Nearby", href: "/nearby/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
  { label: "My bookings", href: "/account/" },
];

export const mainNav: NavItem[] = [
  { label: "Rides", href: "/rides/" },
  { label: "Tickets", href: "/tickets/", match: ["/tickets", "/book"] },
  { label: "Offers and packages", href: "/offers/", match: ["/offers", "/packages"] },
  {
    label: "Plan your visit",
    href: "/plan-your-visit/",
    match: ["/plan-your-visit", "/park-map", "/guest-services", "/faq"],
  },
  { label: "Food and shop", href: "/food-and-shop/" },
  { label: "Nearby", href: "/nearby/" },
];

// Everything a visitor can reach, for the phone menu.
export const menuGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "Visit",
    links: [
      { label: "Rides", href: "/rides/" },
      { label: "Tickets and timings", href: "/tickets/" },
      { label: "Offers", href: "/offers/" },
      { label: "Packages", href: "/packages/" },
      { label: "Plan your visit", href: "/plan-your-visit/" },
      { label: "Park map", href: "/park-map/" },
    ],
  },
  {
    title: "Park info",
    links: [
      { label: "Food and shop", href: "/food-and-shop/" },
      { label: "Guest services", href: "/guest-services/" },
      { label: "Nearby places", href: "/nearby/" },
      { label: "Visitor stories", href: "/stories/" },
      { label: "Questions", href: "/faq/" },
      { label: "My bookings", href: "/account/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About the park", href: "/about/" },
      { label: "Careers", href: "/about/#careers" },
      { label: "Contact", href: "/contact/" },
      { label: "Plan a custom trip", href: "/contact/#custom-trip" },
      { label: "Policies", href: "/policies/" },
    ],
  },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Visit",
    links: [
      { label: "Book ticket", href: "/book/" },
      { label: "Tickets and timings", href: "/tickets/" },
      { label: "Offers", href: "/offers/" },
      { label: "Packages", href: "/packages/" },
      { label: "Plan your visit", href: "/plan-your-visit/" },
      { label: "Park map", href: "/park-map/" },
    ],
  },
  {
    title: "Park info",
    links: [
      { label: "Rides", href: "/rides/" },
      { label: "Food and shop", href: "/food-and-shop/" },
      { label: "Guest services", href: "/guest-services/" },
      { label: "Nearby places", href: "/nearby/" },
      { label: "Visitor stories", href: "/stories/" },
      { label: "Questions", href: "/faq/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About the park", href: "/about/" },
      { label: "Green design", href: "/about/#green-design" },
      { label: "Careers", href: "/about/#careers" },
      { label: "Contact", href: "/contact/" },
      { label: "Custom trip", href: "/contact/#custom-trip" },
      { label: "My bookings", href: "/account/" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Safety and hygiene", href: "/policies/safety-and-hygiene/" },
      { label: "Rules", href: "/policies/rules-and-regulations/" },
      { label: "Dress code", href: "/policies/dress-code/" },
      { label: "Height requirements", href: "/policies/height-requirements/" },
      { label: "Cancellation and refund", href: "/policies/cancellation-and-refund/" },
      { label: "Terms", href: "/policies/terms-and-conditions/" },
      { label: "Privacy", href: "/policies/privacy/" },
    ],
  },
];
