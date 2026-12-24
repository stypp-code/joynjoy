import type { NextConfig } from "next";
import { online } from "./online";

type Redirects = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>;

/** Addresses of the previous website that have a new home for good (308). */
const moved: Record<string, string> = {
  "/home": "/",
  "/comingsoon": "/",
  "/about-us": "/about/",
  "/greendesign": "/about/#green-design",
  "/careers": "/about/#careers",
  "/jobs": "/about/#careers",
  "/job/:id": "/about/#careers",
  "/activities": "/rides/",
  "/booking": "/book/",
  "/reviewbooking": "/book/",
  "/parktimings": "/tickets/",
  "/offerpackage": "/offers/",
  "/offerbooking/:id": "/offers/",
  "/independenceday": "/offers/",
  "/groupdetails": "/packages/",
  "/custom-booking": "/contact/#custom-trip",
  "/contact-us": "/contact/",
  "/sentrequest": "/contact/",
  "/dining": "/food-and-shop/",
  "/shopping": "/food-and-shop/#shop",
  "/destination": "/nearby/",
  "/destinationbooking/:id": "/nearby/",
  "/planyourvisit": "/plan-your-visit/",
  "/guestservice": "/guest-services/",
  "/testimonial": "/stories/",
  "/services": "/policies/services/",
  "/safety-hygiene": "/policies/safety-and-hygiene/",
  "/rulespage": "/policies/rules-and-regulations/",
  "/dresscode": "/policies/dress-code/",
  "/heightrequirement": "/policies/height-requirements/",
  "/cancellation-refund": "/policies/cancellation-and-refund/",
  "/refund-return": "/policies/refund-and-return/",
  "/terms&conditions": "/policies/terms-and-conditions/",
  "/terms%26conditions": "/policies/terms-and-conditions/", // the same address, as some apps write it
  "/privacy-policy": "/policies/privacy/",
  "/environment": "/policies/environmental-health-and-safety/",
};

/** The previous website's login addresses. Temporary (307), because they depend on the switch in lib/online.ts. */
const loginPages = ["/login", "/signup", "/forgot-password", "/reset-password"];
const loginSteps = ["/verify-otp", "/accountflow", "/accountsuccess"];
const loginRedirects = online
  ? loginSteps.map((source) => ({ source, destination: "/login/", permanent: false }))
  : [...loginPages, ...loginSteps].map((source) => ({ source, destination: "/account/", permanent: false }));

export const oldAddressRedirects: Redirects = [
  ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
  ...loginRedirects,
];

/**
 * The backend sends customers here after a payment, with a booking ID, and links already sent on WhatsApp point
 * here too. The address stays as it is, and one page answers for every ID.
 */
export const paymentReturns = ["/paymentsuccess/:id*", "/paymentfailed/:id*"].map((source) => ({ source, destination: "/payment-check/" }));
