"use client";

import { useEffect, useSyncExternalStore, type ComponentProps } from "react";
import { afterLoad } from "@/lib/after-load";
import { currentHref, currentLinks, onLinksChange, ownLinks } from "@/lib/park-links";

const useParkLinks = () => useSyncExternalStore(onLinksChange, currentLinks, () => ownLinks);

/** Asks for the admin's links once, after everything else. Without an answer the website keeps its own. */
export function useAdminLinks() {
  useEffect(() => {
    // Written out, so that a build without online booking leaves out the code for the server.
    if (process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on") return afterLoad(() => void import("@/lib/backend").then((backend) => backend.loadParkLinks()).catch(() => {}));
  }, []);
}

/** A link that leaves the website. To WhatsApp or a social page of the park, it goes to the one that the admin has set. */
export function ParkLink({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  return <a href={currentHref(href, useParkLinks())} target="_blank" rel="noopener noreferrer" {...rest} />;
}

const spoken = (number: string) => (/^91\d{10}$/.test(number) ? `+91 ${number.slice(2, 7)} ${number.slice(7)}` : `+${number}`);

/** The number that the website's WhatsApp messages go to. */
export function WhatsAppNumber() {
  return <span className="whitespace-nowrap">{spoken(useParkLinks().whatsapp)}</span>;
}

const note = "text-[14px] font-bold text-slate no-underline";

/** Beside a phone number that is also the WhatsApp number. */
export function WhatsAppNote({ phone }: { phone: string }) {
  return phone === `tel:+${useParkLinks().whatsapp}` ? <span className={note}>(Phone and WhatsApp)</span> : null;
}

/** The WhatsApp number on a line of its own, when it is none of the phone numbers. */
export function OtherWhatsApp({ phones }: { phones: string[] }) {
  const { whatsapp } = useParkLinks();
  if (phones.includes(`tel:+${whatsapp}`)) return null;
  return <dd className="flex min-h-11 items-center gap-2 font-extrabold">{spoken(whatsapp)} <span className={note}>(WhatsApp)</span></dd>;
}
