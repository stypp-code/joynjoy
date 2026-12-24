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

/** Stops a build that has a switch on without usable addresses, so that a customer never finds out first. */
export function checkSettings() {
  if (onlinePayment && !paymentHosts.every((host) => /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host))) {
    throw new Error("NEXT_PUBLIC_PAYMENT_HOSTS takes exact host names only, such as pay.example.com. No https://, paths, ports or wildcards.");
  }
  if (!online) return;
  const url = URL.canParse(backendUrl) ? new URL(backendUrl) : null;
  const local = url && ["localhost", "127.0.0.1"].includes(url.hostname);
  if (!url || url.search || url.hash || url.username || (url.protocol !== "https:" && !local)) {
    throw new Error("NEXT_PUBLIC_ONLINE_BOOKING is on, so NEXT_PUBLIC_BACKEND_URL must be the backend's https address.");
  }
}
