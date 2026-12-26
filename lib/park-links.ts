import { site } from "@/content/site";

// The WhatsApp number and social pages that the admin has set. The backend's settings fill this while online booking is
// on. What is missing there, or cannot be used, keeps the website's own value from content/site.ts.

type Social = (typeof site.social)[number]["label"];
export type ParkLinks = { /** Digits only, with the country code. */ whatsapp: string } & Partial<Record<Social, string>>;

export const ownLinks: ParkLinks = { whatsapp: site.whatsappHref.replace("https://wa.me/", "") };
let links = ownLinks;
const listeners = new Set<() => void>();

export const currentLinks = () => links;
export const onLinksChange = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

const hosts: Record<Social, RegExp> = {
  Instagram: /^(www\.)?instagram\.com$/,
  YouTube: /^((www|m)\.)?youtube\.com$|^youtu\.be$/,
  Facebook: /^((www|m|web)\.)?facebook\.com$|^(www\.)?fb\.com$/,
};

/** A page on the network itself. An address without https:// gets it, and anything else is not used. */
function socialPage(value: unknown, host: RegExp) {
  const given = typeof value === "string" ? value.trim().replace(/^http:/i, "https:") : "";
  const address = /^[a-z][a-z\d+.-]*:/i.test(given) ? given : `https://${given}`;
  if (!given || !URL.canParse(address)) return;
  const url = new URL(address);
  const usable = url.protocol === "https:" && !url.port && !url.username && !url.password && host.test(url.hostname) && url.pathname.length > 1;
  return usable ? url.href : undefined;
}

/** All digits with the country code. A 10-digit mobile number is Indian. */
function whatsappNumber(value: unknown) {
  const digits = String(value ?? "").replace(/[\s()+.-]/g, "").replace(/^0+/, "");
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  return /^\d{11,15}$/.test(digits) ? digits : undefined;
}

/** Takes `socialMeta` of the backend's settings. The admin keeps the WhatsApp number in its field `linkedIn`. */
export function setParkLinks(meta: unknown) {
  const given = (typeof meta === "object" && meta !== null ? meta : {}) as Record<string, unknown>;
  links = {
    whatsapp: whatsappNumber(given.linkedIn) ?? ownLinks.whatsapp,
    Instagram: socialPage(given.instagram, hosts.Instagram),
    YouTube: socialPage(given.youtube, hosts.YouTube),
    Facebook: socialPage(given.facebook, hosts.Facebook),
  };
  listeners.forEach((listener) => listener());
}

/** The admin's address in place of one of the website's own. Every other address stays as it is. */
export function currentHref(href: string, { whatsapp, ...pages }: ParkLinks) {
  if (href.startsWith(site.whatsappHref)) return href.replace(ownLinks.whatsapp, whatsapp);
  const own = site.social.find((s) => s.href === href);
  return (own && pages[own.label]) ?? href;
}
