"use client";

import Link from "next/link";
import Image from "next/image";
import type { HeightBand, Ride, RideStatus } from "@/content/rides";
import { imageFor } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Slot } from "./Slot";
import { ArrowRight, CheckGlyph, CloseGlyph } from "./glyphs";
import { whatsappLink } from "@/lib/whatsapp";
import { ParkLink } from "./ParkLink";

/** Thrill meter, one to five. Uses ICON-thrill-bolt once supplied, plain segments until then. */
export function ThrillMeter({ level, dark, className }: { level: number; dark?: boolean; className?: string }) {
  const bolt = imageFor("ICON-thrill-bolt");
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="sr-only">Thrill level {level} of 5</span>
      <span aria-hidden className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) =>
          bolt ? (
            <Image key={i} src={bolt} alt="" width={20} height={20} className={i <= level ? "" : "opacity-25"} />
          ) : (
            <span
              key={i}
              className={cn(
                "h-4 w-3 -skew-x-12 rounded-[3px] border-2",
                dark ? "border-white" : "border-navy",
                i <= level ? (level >= 4 ? "bg-coral" : "bg-sun") : dark ? "bg-transparent" : "bg-white",
              )}
            />
          ),
        )}
      </span>
      <span aria-hidden className={cn("text-[14px] font-extrabold", dark ? "text-white" : "text-slate")}>
        Thrill {level}/5
      </span>
    </div>
  );
}

const statusTone: Record<RideStatus, string> = {
  yes: "bg-teal/35",
  adult: "bg-sun/45",
  no: "bg-coral/15",
  check: "bg-ground",
  ask: "bg-ground",
};

/** The answer for one height, said once. A ride that is not open yet says so first; `full` adds the reason, or the answer for later. */
export function RideStatusBadge({ ride, band, full }: { ride: Ride; band: HeightBand; full?: boolean }) {
  const { status, answer, why } = ride.bands[band];
  if (ride.comingSoon) {
    return (
      <span className="inline-flex rounded-2xl bg-sun/45 px-3 py-1 text-[14px] font-extrabold">
        {full ? `Not open yet. When it opens: ${answer[0].toLowerCase()}${answer.slice(1)}.` : "Not open yet"}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-1.5 rounded-2xl px-3 py-1 text-[14px] font-extrabold", statusTone[status])}>
      {status === "no" ? <CloseGlyph className="size-4" /> : status === "ask" ? null : <CheckGlyph className="size-4" />}
      {answer}
      {full && why ? <span className="font-bold">· {why}</span> : null}
    </span>
  );
}

export function RideCard({
  ride,
  band,
  listing = false,
  priority,
  className,
}: {
  ride: Ride;
  listing?: boolean;
  /** Load this photo first: it is on screen when the page opens. */
  priority?: boolean;
  /** The height picked in the filter: the card then shows the answer for it. */
  band?: HeightBand;
  className?: string;
}) {
  const soon = ride.comingSoon;
  const detailHref = `/rides/${ride.slug}/`;
  const enquiryOnly = listing && soon;
  const ask = soon && (
    <ParkLink className={enquiryOnly ? "ride-details-button" : "ride-opening"} href={whatsappLink(`Tell me when the ${ride.name} opens`, {})}>
      Ask when it opens <span className="sr-only">(opens WhatsApp)</span>
    </ParkLink>
  );
  return (
    <article className={cn("visitor-ride-card", soon && "ride-upcoming", className)}>
      <div className="ride-cover">
        <Slot id={ride.art} fill alt={ride.name} caption={ride.name} priority={priority}
          sizes="(min-width: 1472px) 440px, (min-width: 1280px) 31vw, (min-width: 768px) 46vw, 92vw" />
        <span className="ride-audience">{soon ? "Coming soon" : ride.audience}</span>
      </div>
      <div className="ride-information">
        <h3>{enquiryOnly ? <Link href={detailHref}>{ride.name}</Link> : ride.name}</h3>
        <p>{ride.promise}</p>
        {band && <RideStatusBadge ride={ride} band={band} />}
        {!enquiryOnly && ask}
        {/* These come last, so that they are level on all the cards of a row. */}
        <div className="ride-safety">
          <span><strong>Height</strong> {ride.height}</span>
          {ride.thrill ? <ThrillMeter level={ride.thrill} /> : <span><strong>Age</strong> {ride.age}</span>}
        </div>
        {enquiryOnly && ask}
        {!enquiryOnly && <Link href={detailHref} className="ride-details-button" aria-label={`Ride details for ${ride.name}`}>
          Ride details <ArrowRight />
        </Link>}
      </div>
    </article>
  );
}
