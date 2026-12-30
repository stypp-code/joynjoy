"use client";

import { useState } from "react";
import { rides, type HeightBand, type Ride } from "@/content/rides";
import { HeightCheck } from "./HeightCheck";
import { RideStatusBadge } from "./RideCard";

/** One ride's answer. A ride that is not open yet, or that only the team can answer for, says so whatever the height. */
function Answer({ ride, band }: { ride: Ride; band: HeightBand | null }) {
  if (band || ride.comingSoon || ride.askTeam) return <RideStatusBadge ride={ride} band={band ?? "121plus"} />;
  return <span className="text-slate">Pick a height</span>;
}

/** Height check with every ride's limit and, once a band is picked, the answer for each ride. */
export function HeightTable() {
  const [band, setBand] = useState<HeightBand | null>("100to119");
  return (
    <div>
      <HeightCheck value={band} onChange={setBand} />
      {/* All three columns fit on a phone. With larger text it can scroll sideways, so the keyboard must be able to reach it. */}
      <div role="region" aria-label="Height limits by ride" tabIndex={0} className="mt-5 overflow-x-auto rounded-card bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
        <table className="w-full text-left text-[14px] md:text-[16px]">
          <caption className="sr-only">Height limits by ride</caption>
          <thead>
            <tr className="bg-navy text-white">
              <th scope="col" className="px-2 py-3 md:px-4 font-extrabold">Ride</th>
              <th scope="col" className="px-2 py-3 md:px-4 font-extrabold">Height limit</th>
              <th scope="col" className="px-2 py-3 md:px-4 font-extrabold">Your child</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((r) => (
              <tr key={r.slug} className="border-b border-navy/10 last:border-0">
                <th scope="row" className="px-2 py-3 md:px-4 font-extrabold">
                  {r.name}
                </th>
                <td className="px-2 py-3 md:px-4">{r.height}</td>
                <td className="w-[42%] px-2 py-3 md:w-auto md:px-4 max-md:[&>span]:px-2"><Answer ride={r} band={band} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
