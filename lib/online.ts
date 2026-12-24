/**
 * The one switch for login and online booking. It is off unless NEXT_PUBLIC_ONLINE_BOOKING is exactly "on" when
 * the site is built. While it is off the site calls no server, and bookings go through WhatsApp.
 * Turning it on also needs NEXT_PUBLIC_BACKEND_URL, the address of the park's backend. Neither value is a secret.
 */
export const online = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on";
export const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";

/** Stops a build that has the switch on without a usable address, so that a customer never finds out first. */
export function checkBackendUrl() {
  if (!online) return;
  const url = URL.canParse(backendUrl) ? new URL(backendUrl) : null;
  const local = url && ["localhost", "127.0.0.1"].includes(url.hostname);
  if (!url || url.search || url.hash || url.username || (url.protocol !== "https:" && !local)) {
    throw new Error("NEXT_PUBLIC_ONLINE_BOOKING is on, so NEXT_PUBLIC_BACKEND_URL must be the backend's https address.");
  }
}
