import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { oldAddressRedirects, paymentReturns } from "./lib/old-addresses";

// Every route is still prerendered at build time (no request-time data).
// Static export was dropped so the built-in image optimizer can serve AVIF and WebP.
// The /admin staff panel is a design mock-up: its route files end in .dev.tsx, which only `next dev`
// treats as pages. A production build has no /admin route and ships none of its code.
const baseExtensions = ["tsx", "ts", "jsx", "js"];

const config = (phase: string): NextConfig => ({
  pageExtensions: phase === PHASE_DEVELOPMENT_SERVER ? [...baseExtensions, "dev.tsx"] : baseExtensions,
  trailingSlash: true,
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
