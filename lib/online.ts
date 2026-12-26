/**
 * The one switch for login and online booking. It is off unless NEXT_PUBLIC_ONLINE_BOOKING is exactly "on" when
 * the site is built. While it is off the site calls no server, and bookings go through WhatsApp.
 * Turning it on also needs NEXT_PUBLIC_BACKEND_URL, the address of the park's backend. Neither value is a secret.
 */
export const online = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on";
export const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";

/**
 * The second switch, for paying a saved booking on PayU's page. It needs three things at build time: the first switch,
 * NEXT_PUBLIC_ONLINE_PAYMENT exactly "on", and at least one host name in NEXT_PUBLIC_PAYMENT_HOSTS. That list holds the
 * exact names of PayU's payment pages, separated by commas. It stays empty until PayU confirms them, which keeps
 * payment closed even when the switch is on.
 */
export const paymentHosts = (process.env.NEXT_PUBLIC_PAYMENT_HOSTS ?? "").split(",").map((host) => host.trim().toLowerCase()).filter(Boolean);
export const onlinePayment = online && process.env.NEXT_PUBLIC_ONLINE_PAYMENT === "on" && paymentHosts.length > 0;

/**
 * Optional, and only with the first switch: NEXT_PUBLIC_PHOTO_ORIGIN, the address from which the backend's pictures come,
 * such as https://bucket.s3.example.com. The home banners of the admin are shown only from there. Without it the homepage
 * keeps its own photos. It is not a secret.
 */
export const photoOrigin = online ? (process.env.NEXT_PUBLIC_PHOTO_ORIGIN ?? "").trim().replace(/\/$/, "") : "";

/**
 * Optional, and only with the first switch: NEXT_PUBLIC_GOOGLE_CLIENT_ID, the public client ID of the park's Google login.
 * It must be the same as the backend's GOOGLE_CLIENT_ID. Without it the login pages have no Google button.
 */
export const googleClientId = online ? (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "").trim() : "";

/** An https address without anything that does not belong there. A server on this computer may use http. */
const usable = (address: string) => {
  const url = URL.canParse(address) ? new URL(address) : null;
  return !!url && !url.search && !url.hash && !url.username && (url.protocol === "https:" || (url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)));
};

/** Stops a build that has a switch on without usable addresses, so that a customer never finds out first. */
export function checkSettings() {
  if (onlinePayment && !paymentHosts.every((host) => /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host))) {
    throw new Error("NEXT_PUBLIC_PAYMENT_HOSTS takes exact host names only, such as pay.example.com. No https://, paths, ports or wildcards.");
  }
  if (!online) return;
  if (!usable(backendUrl)) throw new Error("NEXT_PUBLIC_ONLINE_BOOKING is on, so NEXT_PUBLIC_BACKEND_URL must be the backend's https address.");
  if (photoOrigin && !(usable(photoOrigin) && new URL(photoOrigin).origin === photoOrigin)) {
    throw new Error("NEXT_PUBLIC_PHOTO_ORIGIN takes only the start of the pictures' address, such as https://bucket.s3.example.com, without a path.");
  }
  if (googleClientId && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(googleClientId)) {
    throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID must be the public client ID, which ends in .apps.googleusercontent.com. Never put the client secret here.");
  }
}
