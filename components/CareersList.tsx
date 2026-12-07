"use client";

import { useState } from "react";
import { careersEmail, jobTeams, jobTerms, type Job } from "@/content/jobs";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { EnquiryForm } from "./forms";
import { Icon } from "./Slot";

/** Open positions grouped by team. "Apply" opens a short form that sends the application on WhatsApp, or email. */
export function CareersList() {
  const [role, setRole] = useState<{ team: string; job: Job } | null>(null);
  const mailto = (job: Job) =>
    `mailto:${careersEmail}?subject=${encodeURIComponent(`Job application: ${job.title}`)}`;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {jobTeams.map((t, ti) => (
          <section key={t.team} aria-labelledby={`team-${ti}`} className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-6">
            <h3 id={`team-${ti}`} className="flex items-baseline justify-between gap-3 font-splash text-[26px] leading-none uppercase">
              {t.team}
              <span className="font-body text-[15px] font-extrabold tracking-normal text-slate normal-case">
                {t.jobs.length} {t.jobs.length === 1 ? "role" : "roles"}
              </span>
            </h3>
            <ul className="mt-4 divide-y divide-navy/10">
              {t.jobs.map((j) => (
                <li key={j.title} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="min-w-0 flex-1 basis-[220px]">
                    <p className="text-[17px] leading-snug font-extrabold">{j.title}</p>
                    <p className="mt-1 text-[15px] leading-[1.5]">{j.summary}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[14px] text-slate">
                      <Icon name="map-pin" size={18} /> {j.location} · Full-time
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => setRole({ team: t.team, job: j })} arrow>
                    Apply
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-6 text-[15px] text-slate">{jobTerms}.</p>
      <Dialog open={role !== null} onClose={() => setRole(null)} title={role ? `Apply: ${role.job.title}` : "Apply"}>
        {role ? (
          <>
            <p className="mb-4 text-[16px]">
              {role.team}, {role.job.location}. {jobTerms}. Tell us about yourself: the form opens WhatsApp with your details, ready to send.
            </p>
            <EnquiryForm
              key={`${role.team}-${role.job.title}`}
              subject={`${role.job.title} (${role.team})`}
              title="Job application"
              fields={["name", "phone", "email", "message"]}
            />
            <p className="mt-4 text-[15px]">
              Prefer email? Send your CV to{" "}
              <a href={mailto(role.job)} className="font-extrabold underline underline-offset-4">
                {careersEmail}
              </a>
              .
            </p>
          </>
        ) : null}
      </Dialog>
    </>
  );
}
