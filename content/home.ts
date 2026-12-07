// Copy and photo paths for the redesigned homepage sections, taken word for word from the
// approved design frames and the redesign brief. Change facts here only.
// Photo paths are relative to public/images (unzip JoynJoyy-site-assets.zip there).
// Where the brief names a folder but not a file, `match` lists file-name patterns to try.

export type PhotoRef = { path?: string; match?: RegExp[]; label: string };

export const heroNav = [
  { label: "Tickets", href: "/tickets/" },
  { label: "Rides", href: "/rides/" },
  { label: "Offers", href: "/offers/" },
  { label: "Food", href: "/food-and-shop/" },
  { label: "Plan your visit", href: "/plan-your-visit/" },
];

export const heroPanels: { photo: PhotoRef; alt: string }[] = [
  { photo: { path: "photos/hero-slides.png", label: "photos/hero-slides.png" }, alt: "The slide tower with its red, yellow and green tubes" },
  { photo: { path: "photos/hero-castle-gate.jpg", label: "photos/hero-castle-gate.jpg" }, alt: "The castle gate at the park entrance" },
  { photo: { path: "photos/hero-tube-slide.png", label: "photos/hero-tube-slide.png" }, alt: "Friends on a tube coming out of a slide" },
];

export const heroPill = "Mavinakurva, Honnavar · Open 10:30 AM – 5:30 PM";

export const pickYourSplash: { title: string; href: string; photo: PhotoRef }[] = [
  { title: "Water Rides", href: "/rides/", photo: { path: "photos/13-thrill-rides.jpg", label: "photos/13-thrill-rides.jpg" } },
  // TODO(confirm with park): the zipline photo's file name is not in the brief, and there is no Dry Games page yet.
  { title: "Dry Games", href: "/rides/", photo: { match: [/zip/i, /dry/i], label: "Dry games photo (zipline)" } },
  { title: "Kids Zone", href: "/rides/childrens-play-area/", photo: { path: "photos/10-kids-play-zone.jpg", label: "photos/10-kids-play-zone.jpg" } },
  // TODO(confirm with park): the resort building photo's file name is not in the brief.
  { title: "Adventure Resort", href: "/#resort", photo: { match: [/resort/i, /building/i, /3\d-.*(stay|resort|exterior)/i], label: "Resort building photo" } },
  { title: "Food Courts", href: "/food-and-shop/#dining", photo: { match: [/thali/i, /^photos\/40-food-/i], label: "photos/40-food-… (thali)" } },
];

// Rides wheel: stop -> the ride it points at.
export type RideStop = { id: string; label: string; ride: string; slug: string; icon: "slide" | "wave" | "ring" | "duck" };
export const rideStops: RideStop[] = [
  { id: "thrill", label: "Thrill", ride: "Water Slide", slug: "water-slide", icon: "slide" },
  { id: "family", label: "Family", ride: "Wave Pool", slug: "wave-pool", icon: "wave" },
  { id: "chill", label: "Chill", ride: "Lazy Crazy River", slug: "lazy-crazy-river", icon: "ring" },
  { id: "little", label: "Little Ones", ride: "Kids' Play Area", slug: "childrens-play-area", icon: "duck" },
];

export type RideCardData = { slug: string; title: string; tag: string; dots: number; line?: string; photo: PhotoRef };
export const rideCards: RideCardData[] = [
  { slug: "water-slide", title: "Water Slide", tag: "Thrill · 120 cm+", dots: 5, line: "Twists, turns and a thrilling plunge.", photo: { path: "photos/13-thrill-rides.jpg", label: "photos/13-thrill-rides.jpg" } },
  { slug: "wave-pool", title: "Wave Pool", tag: "Family · 100 cm+", dots: 3, line: "Ride the surf like real ocean waves.", photo: { path: "photos/14-wave-pool.jpg", label: "photos/14-wave-pool.jpg" } },
  { slug: "lazy-crazy-river", title: "Lazy Crazy River", tag: "Chill · 100 cm+", dots: 2, line: "Drift along gentle, winding currents.", photo: { path: "photos/11-lazy-crazy-river.jpg", label: "photos/11-lazy-crazy-river.jpg" } },
  { slug: "rain-dance", title: "Rain Dance", tag: "Party · All ages", dots: 3, line: "Dance to music under the showers.", photo: { path: "photos/15-rain-dance.jpg", label: "photos/15-rain-dance.jpg" } },
  // TODO(confirm with park): no one-line description was given for the Children's Play Area card.
  { slug: "childrens-play-area", title: "Children's Play Area", tag: "Kids · up to 120 cm", dots: 1, photo: { path: "photos/10-kids-play-zone.jpg", label: "photos/10-kids-play-zone.jpg" } },
];

export const offerTickets = {
  weekday: { title: ["Weekday", "Splash"], sticker: "Ask us!", line: "Mon – Fri visits", href: "/offers/#weekday" },
  birthday: {
    title: ["Free", "Ticket"],
    line: "in your birthday month*",
    fine: ["*When the offer is shown on the website.", "Book before 8 AM · bring valid ID."],
    // TODO(confirm with park): there is no birthday offer on the Offers page yet.
    href: "/offers/",
  },
  meals: { title: ["Pre-order", "Meals"], line: "add food when you book online", href: "/book/" },
};

export const schoolRows = [
  { icon: "shield", title: "Supervised & safe environment", line: "A safe, supervised day out for every student." },
  { icon: "clipboard", title: "Customized packages", line: "Group plans for day trips or overnight stays." },
  { icon: "plate", title: "Veg & non-veg food", line: "Two separate restaurants, including pure veg." },
  { icon: "lifebuoy", title: "Lifeguards", line: "On duty at the water attractions." },
  { icon: "climb", title: "Exclusive activities", line: "Zipline, wall climbing, 12D theatre and more." },
] as const;

export const schoolPhotos = {
  kids: { photo: { path: "photos/10-kids-play-zone.jpg", label: "photos/10-kids-play-zone.jpg" }, caption: "Kids play zone" },
  dorm: { photo: { path: "photos/32-dormitory.jpg", label: "photos/32-dormitory.jpg" }, caption: "400-bed dormitory" },
  wave: { photo: { path: "photos/14-wave-pool.jpg", label: "photos/14-wave-pool.jpg" }, caption: "Wave pool" },
};

export const resortRooms = [
  {
    title: "Dormitory",
    badge: "400 Occupancy",
    tone: "coral" as const,
    line: "Ideal for schools, colleges and big groups.",
    cta: "Enquire for groups",
    href: "/packages/#schools",
    photo: { path: "photos/32-dormitory.jpg", label: "photos/32-dormitory.jpg" },
    alt: "Rows of bunk beds in the dormitory",
  },
  {
    title: "Deluxe Room",
    badge: "2 Occupancy",
    tone: "teal" as const,
    line: "Comfortable rooms for couples and small families.",
    cta: "Book your stay",
    // TODO(confirm with park): there is no room booking page yet, so this opens the custom trip planner.
    href: "/contact/#custom-trip",
    photo: { path: "photos/31-deluxe-room.jpg", label: "photos/31-deluxe-room.jpg" },
    alt: "A deluxe room with a double bed",
  },
];

export const amenities = [
  { icon: "snow", label: "Centralised AC" },
  { icon: "plate", label: "Veg & Non-veg Restaurant" },
  { icon: "parking", label: "Spacious Parking" },
  { icon: "wifi", label: "Free Wi-Fi" },
  { icon: "bell", label: "24x7 Reception" },
  { icon: "broom", label: "Housekeeping" },
] as const;

export const eatShopCards = [
  {
    title: "Veg Restaurant",
    chips: ["Pure Veg", "Coastal meals"],
    line: "A separate restaurant serving only vegetarian food.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    photo: { match: [/thali/i, /veg(?!.*non)/i, /^photos\/40-food-/i], label: "Veg thali photo" },
  },
  {
    title: "Non-Veg Restaurant",
    chips: ["Non-Veg", "Coastal specials"],
    line: "Non-vegetarian specialties and flavourful gravies.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    photo: { match: [/biryani/i, /non-?veg/i, /^photos\/41-food-/i], label: "Biryani photo" },
  },
  {
    title: "Snacks & Beverages",
    chips: ["Snacks", "Ice cream"],
    line: "Chinese, fast food, fresh juices, coconut water and ice cream.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    photo: { match: [/samosa/i, /snack/i, /^photos\/42-food-/i], label: "Snacks photo" },
  },
  {
    title: "Swim & Souvenir Shop",
    chips: ["Swimwear", "Souvenirs"],
    line: "Swimsuits from ₹100, rash guards ₹150, T-shirts from ₹140.",
    cta: "Shop now",
    href: "/food-and-shop/#shop",
    photo: { path: "photos/swim-shop.jpg", label: "photos/swim-shop.jpg" },
  },
];

export const nearbyPlaces: { name: string; minutes: number; photo: PhotoRef }[] = [
  { name: "Sharavati backwater boating", minutes: 2, photo: { match: [/^nearby\/.*(boat|backwater)/i], label: "nearby/… (backwater boating)" } },
  { name: "Eco Beach, Kasarkod", minutes: 10, photo: { match: [/^nearby\/.*(eco|kasarkod)/i], label: "nearby/… (Eco Beach)" } },
  { name: "Sharavati Kandla mangrove boardwalk", minutes: 10, photo: { match: [/^nearby\/.*(mangrove|kandla|boardwalk)/i], label: "nearby/… (mangrove boardwalk)" } },
  { name: "Hanging Bridge", minutes: 15, photo: { match: [/^nearby\/.*bridge/i], label: "nearby/… (Hanging Bridge)" } },
  { name: "Apsarakonda waterfalls", minutes: 20, photo: { match: [/^nearby\/.*(apsara|waterfall|falls)/i], label: "nearby/… (Apsarakonda)" } },
  { name: "Idagunji Maha Ganapati temple", minutes: 25, photo: { match: [/^nearby\/.*(idagunji|ganapati|temple)/i], label: "nearby/… (Idagunji temple)" } },
  { name: "Statue of Shiva, Murudeshwar", minutes: 25, photo: { match: [/^nearby\/.*(shiva|murudesh)/i], label: "nearby/… (Murudeshwar)" } },
  { name: "Om Beach, Gokarna", minutes: 45, photo: { match: [/^nearby\/.*(om|gokarna)/i], label: "nearby/… (Om Beach)" } },
];

export const directionsHref = "https://www.google.com/maps/place/JOY+N+JOYY+WATER+PARK/@14.2720495,74.4605375,17z";

export const footerExplore = [
  { label: "Water Rides", href: "/rides/" },
  // TODO(confirm with park): there is no Dry Games page yet.
  { label: "Dry Games", href: "/rides/" },
  { label: "Adventure Resort", href: "/#resort" },
  { label: "Dining", href: "/food-and-shop/#dining" },
  { label: "Shopping", href: "/food-and-shop/#shop" },
  { label: "Offers", href: "/offers/" },
];

export const footerPlan = [
  { label: "Tickets & Timings", href: "/tickets/" },
  { label: "Packages", href: "/packages/" },
  { label: "Nearby Attractions", href: "/nearby/" },
  { label: "How to Reach", href: "/plan-your-visit/#getting-here" },
  { label: "FAQs", href: "/faq/" },
  { label: "Contact Us", href: "/contact/" },
];

export const footerContact = {
  phones: [
    { label: "+91 97397 77566", href: "tel:+919739777566" },
    { label: "+91 63668 69961", href: "tel:+916366869961" },
    { label: "+91 63668 69958", href: "tel:+916366869958" },
  ],
  email: "joynjoyy2024@gmail.com",
  address: "Door No 75, Angadihitlu, Mavinakurva, Honnavar, Karnataka 581335",
  hours: "Opens 10:30 AM · seasonal timings",
};

export const footerSocial = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/joynjoyywaterpark/" },
  { label: "Facebook", short: "f", href: "https://www.facebook.com/profile.php?id=61573875244052" },
  { label: "YouTube", short: "play", href: "https://www.youtube.com/@JoynjoyyWaterpark" },
];

export const footerLegal = [
  { label: "Privacy Policy", href: "/policies/privacy/" },
  { label: "Terms & Conditions", href: "/policies/terms-and-conditions/" },
  { label: "Cancellation & Refund", href: "/policies/cancellation-and-refund/" },
];
