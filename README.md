# Joy n Joyy Water Park: website preview (UI only)

A static website for Joy n Joyy Water Park, Honnavar, built from the "Joy n Joyy – UI build prompt". Bookings and enquiries go to the park on WhatsApp. Login, online booking and payment are built too, but they are switched off (see [Settings](#settings)).

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4. Every page is prerendered at build time; static export was dropped so the built-in image optimizer can serve AVIF and WebP.
- No API routes, no keys or secrets. With no settings at all, the site calls no server.
- Search engines are kept out of every page until the park approves launch.
- The staff panel lives under `/admin/` and is not linked from the visitor menu or footer.

## Run and build

You need Node.js 20 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

```powershell
npm run build
```

This prerenders every page into `.next/`. Other commands:

| Command | What it does |
|---|---|
| `npm run lint` | ESLint, must pass with no errors |
| `npm run assets` | Rescans `public/assets` and rewrites `content/asset-manifest.json` (runs automatically before `dev` and `build`) |
| `npm start` | Serves the built site locally (`next start`, port 3000) |

## Settings

None of these is a secret. All are read when the site is **built**, so a change needs a new build. Without them everything below is off.

| Name | What it does |
|---|---|
| `SEARCH_ENGINES` | `on` lets search engines in: the one step to lift the staging noindex. See `lib/search.ts` |
| `NEXT_PUBLIC_ONLINE_BOOKING` | `on` opens login, My bookings and online booking. See `lib/online.ts` |
| `NEXT_PUBLIC_BACKEND_URL` | The https address of the park's backend. Needed when online booking is on |
| `NEXT_PUBLIC_ONLINE_PAYMENT` | `on` opens payment for saved bookings, when online booking is on too |
| `NEXT_PUBLIC_PAYMENT_HOSTS` | Exact host names of PayU's payment pages, separated by commas. Payment stays closed while it is empty |
| `NEXT_PUBLIC_PHOTO_ORIGIN` | Optional, with online booking on: where the admin's pictures come from. Shows the admin's home banners |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Optional, with online booking on: the public client ID for the Google login. Never the client secret |
| `PRIVACY_EFFECTIVE_DATE` | The day from which the privacy text applies, written like `2027-01-15`. Without it the page shows no date. See `lib/privacy-date.ts` |

`scripts/verify-frontend.mjs` checks the site with the switches off. `scripts/verify-online.mjs` checks login, booking and payment against a local stand-in for the backend.

## Homepage

The homepage (`/`) is a copy of the nine design frames, stacked in this order and nothing else: hero, offers, rides, food, eat and shop, schools, resort, nearby, and the signup card with footer. It lives in its own route group, `app/(home)/`, so it has no announcement bar, site header, WhatsApp button or phone dock; the hero carries its own nav bar and frame 9 is the footer. Every other page keeps the shared chrome from `app/(site)/layout.tsx`.

- Sections: `components/splash/` (`Hero`, `Offers`, `Rides`, `Food` for both food frames, `Schools`, `Resort`, `Nearby`, `Signup`), with all text in `content/home.ts`.
- Images: the supplied files only, in `public/images/` (`photos/`, `food/`, `nearby/`, `frames/`, `joynjoyy-logo.png`). Each one sits where its frame puts it, cropped only with `object-fit: cover` and an `object-position`.
- Motion is kept small: each section fades up 20 px over 0.5 s as it scrolls into view, cards and buttons lift 4 px on hover, and the ride cards scroll by swipe, drag or the arrow buttons. Nothing moves when the visitor prefers reduced motion.
- Still to confirm with the park (marked `TODO(confirm with park)` in `content/home.ts`): there is no Dry Games page yet, so that hero card and footer link open `/rides/`; the birthday offer has no page of its own and opens `/offers/`; "Book your stay" opens the custom trip planner until a room booking page exists.

## Where the Gemini files and videos go

Every picture on the site is a **slot**. Until its file exists, the slot shows a grey box with the slot ID, the word "Sample" (or "Real photo" for photographs) and its size. Drop a file in and it replaces the box one for one.

1. Name the file exactly by its slot ID, for example `ICON-ticket.svg`, `ART-ride-slide.webp`, `PHOTO-dest-03.jpg`, `VIDEO-hero-desktop.mp4`.
2. Put it in the right folder:

| Kind | Folder | File types |
|---|---|---|
| Icons (`ICON-…`) | `public/assets/icons/` | `.svg` (preferred) or `.png` at 96 px |
| Art (`ART-…`) | `public/assets/art/` | `.svg`, `.webp`, `.png` or `.jpg` |
| Real photos (`PHOTO-…`) | `public/assets/photos/` | `.webp` or `.jpg` |
| Video (`VIDEO-…`) | `public/assets/video/` | `.mp4` and, ideally, `.webm` with the same name |

3. Restart `npm run dev` (or run `npm run assets`). `npm run build` picks files up by itself.

If several image types share one name, the order of preference is SVG, WebP, PNG, JPG. Videos play muted and looped, show their poster slot first, and stay paused when the visitor prefers reduced motion or is on a slow connection. Gemini art is for illustration only: destination, ride, team and visitor pictures must be real photographs, and the hero and reels are real footage.

## Every slot ID

The list below is generated from `content/slots.ts`, which is the single source of truth (160 slots).

### Icons (Gemini sheets A to F): 72 slots

| Slot ID | Size | Folder | Where it shows |
|---|---|---|---|
| `ICON-ticket` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-calendar` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-clock` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-phone` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-chat` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-globe` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-map-pin` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-search` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-user` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-bag` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-gift-tag` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-share` | 96 x 96 | `public/assets/icons/` | Icon set A. Actions |
| `ICON-locker` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-wrist-band` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-shower` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-first-aid` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-wifi` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-wheelchair` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-camera` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-vip-star` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-music-note` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-help-ring` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-parking` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-shuttle-bus` | 96 x 96 | `public/assets/icons/` | Icon set B. Park services |
| `ICON-water-slide` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-wave-pool` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-lazy-river` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-rain-dance` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-swimming-pool` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-kids-play` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-vr-headset` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-bumper-car` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-lifeguard-buoy` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-thrill-bolt` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-height-ruler` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-swimsuit` | 96 x 96 | `public/assets/icons/` | Icon set C. Rides |
| `ICON-veg-plate` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-chicken-leg` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-noodle-bowl` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-ice-cream` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-cold-drink` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-t-shirt` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-cap` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-float-toy` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-mug` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-family` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-graduation-cap` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-briefcase` | 96 x 96 | `public/assets/icons/` | Icon set D. Food, shop, audience |
| `ICON-bus` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-train` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-car` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-rain-cloud` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-sun` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-crowd` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-open-sign` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-closed-sign` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-palm-tree` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-river-wave` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-check-badge` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-qr-code` | 96 x 96 | `public/assets/icons/` | Icon set E. Trip and status |
| `ICON-admin-dashboard` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-bookings` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-price-tag` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-calendar-cross` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-coupon` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-fork-knife` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-bag` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-megaphone` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-inbox` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-qr-scanner` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-bar-chart` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |
| `ICON-admin-gear` | 96 x 96 | `public/assets/icons/` | Icon set F. Admin |

### Art (Gemini): 38 slots

| Slot ID | Size | Folder | Where it shows |
|---|---|---|---|
| `ART-hero-poster` | 1920 x 1080 | `public/assets/art/` | Home hero while video loads |
| `ART-logo` | 360 x 120 | `public/assets/art/` | Header and footer logo (until then a text wordmark shows) |
| `ART-exp-all` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-exp-slides` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-exp-pools` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-exp-kids` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-exp-waves` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-exp-soon` | 460 x 280 | `public/assets/art/` | Home experience card |
| `ART-ride-slide` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-wavepool` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-river` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-raindance` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-pools` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-kids` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-vr` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-ride-cars` | 800 x 600 | `public/assets/art/` | Ride cards |
| `ART-dining-veg` | 640 x 400 | `public/assets/art/` | Dining card |
| `ART-dining-nonveg` | 640 x 400 | `public/assets/art/` | Dining card |
| `ART-dining-china` | 640 x 400 | `public/assets/art/` | Dining card |
| `ART-dining-snacks` | 640 x 400 | `public/assets/art/` | Dining card |
| `ART-shop-clothing` | 640 x 400 | `public/assets/art/` | Shop card |
| `ART-shop-toys` | 640 x 400 | `public/assets/art/` | Shop card |
| `ART-shop-souvenirs` | 640 x 400 | `public/assets/art/` | Shop card |
| `ART-joy-family` | 640 x 480 | `public/assets/art/` | Choose your joy card |
| `ART-joy-campus` | 640 x 480 | `public/assets/art/` | Choose your joy card |
| `ART-joy-corporate` | 640 x 480 | `public/assets/art/` | Choose your joy card |
| `ART-reel-poster-01` | 540 x 960 | `public/assets/art/` | Reel tile poster |
| `ART-reel-poster-02` | 540 x 960 | `public/assets/art/` | Reel tile poster |
| `ART-reel-poster-03` | 540 x 960 | `public/assets/art/` | Reel tile poster |
| `ART-reel-poster-04` | 540 x 960 | `public/assets/art/` | Reel tile poster |
| `ART-reel-poster-05` | 540 x 960 | `public/assets/art/` | Reel tile poster |
| `ART-empty-offers` | 600 x 400 | `public/assets/art/` | Offers empty state |
| `ART-payment-failed` | 600 x 400 | `public/assets/art/` | Payment failed screen |
| `ART-confirmed` | 600 x 400 | `public/assets/art/` | Booking confirmation |
| `ART-404` | 600 x 400 | `public/assets/art/` | Page not found |
| `ART-park-map` | 1280 x 640 | `public/assets/art/` | In-park map (home, Plan your visit, Park map) |
| `ART-route-map` | 1280 x 560 | `public/assets/art/` | Getting here map. Use a real map export, not generated art |
| `ART-qr-sample` | 320 x 320 | `public/assets/art/` | QR ticket (generated per booking once payment is live) |

### Real photos (never generated): 35 slots

| Slot ID | Size | Folder | Where it shows |
|---|---|---|---|
| `PHOTO-dest-01` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-02` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-03` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-04` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-05` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-06` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-07` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-08` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-09` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-dest-10` | 640 x 400 | `public/assets/photos/` | Nearby destination card |
| `PHOTO-ride-01` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-02` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-03` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-04` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-05` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-06` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-07` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-ride-08` | 800 x 600 | `public/assets/photos/` | Ride detail page |
| `PHOTO-team-01` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-team-02` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-team-03` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-team-04` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-team-05` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-team-06` | 480 x 480 | `public/assets/photos/` | About: team card |
| `PHOTO-guest-01` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-guest-02` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-guest-03` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-guest-04` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-guest-05` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-guest-06` | 160 x 160 | `public/assets/photos/` | Visitor quote card |
| `PHOTO-gallery-01` | 800 x 600 | `public/assets/photos/` | About: photo gallery |
| `PHOTO-gallery-02` | 800 x 600 | `public/assets/photos/` | About: photo gallery |
| `PHOTO-gallery-03` | 800 x 600 | `public/assets/photos/` | About: photo gallery |
| `PHOTO-gallery-04` | 800 x 600 | `public/assets/photos/` | About: photo gallery |
| `PHOTO-gallery-05` | 800 x 600 | `public/assets/photos/` | About: photo gallery |

### Video (real footage): 15 slots

| Slot ID | Size | Folder | Where it shows |
|---|---|---|---|
| `VIDEO-hero-desktop` | 1920 x 1080 | `public/assets/video/` | Home hero, full bleed. 16:9, 8 to 12 s, muted loop, MP4 and WebM, under 6 MB |
| `VIDEO-hero-phone` | 1080 x 1920 | `public/assets/video/` | Home hero on a phone. 9:16, same clip re-framed, under 4 MB |
| `VIDEO-reel-01` | 1080 x 1920 | `public/assets/video/` | See the fun row, Visitor stories. 9:16, 6 to 15 s |
| `VIDEO-reel-02` | 1080 x 1920 | `public/assets/video/` | See the fun row, Visitor stories. 9:16, 6 to 15 s |
| `VIDEO-reel-03` | 1080 x 1920 | `public/assets/video/` | See the fun row, Visitor stories. 9:16, 6 to 15 s |
| `VIDEO-reel-04` | 1080 x 1920 | `public/assets/video/` | See the fun row, Visitor stories. 9:16, 6 to 15 s |
| `VIDEO-reel-05` | 1080 x 1920 | `public/assets/video/` | See the fun row, Visitor stories. 9:16, 6 to 15 s |
| `VIDEO-ride-01` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-02` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-03` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-04` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-05` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-06` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-07` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |
| `VIDEO-ride-08` | 1280 x 720 | `public/assets/video/` | Ride detail page. 16:9, 10 to 20 s, first-person view |


## Every bracket placeholder

Placeholders stay visible on the site, highlighted in yellow, until the park supplies the real text. Search the code for the exact text in brackets to find each one; most live in `/content`.

### From the brief

| Placeholder | Where it shows |
|---|---|
| `[XX]%` | Offer cards (home, Offers), coupon preview, admin coupons |
| `[YOUR OFFER DETAILS]` | Offer cards, coupon preview, admin banners |
| `[YOUR TAX RULE]` | Booking card, booking summary, tickets page, admin prices, bookings drawer, reports |
| `[YOUR PAYMENT METHODS]` | Booking step 4 payment tiles |
| `[YOUR MEAL PRICES]` | Food and shop, booking extras, custom trip, admin food items |
| `[YOUR PRICES]` | Lockers, wrist band, shop items, packages, custom trip, admin shop items |
| `[YOUR HOLD TIME]` | Payment failed screen |
| `[YOUR REFUND RULE]` | Tickets, booking, FAQ, cancellation policy, account cancel screen, admin cancel dialog |
| `[N]` | Time-pass rows, pass-holder card ("Free entries left: [N]"), rating summary |
| `[CONFIRM HEIGHT LIMITS]` | Ride cards and pages, height check, FAQ, height policy |
| `[KANNADA: native speaker to supply]` | Under every page title when the language switch is set to ಕನ್ನಡ |

### Added while building (facts the brief does not give)

| Placeholder | Where it shows |
|---|---|
| `[DATE]`, `[DATES]` | Announcement bar ("Park closed on [DATE]"), offer dates, coupon and banner dates, pass expiry |
| `[XX] km` | Distance from the park on each nearby-place card |
| `[ONE-LINE NOTE]` | Kandla Walk card (no description in the brief) |
| `[FACEBOOK PAGE URL]` | Footer and Contact (the Facebook address is not in the brief) |
| `[LAST-MILE ROUTE]` | Train route card |
| `[EVENT DETAILS]` | Music service card |
| `[RIDE SAFETY NOTES: park to supply]` | Every ride page |
| `[TO CONFIRM]` | Time-pass rows that the brief leaves open |
| `[GROUP SIZE]`, `[PACKAGE DETAILS]` | Corporate packages, admin enquiries |
| `[BENEFIT 1]` to `[BENEFIT 4]` | Associate benefits |
| `[ROLE TITLE]` | Careers roles for Management, HR, Sales and Business Development |
| `[NAME]`, `[ROLE]` | Six team cards on About |
| `[RATING]` | Rating summary on Visitor stories |
| `[VISITOR QUOTE]`, `[TOWN]`, `[DATE OF VISIT]` | Two empty visitor-quote cards on Visitor stories |
| `[GREEN DESIGN DETAILS: park to supply]` | About, Green design tab |
| `[ENVIRONMENT POLICY SUMMARY: park to supply]` | About, Environment tab |
| `[ONE-LINE SUMMARY: park to supply]` | Terms, Privacy and Environmental policy summaries |
| `[SAFETY AND HYGIENE POLICY TEXT: park to supply]`, `[RULES AND REGULATIONS TEXT: park to supply]`, `[RETURN AND REFUND RULE FOR FOOD AND SHOP ORDERS: park to supply]`, `[TERMS AND CONDITIONS: park to supply]`, `[PRIVACY POLICY: park to supply]`, `[ENVIRONMENTAL AND OCCUPATIONAL HEALTH AND SAFETY POLICY: park to supply]`, `[SERVICES POLICY TEXT: park to supply]` | Policy pages |
| `[REASON]` | Closed-day reason in the admin dashboard and calendar (sample) |

Values that are not facts but are needed to show a screen (today's hours card, weather, crowd level, busy days, the December 2026 sample calendar, every admin number and row) carry a visible **Sample** label.

## Routes

Visitor site: `/`, `/rides/`, `/rides/[slug]/` (8 rides), `/tickets/`, `/book/`, `/book/confirmed/`, `/book/failed/`, `/offers/`, `/packages/`, `/plan-your-visit/`, `/park-map/`, `/food-and-shop/`, `/guest-services/`, `/nearby/`, `/stories/`, `/faq/`, `/about/`, `/contact/`, `/policies/`, `/policies/[slug]/` (10 policies), `/account/`, `/account/bookings/`, and the not-found page.

Unlisted review page: `/states/` gathers the screens that normally appear only when something goes wrong (general error, not found, payment failed, park closed, empty offers, no rides match). `/book/?date=9` opens booking with a closed day picked.

Staff panel (not linked from the visitor site): `/admin/` (sign-in), `/admin/dashboard/`, `/admin/bookings/`, `/admin/prices/`, `/admin/calendar/`, `/admin/coupons/`, `/admin/food/`, `/admin/shop/`, `/admin/banners/`, `/admin/enquiries/`, `/admin/gate/` (phone), `/admin/reports/`, `/admin/settings/`. Small dashed "Preview" controls on some admin screens switch between the normal, empty and error states.

## Project layout

| Folder | What is in it |
|---|---|
| `app/(home)/` | The homepage, built from the nine design frames (see Homepage above) |
| `app/(site)/` | Visitor pages, wrapped in the shared header, footer and phone dock |
| `app/admin/` | Staff sign-in, and `(panel)/` for the 12 staff screens with the navy sidebar |
| `components/` | Shared parts: `Slot`, `Video`, `Button`, `Chip`, `Tabs`, `Accordion`, `Stepper`, `BookingCard`, `RideCard`, `OfferCard`, `ReelTile`, `PriceLadder`, header, footer and more |
| `components/admin/` | Staff panel screens and their table, dialog and chart parts |
| `content/` | All text and sample data as typed files. Facts from the brief live in `site.ts`, `prices.ts`, `seasons.ts`, `rides.ts` |
| `public/assets/` | Drop folders for icons, art, photos and video |
| `public/images/` | The supplied photos, cut-outs and logo used by the homepage |
| `scripts/` | `scan-assets.mjs` (fills slots) |

## Deploy

Every page is prerendered, but the image optimizer needs the Next.js server, so deploy to Vercel or any host that runs Node.

**Vercel (free plan).** Import the GitHub repository in Vercel. It detects Next.js; keep the defaults (build command `npm run build`, output handled by Next). Add no environment variables. Every push to the main branch redeploys.

**Any Node host.** Run `npm run build`, then `npm start`.

Before launch: remove the `robots` block in `app/layout.tsx`, change `public/robots.txt` to allow crawling, and replace every placeholder above.

## Assumptions

The brief said to decide rather than ask. These are the calls made:

1. **Thrill levels** on rides (1 to 5) are a visual guide chosen by the builder, not park data. Wave pool 3, slide 5, river 2, rain dance 2, pools 1, play area 1, VR 3, dashing cars 3.
2. **Language switch** sits in the top strip and the phone menu. Choosing ಕನ್ನಡ shows `[KANNADA: native speaker to supply]` under titles; nothing is machine translated. The choice is not remembered between visits.
3. **Nearby-place notes** are short neutral descriptions written by the builder (for example "Island fort"); the park should check them. Distances stay `[XX] km`.
4. **Sample calendar** is December 2026 with closed days on the 9th and 23rd and sample busy weekends. "Today" in the top strip and admin is Sun 6 Dec 2026, labelled Sample.
5. **Extra slots** the brief does not list: `ART-logo` (a type-only wordmark shows until it arrives), `ART-park-map`, `ART-route-map` (should be a real map export), `ART-qr-sample`, and `PHOTO-team-01` to `06`. The general error screen reuses `ART-payment-failed`.
6. **Lime** is used for the WhatsApp button, since the token list has no green and the brief calls the pill green.
7. **Ticket includes** list ("Every open attraction for the day", "Free life jacket", lockers and wrist band at `[YOUR PRICES]`) is built only from facts in the brief.
8. **Careers** uses the team names from the brief. Roles the brief names (Ride Operator, Lifeguard, Food and Beverage, Admissions, Retail) are listed; the rest stay `[ROLE TITLE]`.
9. **Pre-opening quotes:** the four quotes on the current site are shown with a "Pre-opening quote" badge, not as reviews. No rating or review count is shown.
10. **Custom trip** uses seven steps: Who, When, Tickets, Food, Extras, Stay and travel, Send. Only ticket prices are real; everything else is a placeholder price with a Sample label.
11. **Booking amounts** in sample bookings follow the real prices (for example 2 Adult and 1 Child = Rs 2,214). Tax is never added; `[YOUR TAX RULE]` stands in.
12. **Account sign-in** accepts any valid-looking Indian mobile number and any six digits, then opens My bookings. "Continue with Google" only shows a preview message.
13. **Admin numbers** (tickets sold, revenue, chart, coupon use, stock) are invented sample values, always labelled Sample. Sample people are "Sample Guest A", phones are `+91 00000 000NN`, emails use `example.com`.
14. **No static export:** it was dropped so `next/image` can resize photos and serve AVIF and WebP. Pages are still prerendered, and there is still no server code of our own.
15. **System screens page** `/states/` is an extra, unlinked route so the park can review error screens without breaking anything.
