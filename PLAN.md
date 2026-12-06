# Build plan: Joy n Joyy website (UI preview)

Static Next.js site (App Router, TypeScript, Tailwind 4, `output: "export"`). UI only: no backend, payment, login or network calls.

## Order of work

1. **Foundation.** Tokens in `app/globals.css` (`@theme`, default palette switched off), fonts through `next/font`, content files in `/content`, asset scanner (`scripts/scan-assets.mjs`) that fills `Slot` and `Video` from `public/assets`.
2. **Shared layout.** Announcement bar, top strip, sticky header, footer, WhatsApp button, phone dock, buttons, chips, tabs, accordion, stepper, counter, forms.
3. **Home page.** All 19 blocks from section 5, then commit.
4. **Tier 1 pages.** Rides, ride detail (8 static pages), tickets and timings, booking (4 steps, confirmed, failed, park closed), offers, packages, plan your visit, park map.
5. **Tier 2 pages.** Food and shop, guest services, nearby, visitor stories, FAQ, about (4 tabs), contact and custom trip.
6. **Tier 3 pages.** Policies hub (10 static pages), account (sign in, OTP, my bookings, reschedule, cancel, pass holder), 404 and error.
7. **Staff admin** under `/admin`: sign-in plus 11 panel screens and the phone gate check-in.
8. **Checks.** `npm run build`, `npm run lint`, sideways-scroll check at 390, 768 and 1440 on every route.
9. **Ship.** Git commit per milestone, README, deploy as a static site, every page `noindex`, `robots.txt` disallows all.

## Rules kept throughout

- Only the eight colour tokens (plus a grey for empty slots). Navy text on colour, white text only on navy.
- One yellow button per view where possible; secondary actions are outlined.
- Every picture is a `Slot`; drawn glyphs are limited to plus, minus, arrows, chevrons, check, close, play, pause, menu and wave dividers.
- No invented prices, ratings, counts or urgency. Unknowns stay as `[PLACEHOLDER]` or carry a "Sample" tag.
