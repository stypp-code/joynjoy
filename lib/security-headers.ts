import { backendUrl, online, photoOrigin } from "./online";

/**
 * Sent with every page and file. The browser then runs and loads only what this site really uses: its own code,
 * styles and photos, the Google map, and the park's backend while online booking is on, with its pictures when their
 * address is set. Links that leave the site (WhatsApp, directions, PayU's page) are ordinary links and are not limited
 * by this.
 * Scripts written into the page are allowed because the pages are built ahead of time, so they cannot carry a one-time code.
 * Strict-Transport-Security is not set here: the host (Vercel) already sends it on https addresses.
 */
export function securityHeaders(development: boolean) {
  const policy = {
    "default-src": "'self'",
    "script-src": `'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
    "style-src": "'self' 'unsafe-inline'",
    "img-src": `'self' data:${photoOrigin ? ` ${photoOrigin}` : ""}`,
    "connect-src": online ? `'self' ${new URL(backendUrl).origin}` : "'self'",
    "frame-src": "https://www.google.com https://maps.google.com",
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
