"use client";

import { useState } from "react";
import { jobLocation, jobTeams } from "@/content/jobs";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { EnquiryForm } from "./forms";
import { Icon } from "./Slot";

/** Roles grouped by team. "Apply" opens an application screen (preview only, nothing is sent). */
export function CareersList() {
  const [role, setRole] = useState<{ team: string; title: string } | null>(null);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {jobTeams.map((t) => (
          <section key={t.team} aria-labelledby={`team-${t.team}`} className="rounded-card border-2 border-navy bg-white p-5 shadow-hard">
            <h3 id={`team-${t.team}`} className="font-display text-[26px] leading-none tracking-wide uppercase">
              {t.team}
            </h3>
            <ul className="mt-4 divide-y-2 divide-navy/10">
              {t.roles.map((r) => (
                <li key={r} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-[17px] font-extrabold">
                      {r.startsWith("[") ? <span className="rounded bg-sun/45 px-1">{r}</span> : r}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[15px] text-muted">
                      <Icon name="map-pin" size={20} /> {jobLocation}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => setRole({ team: t.team, title: r })} arrow>
                    Apply
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Dialog open={role !== null} onClose={() => setRole(null)} title={role ? `Apply: ${role.title}` : "Apply"}>
        {role ? (
          <>
            <p className="mb-4 text-[16px]">
              {role.team} team, {jobLocation}. Tell us about yourself and we will call you back.
            </p>
            <EnquiryForm
              key={`${role.team}-${role.title}`}
              subject={`${role.title} (${role.team})`}
              fields={["name", "phone", "email", "file", "message"]}
              submitLabel="Send application"
            />
          </>
        ) : null}
      </Dialog>
    </>
  );
}
