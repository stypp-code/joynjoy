import type { MetadataRoute } from "next";

/** Served at /manifest.webmanifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Joy n Joyy",
    short_name: "Joy n Joyy",
    description: "Joy n Joyy Water Park, Honnavar: tickets, rides, offers and how to get here.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f8fc",
    theme_color: "#0b1f4d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
