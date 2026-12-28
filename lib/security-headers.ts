import { backendUrl, googleClientId, online, photoOrigin } from "./online";

/**
 * Sent with every page and file. The browser then runs and loads only what this site really uses: its own code,
 * styles and photos, the Google map, and the park's backend while online booking is on, with its pictures and Google's
 * login button when those are set. Links that leave the site (WhatsApp, directions, PayU's page) are ordinary links and
 * are not limited by this.
 * Scripts written into the page are allowed because the pages are built ahead of time, so they cannot carry a one-time code.
 * Strict-Transport-Security is not set here: the host (Vercel) already sends it on https addresses.
 */
export function securityHeaders(development: boolean) {
  // The addresses that Google's documentation names for its button.
  const google = (path: string) => (googleClientId ? ` https://accounts.google.com/gsi/${path}` : "");
  const policy = {
    "default-src": "'self'",
    "script-src": `'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}${google("client")}`,
    "style-src": `'self' 'unsafe-inline'${google("style")}`,
    "img-src": `'self' data:${photoOrigin ? ` ${photoOrigin}` : ""}`,
    // The map's own address: components/MapEmbed.tsx asks for it once, to see whether the browser can reach the map.
    "connect-src": `'self' https://www.google.com/maps${online ? ` ${new URL(backendUrl).origin}${google("")}` : ""}`,
    "frame-src": `https://www.google.com https://maps.google.com${google("")}`,
    "object-src": "'none'",
    "base-uri": "'self'",
    "form-action": "'self'",
    "frame-ancestors": "'none'",
  };
  return [
    { key: "Content-Security-Policy", value: Object.entries(policy).map(([name, allowed]) => `${name} ${allowed}`).join("; ") },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
}
