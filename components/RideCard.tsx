"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Ride, RideStatus } from "@/content/rides";
import { statusText } from "@/content/rides";
import { imageFor } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Slot } from "./Slot";
import { Badge } from "./Chip";
import { ArrowRight, CheckGlyph, CloseGlyph } from "./glyphs";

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
      <span aria-hidden className={cn("text-[13px] font-extrabold", dark ? "text-white" : "text-muted")}>
        Thrill {level}/5
      </span>
    </div>
  );
}

const statusTone: Record<RideStatus, string> = {
  yes: "bg-lime",
  adult: "bg-aqua",
  no: "bg-white",
  check: "bg-sun",
};

export function RideStatusBadge({ status, note }: { status: RideStatus; note: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border-2 border-navy px-3 py-1 text-[13px] font-extrabold", statusTone[status])}>
      {status === "no" ? <CloseGlyph className="size-4" /> : <CheckGlyph className="size-4" />}
      {statusText[status]}
      <span className="font-bold">· {note}</span>
    </span>
  );
}

const audienceTone = (a: Ride["audience"]) =>
  a === "For action fans" ? "coral" : a === "For little ones" ? "lime" : a === "Calm" ? "aqua" : "sun";

/**
 * Ride card: picture slot, name, thrill meter, height limit, who it is for, one-line promise.
 * Coming-soon rides are grey with a "Notify me" button.
 */
export function RideCard({
  ride,
  check,
  className,
}: {
  ride: Ride;
  check?: { status: RideStatus; note: string };
  className?: string;
}) {
  const [notified, setNotified] = useState(false);
  const soon = ride.comingSoon;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border-2 border-navy shadow-hard transition duration-200 hover:-translate-y-1",
        soon ? "bg-slot" : "bg-white",
        className,
      )}
    >
      <div className={cn("relative border-b-2 border-navy", soon && "opacity-70 grayscale")}>
        <Slot id={ride.art} alt={`Illustration of the ${ride.name}`} />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {soon ? (
            <Badge tone="navy" size="sm">Coming soon</Badge>
          ) : ride.thrill >= 4 ? (
            <Badge tone="coral" size="sm">Hot</Badge>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[26px] leading-none tracking-wide uppercase">{ride.name}</h3>
        </div>
        <p className="text-[16px] text-muted">{ride.promise}</p>
        <ThrillMeter level={ride.thrill} />
        <dl className="flex flex-wrap gap-2 text-[14px] font-extrabold">
          <div className="rounded-full border-2 border-navy bg-ground px-3 py-1">
            <dt className="sr-only">Height</dt>
            <dd>{ride.height}</dd>
          </div>
          <div>
            <dt className="sr-only">Best for</dt>
            <dd>
              <Badge tone={audienceTone(ride.audience)} size="sm" className="py-1 text-[14px]">
                {ride.audience}
              </Badge>
            </dd>
          </div>
        </dl>
        {check ? <RideStatusBadge {...check} /> : null}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          {soon ? (
            <>
              <button
                type="button"
                aria-pressed={notified}
                onClick={() => setNotified((v) => !v)}
                className="relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy bg-white px-5 font-extrabold hover:bg-aqua"
              >
                {notified ? <CheckGlyph /> : null}
                {notified ? "We will tell you" : "Notify me"}
              </button>
              {notified ? <span className="text-[13px] text-muted">Preview: no alert is set up yet.</span> : null}
            </>
          ) : null}
          <Link
            href={`/rides/${ride.slug}/`}
            className="inline-flex min-h-12 items-center gap-1 font-extrabold underline decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:decoration-coral"
            aria-label={`${ride.name}: see details`}
          >
            See details <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
