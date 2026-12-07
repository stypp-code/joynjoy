import type { NextConfig } from "next";

// Every route is still prerendered at build time (no request-time data).
// Static export was dropped so the built-in image optimizer can serve AVIF and WebP.
const nextConfig: NextConfig = {
  trailingSlash: true,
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
};

export default nextConfig;
