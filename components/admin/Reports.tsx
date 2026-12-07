"use client";

import { useState } from "react";
import { coupons, lastSevenDays, salesByType } from "@/content/admin-sample";
import { rs } from "@/content/prices";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { SampleTag } from "../Chip";
import { AdminHeader, ErrorState, Ph, TableFrame, td, th, tr } from "./ui";
import { BarChart } from "./BarChart";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";

export function Reports() {
  const toast = useToast();
  const [from, setFrom] = useState("2026-11-30");
  const [to, setTo] = useState("2026-12-06");
  const [failed, setFailed] = useState(false);
  const total = salesByType.reduce((n, r) => n + r.tickets * r.price, 0);

  return (
    <>
      <AdminHeader
        title="Reports"
        icon="admin-bar-chart"
        line={<>Sales for the dates you pick. Sample numbers. <SampleTag /></>}
        actions={<Button variant="primary" onClick={() => toast("Preview: the CSV file downloads when the panel is live.")}>Download CSV</Button>}
      />
      <div className="mb-6 flex flex-wrap items-end gap-3">
        <label className="block w-44"><span className="mb-1 block text-[14px] font-extrabold">From</span>
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={input} /></label>
        <label className="block w-44"><span className="mb-1 block text-[14px] font-extrabold">To</span>
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={input} /></label>
        <label className="flex min-h-12 items-center gap-2 rounded-full border-2 border-dashed border-navy px-3 text-[14px] font-bold">
          <input type="checkbox" checked={failed} onChange={(e) => setFailed(e.target.checked)} className="size-5 accent-navy" />
          Preview: error state
        </label>
      </div>

      {failed ? (
        <ErrorState onRetry={() => setFailed(false)} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <section aria-labelledby="type-h">
            <h2 id="type-h" className="mb-3 text-[18px] font-extrabold">Sales by ticket type</h2>
            <TableFrame label="Sales by ticket type" minWidth={480}>
              <thead>
                <tr>
                  <th scope="col" className={th}>Ticket type</th>
                  <th scope="col" className={`${th} text-right`}>Tickets</th>
                  <th scope="col" className={`${th} text-right`}>Price</th>
                  <th scope="col" className={`${th} text-right`}>Sales</th>
                </tr>
              </thead>
              <tbody>
                {salesByType.map((r) => (
                  <tr key={r.type} className={tr}>
                    <th scope="row" className={`${td} font-extrabold`}>{r.type}</th>
                    <td className={`${td} text-right tabular-nums`}>{r.tickets}</td>
                    <td className={`${td} text-right tabular-nums`}>{rs(r.price)}</td>
                    <td className={`${td} text-right tabular-nums`}>{rs(r.tickets * r.price)}</td>
                  </tr>
                ))}
                <tr className="h-12 bg-ground font-extrabold">
                  <th scope="row" className={td}>Total</th>
                  <td className={`${td} text-right tabular-nums`}>{salesByType.reduce((n, r) => n + r.tickets, 0)}</td>
                  <td className={td} />
                  <td className={`${td} text-right tabular-nums`}>{rs(total)}</td>
                </tr>
              </tbody>
            </TableFrame>
            <p className="mt-2 text-[14px] text-muted">Before tax. Tax: <Ph>[YOUR TAX RULE]</Ph></p>
          </section>

          <section aria-labelledby="day-h" className="rounded-card border-2 border-navy/15 bg-white p-5">
            <h2 id="day-h" className="mb-8 text-[18px] font-extrabold">Tickets sold by day</h2>
            <BarChart label="Tickets sold by day" unit="Tickets" data={lastSevenDays.map((d) => ({ label: d.day, value: d.tickets }))} />
          </section>

          <section aria-labelledby="coupon-h" className="xl:col-span-2">
            <h2 id="coupon-h" className="mb-3 text-[18px] font-extrabold">Coupon use</h2>
            <TableFrame label="Coupon use" minWidth={560}>
              <thead>
                <tr>
                  <th scope="col" className={th}>Code</th>
                  <th scope="col" className={th}>Audience</th>
                  <th scope="col" className={`${th} text-right`}>Times used</th>
                  <th scope="col" className={th}>Discount</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((c) => (
                  <tr key={c.code} className={tr}>
                    <th scope="row" className={`${td} font-extrabold`}>{c.code}</th>
                    <td className={td}>{c.audience}</td>
                    <td className={`${td} text-right tabular-nums`}>{c.used}</td>
                    <td className={td}><Ph>{c.discount}</Ph></td>
                  </tr>
                ))}
              </tbody>
            </TableFrame>
          </section>
        </div>
      )}
    </>
  );
}
