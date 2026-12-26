import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { oldAddressRedirects, paymentReturns } from "./lib/old-addresses";
import { checkSettings, googleClientId, online, onlinePayment, photoOrigin } from "./lib/online";
import { securityHeaders } from "./lib/security-headers";

// Every route is still prerendered at build time (no request-time data).
// Static export was dropped so the built-in image optimizer can serve AVIF and WebP.
// The /admin staff panel is a design mock-up: its route files end in .dev.tsx, which only `next dev`
// treats as pages. A production build has no /admin route and ships none of its code.
// The login pages end in .online.tsx in the same way: they exist only while the switch in lib/online.ts is on.
checkSettings();
const baseExtensions = ["tsx", "ts", "jsx", "js", ...(online ? ["online.tsx"] : [])];

// scripts/preview.mjs builds into its own folder, so that the normal build in .next stays as it is.
const preview = process.env.PREVIEW_FOLDER;

const config = (phase: string): NextConfig => ({
  pageExtensions: phase === PHASE_DEVELOPMENT_SERVER ? [...baseExtensions, "dev.tsx"] : baseExtensions,
  ...(preview ? { distDir: preview, typescript: { tsconfigPath: ".next-preview/tsconfig.json" } } : {}),
  trailingSlash: true,
  poweredByHeader: false,
  // Written into the code even when they are not set, so that a build with a switch off leaves that code out.
  env: {
    NEXT_PUBLIC_ONLINE_BOOKING: online ? "on" : "off", NEXT_PUBLIC_ONLINE_PAYMENT: onlinePayment ? "on" : "off",
    NEXT_PUBLIC_PHOTO_ORIGIN: photoOrigin, NEXT_PUBLIC_GOOGLE_CLIENT_ID: googleClientId,
  },
  headers: async () => [{ source: "/:path*", headers: securityHeaders(phase === PHASE_DEVELOPMENT_SERVER) }],
  redirects: async () => oldAddressRedirects,
  rewrites: async () => paymentReturns,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
});

export default config;
