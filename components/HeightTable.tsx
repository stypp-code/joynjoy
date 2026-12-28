"use client";

import { useState } from "react";
import { rides, type HeightBand } from "@/content/rides";
import { HeightCheck } from "./HeightCheck";
import { RideStatusBadge } from "./RideCard";

/** Height check with every ride's limit and, once a band is picked, the answer for each ride. */
export function HeightTable() {
  const [band, setBand] = useState<HeightBand | null>("100to119");
  return (
    <div>
      <HeightCheck value={band} onChange={setBand} />
      {/* It scrolls sideways on a phone, so the keyboard must be able to reach it. */}
      <div role="region" aria-label="Height limits by ride" tabIndex={0} className="mt-5 overflow-x-auto rounded-card bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
        <table className="w-full min-w-[520px] text-left text-[16px]">
          <caption className="sr-only">Height limits by ride</caption>
          <thead>
            <tr className="bg-navy text-white">
              <th scope="col" className="px-4 py-3 font-extrabold">Ride</th>
              <th scope="col" className="px-4 py-3 font-extrabold">Height limit</th>
              <th scope="col" className="px-4 py-3 font-extrabold">Your child</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((r) => (
              <tr key={r.slug} className="border-b border-navy/10 last:border-0">
                <th scope="row" className="px-4 py-3 font-extrabold">
                  {r.name}
                  {r.comingSoon ? <span className="ml-2 text-[14px] font-bold text-slate">(coming soon)</span> : null}
                </th>
                <td className="px-4 py-3">{r.height}</td>
                <td className="px-4 py-3">{band ? <RideStatusBadge {...r.bands[band]} /> : <span className="text-slate">Pick a height</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
