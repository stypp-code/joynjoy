"use client";

import { useState } from "react";
import { enquiries as sample, enquiryTabs, type EnquiryStatus } from "@/content/admin-sample";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Tabs } from "../Tabs";
import { SampleTag } from "../Chip";
import { AdminHeader, EmptyState, SampleCell, StatusChip, TableFrame, td, th, tr } from "./ui";

type Enquiry = (typeof sample)[number];

export function Enquiries() {
  const toast = useToast();
  const [rows, setRows] = useState<Enquiry[]>(sample);
  const [open, setOpen] = useState<Enquiry | null>(null);

  const setStatus = (id: string, status: EnquiryStatus) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    setOpen((o) => (o && o.id === id ? { ...o, status } : o));
  };

  return (
    <>
      <AdminHeader title="Enquiries" icon="admin-inbox" line="Everything visitors send from the site, in one inbox. Call them back, then mark it." />
      <Tabs
        label="Enquiry types"
        syncHash
        tabs={enquiryTabs.map((t) => {
          const list = rows.filter((x) => x.tab === t.id);
          const fresh = list.filter((x) => x.status === "New").length;
          return {
            id: t.id,
            label: fresh ? `${t.label} (${fresh} new)` : t.label,
            content: list.length ? (
              <TableFrame label={t.label} minWidth={820}>
                <thead>
                  <tr>
                    <th scope="col" className={th}>Reference</th>
                    <th scope="col" className={th}>From</th>
                    <th scope="col" className={th}>Phone</th>
                    <th scope="col" className={th}>About</th>
                    <th scope="col" className={th}>Received</th>
                    <th scope="col" className={th}>Status</th>
                    <th scope="col" className={th}><span className="sr-only">Open</span></th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((x) => (
                    <tr key={x.id} className={tr}>
                      <td className={td}><SampleCell>{x.id}</SampleCell></td>
                      <td className={td}>{x.name}</td>
                      <td className={`${td} whitespace-nowrap tabular-nums`}>{x.phone}</td>
                      <td className={td}>{x.about}</td>
                      <td className={`${td} whitespace-nowrap`}>{x.received}</td>
                      <td className={td}><StatusChip status={x.status} /></td>
                      <td className={td}><Button size="sm" variant="outline" onClick={() => setOpen(x)}>Open</Button></td>
                    </tr>
                  ))}
                </tbody>
              </TableFrame>
            ) : (
              <EmptyState title={`No ${t.label.toLowerCase()} yet`} line="New ones appear here as soon as a visitor sends the form." />
            ),
          };
        })}
      />

      <Dialog side open={open !== null} onClose={() => setOpen(null)} title={open ? `Enquiry ${open.id}` : "Enquiry"}>
        {open ? (
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center gap-2"><StatusChip status={open.status} /><SampleTag /></div>
            <dl className="grid gap-3 text-[16px]">
              <div><dt className="text-[13px] font-extrabold text-muted">From</dt><dd className="font-extrabold">{open.name}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Phone</dt><dd className="font-extrabold tabular-nums">{open.phone}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">About</dt><dd className="font-extrabold">{open.about}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Received</dt><dd>{open.received}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Message</dt><dd className="rounded-tile border-2 border-navy/15 bg-white p-3">{open.message}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                disabled={open.status !== "New"}
                onClick={() => {
                  setStatus(open.id, "Called");
                  toast("Marked as called. Changes saved.");
                }}
              >
                Mark as called
              </Button>
              <Button
                variant="outline"
                disabled={open.status === "Closed"}
                onClick={() => {
                  setStatus(open.id, "Closed");
                  toast("Enquiry closed. Changes saved.");
                }}
              >
                Close enquiry
              </Button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
