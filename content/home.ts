import { birthdayOffer } from "./offers";

// Copy and images for the homepage, taken word for word from the nine design frames.
// Every image path below is the exact file the brief assigns to that spot (public/images/...).
// `pos` is the CSS object-position that gives the same crop as the frame.

export type Pic = { src: string; alt: string; pos?: string };

export const logoSrc = "/images/joynjoyy-logo.png";

/* ---------- 1. Hero (s0-hero.png) ---------- */

export const heroNav = [
  { label: "Tickets", href: "/tickets/" },
  { label: "Rides", href: "/rides/" },
  { label: "Offers", href: "/offers/" },
  { label: "Food", href: "/food-and-shop/" },
  { label: "Plan your visit", href: "/plan-your-visit/" },
];

export const heroPanels: Pic[] = [
  { src: "/images/photos/hero-slides.png", alt: "Children coming down the striped slides beside the slide tower", pos: "50% 50%" },
  { src: "/images/photos/hero-castle-gate.jpg", alt: "The blue castle gate at the park entrance", pos: "50% 50%" },
  { src: "/images/photos/hero-tube-slide.png", alt: "A family on a tube shooting out of the yellow tube slide", pos: "50% 50%" },
];

export const heroPill = "Mavinakurva, Honnavar · Opens 10:30 AM, closing time varies by season";

export const pickYourSplash: { title: string; href: string; artwork: string; pic: Pic }[] = [
  { title: "Water Rides", artwork: "/assets/pool-accessories/lifebuoy.webp", href: "/rides/", pic: { src: "/images/photos/13-thrill-rides.jpg", alt: "", pos: "50% 50%" } },
  { title: "Dry Games", artwork: "/assets/icons/pendulum-ride.webp", href: "/dry-games/", pic: { src: "/images/photos/220-dry-zipline.jpg", alt: "", pos: "50% 50%" } },
  { title: "Kids Zone", artwork: "/assets/pool-accessories/beach-ball.webp", href: "/rides/childrens-play-area/", pic: { src: "/images/photos/10-kids-play-zone.jpg", alt: "", pos: "50% 50%" } },
  { title: "Adventure Resort", artwork: "/assets/pool-accessories/illustrated-double-raft.webp", href: "/#resort", pic: { src: "/images/photos/30-resort-exterior.jpg", alt: "", pos: "50% 50%" } },
  { title: "Food Courts", artwork: "/assets/icons/refreshments.webp", href: "/food-and-shop/#dining", pic: { src: "/images/photos/40-food-lunch.jpg", alt: "", pos: "50% 50%" } },
];

/* ---------- 2. Offers (JoynJoyy-offers.png) ---------- */

export const offerCards = [
  { id: "weekday", title: "Weekday Splash", template: "aqua-splash", description: "Visiting Monday to Friday? Ask the park about the current weekday offer.", action: "Ask about weekdays", href: "/offers/#weekday" },
  { id: "birthday", title: "Birthday month ticket", template: "yellow-confetti", description: birthdayOffer.lines.join(" "), action: "View birthday offer", href: "/offers/#birthday" },
  { id: "meals", title: "Pre-order meals", template: "sunshine", description: "Add food to your tickets when you book your park visit online.", action: "Book tickets & meals", href: "/book/" },
] as const;

/* ---------- 3. Rides ---------- */

export type RideCategory = "thrill" | "family" | "chill" | "little";
export const rideCategories: { id: RideCategory; label: string }[] = [
  { id: "thrill", label: "Thrill" },
  { id: "family", label: "Family" },
  { id: "chill", label: "Chill" },
  { id: "little", label: "Little Ones" },
];

export type RideCardData = { slug: string; title: string; tag: string; /** Thrill level; left out where the park has not given one. */ dots?: number; line: string; pic: Pic; category: RideCategory };
export const rideCards: RideCardData[] = [
  { category: "thrill", slug: "water-slide", title: "Water Slide", tag: "Thrill · 120 cm+", dots: 5, line: "Twists, turns and a thrilling plunge.", pic: { src: "/images/photos/13-thrill-rides.jpg", alt: "The water slide tower", pos: "50% 50%" } },
  { category: "family", slug: "wave-pool", title: "Wave Pool", tag: "Family · 100 cm+", dots: 3, line: "Ride the surf like real ocean waves.", pic: { src: "/images/photos/14-wave-pool.jpg", alt: "Visitors in the wave pool", pos: "50% 50%" } },
  { category: "chill", slug: "lazy-crazy-river", title: "Lazy Crazy River", tag: "Chill · 100 cm+", dots: 2, line: "Drift along gentle, winding currents.", pic: { src: "/images/photos/11-lazy-crazy-river.jpg", alt: "Rings floating down the lazy river", pos: "50% 50%" } },
  { category: "family", slug: "rain-dance", title: "Rain Dance", tag: "Party · All ages", dots: 3, line: "Dance to music under the showers.", pic: { src: "/images/photos/15-rain-dance.jpg", alt: "People dancing under the rain dance showers", pos: "50% 50%" } },
  // Not drawn in the frame: it sits to the right of the four cards, and is what "Little Ones" shows.
  { category: "little", slug: "childrens-play-area", title: "Children's Play Area", tag: "Kids · up to 120 cm", dots: 1, line: "Small slides, climbing frames and water jets for little ones.", pic: { src: "/images/photos/10-kids-play-zone.jpg", alt: "Small slides and climbing frames in the kids' play area", pos: "50% 50%" } },
  // The brochure's two ride groups. It gives no ride names, heights or ages.
  { category: "family", slug: "family-rides", title: "Family Rides", tag: "Family", line: "Rides to enjoy together as a family.", pic: { src: "/images/photos/12-family-rides.jpg", alt: "Two riders splashing down a slide beside the pool", pos: "50% 50%" } },
  { category: "thrill", slug: "thrill-rides", title: "Thrill Rides", tag: "Thrill", line: "Rides for visitors who love a thrill.", pic: { src: "/images/photos/13-thrill-rides.jpg", alt: "Tall, colourful slides coming down from the tower", pos: "50% 50%" } },
];

/* ---------- 4. Coastal Cravings (s3-food.png) ---------- */

export const foodRows: Pic[][] = [
  [
    { src: "/images/photos/40-food-lunch.jpg", alt: "" },
    { src: "/images/food/f_meal.jpg", alt: "" },
    { src: "/images/photos/43-food-nonveg.jpg", alt: "" },
    { src: "/images/food/f_rice.jpg", alt: "" },
    { src: "/images/food/f_bajji.jpg", alt: "" },
    { src: "/images/photos/41-food-snacks.jpg", alt: "" },
  ],
  [
    { src: "/images/food/f_coconut.jpg", alt: "" },
    { src: "/images/photos/42-food-beverages.jpg", alt: "" },
    { src: "/images/food/f_corn.jpg", alt: "" },
    { src: "/images/food/f_juice.jpg", alt: "" },
    { src: "/images/photos/41-food-snacks.jpg", alt: "" },
    { src: "/images/photos/40-food-lunch.jpg", alt: "" },
  ],
];

/* ---------- 5. Eat, Shop & Chill (s4-eat-shop.png) ---------- */

export const eatShopCards = [
  {
    title: "Veg Restaurant",
    chips: ["Pure Veg", "Coastal meals"],
    line: "A separate restaurant serving only vegetarian food.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    pic: { src: "/images/photos/40-food-lunch.jpg", alt: "A vegetarian thali", pos: "50% 50%" },
  },
  {
    title: "Non-Veg Restaurant",
    chips: ["Non-Veg", "Coastal specials"],
    line: "Non-vegetarian specialties and flavourful gravies.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    pic: { src: "/images/photos/43-food-nonveg.jpg", alt: "A non-vegetarian meal", pos: "50% 50%" },
  },
  {
    title: "Snacks & Beverages",
    chips: ["Snacks", "Ice cream"],
    line: "Chinese, fast food, fresh juices, coconut water and ice cream.",
    cta: "See menu",
    href: "/food-and-shop/#dining",
    pic: { src: "/images/photos/41-food-snacks.jpg", alt: "Snacks from the snack counter", pos: "50% 50%" },
  },
  {
    title: "Swim & Souvenir Shop",
    chips: ["Swimwear", "Souvenirs"],
    line: "Swimsuits from ₹100, rash guards ₹150, T-shirts from ₹140.",
    cta: "Shop now",
    href: "/food-and-shop/#shop",
    pic: { src: "/images/photos/swim-shop.jpg", alt: "Swimwear on display in the shop", pos: "50% 50%" },
  },
];

/* ---------- 6. Schools (s5-schools.png) ---------- */

export const schoolRows = [
  { icon: "shield", title: "Supervised & safe environment", line: "A safe, supervised day out for every student." },
  { icon: "clipboard", title: "Customized packages", line: "Group plans for day trips or overnight stays." },
  { icon: "plate", title: "Veg & non-veg food", line: "Two separate restaurants, including pure veg." },
  { icon: "lifebuoy", title: "Lifeguards", line: "On duty at the water attractions." },
  { icon: "climb", title: "Exclusive activities", line: "Zipline, wall climbing, 12D theatre and more." },
] as const;

export const schoolPhotos = {
  kids: { pic: { src: "/images/photos/10-kids-play-zone.jpg", alt: "The kids play zone with its small slides", pos: "52% 50%" }, caption: "Kids play zone" },
  dorm: { pic: { src: "/images/photos/32-dormitory.jpg", alt: "Bunk beds in the 400-bed dormitory", pos: "50% 50%" }, caption: "400-bed dormitory" },
  wave: { pic: { src: "/images/photos/14-wave-pool.jpg", alt: "Visitors in the wave pool", pos: "50% 50%" }, caption: "Wave pool" },
};

/* ---------- 7. Resort (s6-resort.png) ---------- */

export const resortRooms = [
  {
    title: "Dormitory",
    badge: "400 Occupancy",
    tone: "coral" as const,
    line: "Ideal for schools, colleges and big groups.",
    cta: "Enquire for groups",
    // No room booking page yet: the button opens WhatsApp with this message.
    whatsapp: "Hi! I'd like to ask about a group stay in the dormitory at Joy n Joyy Adventure Resort.\nGroup size: \nDates: \nSchool, college or company: ",
    pic: { src: "/images/photos/32-dormitory.jpg", alt: "Rows of bunk beds in the dormitory", pos: "50% 50%" },
  },
  {
    title: "Deluxe Room",
    badge: "2 Occupancy",
    tone: "teal" as const,
    line: "Comfortable rooms for couples and small families.",
    cta: "Book your stay",
    // TODO(confirm with park): no room booking page yet, so the button opens WhatsApp with this message.
    whatsapp: "Hi! I'd like to book a Deluxe Room at Joy n Joyy Adventure Resort.\nDates: \nNumber of guests: ",
    pic: { src: "/images/photos/31-deluxe-room.jpg", alt: "A deluxe room with a double bed", pos: "50% 50%" },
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

/* ---------- 8. Nearby (s7-nearby.png) ---------- */

export const nearbyPlaces: { name: string; minutes: number; pic: Pic }[] = [
  { name: "Sharavati backwater boating", minutes: 2, pic: { src: "/images/nearby/n_boating.jpg", alt: "", pos: "50% 50%" } },
  { name: "Eco Beach, Kasarkod", minutes: 10, pic: { src: "/images/nearby/n_eco.jpg", alt: "", pos: "50% 50%" } },
  { name: "Sharavati Kandla mangrove boardwalk", minutes: 10, pic: { src: "/images/nearby/n_mangrove.jpg", alt: "", pos: "50% 50%" } },
  { name: "Hanging Bridge", minutes: 15, pic: { src: "/images/nearby/n_bridge.jpg", alt: "", pos: "50% 50%" } },
  { name: "Apsarakonda waterfalls", minutes: 20, pic: { src: "/images/nearby/n_apsara.jpg", alt: "", pos: "50% 50%" } },
  { name: "Idagunji Maha Ganapati temple", minutes: 25, pic: { src: "/images/nearby/n_idagunji.jpg", alt: "", pos: "50% 50%" } },
  { name: "Statue of Shiva, Murudeshwar", minutes: 25, pic: { src: "/images/nearby/n_shiva.jpg", alt: "", pos: "71% 50%" } },
  { name: "Om Beach, Gokarna", minutes: 45, pic: { src: "/images/nearby/n_om.jpg", alt: "", pos: "78% 50%" } },
];

export const directionsHref = "https://www.google.com/maps/place/JOY+N+JOYY+WATER+PARK/@14.2720495,74.4605375,17z";

/* ---------- 9. Signup and footer (s8-footer.png) ---------- */

export const signupPic: Pic = { src: "/images/photos/hero-tube-slide.png", alt: "", pos: "50% 64%" };

export const footerExplore = [
  { label: "Water Rides", href: "/rides/" },
  { label: "Dry Games", href: "/dry-games/" },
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
