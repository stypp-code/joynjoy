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
      <div className="mt-5 overflow-x-auto rounded-card border-2 border-navy bg-white">
        <table className="w-full min-w-[520px] text-left text-[16px]">
          <caption className="sr-only">Height limits by ride</caption>
          <thead>
            <tr className="border-b-2 border-navy bg-ground">
              <th scope="col" className="px-4 py-3 font-extrabold">Ride</th>
              <th scope="col" className="px-4 py-3 font-extrabold">Height limit</th>
              <th scope="col" className="px-4 py-3 font-extrabold">Your child</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((r) => (
              <tr key={r.slug} className="border-b border-navy/15 last:border-0">
                <th scope="row" className="px-4 py-3 font-extrabold">
                  {r.name}
                  {r.comingSoon ? <span className="ml-2 text-[13px] font-bold text-muted">(coming soon)</span> : null}
                </th>
                <td className="px-4 py-3">{r.height}</td>
                <td className="px-4 py-3">{band ? <RideStatusBadge {...r.bands[band]} /> : <span className="text-muted">Pick a height</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
