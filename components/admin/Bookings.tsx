"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import {
  adminBookings,
  bookingAmount,
  bookingStatuses,
  dateLabel,
  ticketSummary,
  type AdminBooking,
  type BookingStatus,
} from "@/content/admin-sample";
import { rs } from "@/content/prices";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { SampleTag } from "../Chip";
import { AdminHeader, ConfirmDialog, EmptyState, ErrorState, SampleCell, StatePreview, StatusChip, TableFrame, td, th, tr } from "./ui";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";

export function Bookings() {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<BookingStatus | "">("");
  const [preview, setPreview] = useState<"normal" | "empty" | "error">("normal");
  const [open, setOpen] = useState<AdminBooking | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [rows, setRows] = useState(adminBookings);

  const list = useMemo(() => {
    if (preview === "empty") return [];
    const s = q.trim().toLowerCase();
    return rows.filter(
      (b) =>
        (!s || `${b.id} ${b.guest} ${b.phone}`.toLowerCase().includes(s)) &&
        (!date || b.date === date) &&
        (!status || b.status === status),
    );
  }, [rows, q, date, status, preview]);

  const clear = () => {
    setQ("");
    setDate("");
    setStatus("");
    setPreview("normal");
  };

  return (
    <>
      <AdminHeader title="Bookings" icon="admin-bookings" line="Search, filter and open any booking. All rows are sample data." actions={<StatePreview value={preview} onChange={setPreview} />} />

      <div className="mb-4 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
        <label className="block">
          <span className="mb-1 block text-[14px] font-extrabold">Search</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Booking ID, name or phone" className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[14px] font-extrabold">Visit date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[14px] font-extrabold">Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as BookingStatus | "")} className={input}>
            <option value="">All statuses</option>
            {bookingStatuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <Button variant="ghost" onClick={clear}>Clear</Button>
      </div>

      {preview === "error" ? (
        <ErrorState onRetry={() => setPreview("normal")} />
      ) : list.length === 0 ? (
        <EmptyState
          title="No bookings match"
          line={preview === "empty" ? "There are no bookings yet. New bookings appear here as soon as they are paid." : "Try another date or status, or clear the filters."}
          action={<Button variant="outline" onClick={clear}>Clear filters</Button>}
        />
      ) : (
        <TableFrame label="Bookings" minWidth={900}>
          <thead>
            <tr>
              <th scope="col" className={th}>Booking ID</th>
              <th scope="col" className={th}>Guest</th>
              <th scope="col" className={th}>Phone</th>
              <th scope="col" className={th}>Visit date</th>
              <th scope="col" className={th}>Tickets</th>
              <th scope="col" className={cn(th, "text-right")}>Amount</th>
              <th scope="col" className={th}>Status</th>
              <th scope="col" className={th}><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody>
            {list.map((b) => (
              <tr key={b.id} className={tr}>
                <td className={td}><SampleCell>{b.id}</SampleCell></td>
                <td className={cn(td, "whitespace-nowrap")}>{b.guest}</td>
                <td className={cn(td, "whitespace-nowrap tabular-nums")}>{b.phone}</td>
                <td className={cn(td, "whitespace-nowrap")}>{dateLabel(b.date)}</td>
                <td className={cn(td, "whitespace-nowrap")}>{ticketSummary(b)}</td>
                <td className={cn(td, "text-right tabular-nums")}>{rs(bookingAmount(b))}</td>
                <td className={td}><StatusChip status={b.status} /></td>
                <td className={td}>
                  <Button size="sm" variant="outline" onClick={() => setOpen(b)}>Open</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      )}
      <p className="mt-3 text-[14px] text-muted">{list.length} of {rows.length} sample bookings shown.</p>

      <Dialog side open={open !== null} onClose={() => setOpen(null)} title={open ? `Booking ${open.id}` : "Booking"}>
        {open ? (
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusChip status={open.status} />
              <SampleTag />
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[16px]">
              <div><dt className="text-[13px] font-extrabold text-muted">Guest</dt><dd className="font-extrabold">{open.guest}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Phone</dt><dd className="font-extrabold tabular-nums">{open.phone}</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Visit date</dt><dd className="font-extrabold">{dateLabel(open.date)} 2026</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Booking</dt><dd className="font-extrabold break-all">{open.id}</dd></div>
            </dl>
            <section className="rounded-tile border-2 border-navy/15 bg-white p-4">
              <h3 className="font-extrabold">Tickets</h3>
              <ul className="mt-2 grid gap-1 text-[15px]">
                {open.adult ? <li>{open.adult} x Adult, Rs 789</li> : null}
                {open.child ? <li>{open.child} x Child, Rs 636</li> : null}
                {open.senior ? <li>{open.senior} x Senior citizen, Rs 636</li> : null}
                {open.disabled ? <li>{open.disabled} x Disabled, Rs 636</li> : null}
              </ul>
              <h3 className="mt-4 font-extrabold">Extras</h3>
              <p className="mt-1 text-[15px]">{open.extras.length ? open.extras.join(", ") : "None"} {open.extras.length ? <span className="rounded bg-sun/45 px-1 font-bold">[YOUR PRICES]</span> : null}</p>
              <h3 className="mt-4 font-extrabold">Payment</h3>
              <p className="mt-1 text-[15px]">{open.method}. Tickets {rs(bookingAmount(open))}. Tax: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR TAX RULE]</span></p>
            </section>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="primary" onClick={() => toast("Preview: ticket resent to WhatsApp.")}>Resend ticket</Button>
              <Button variant="outline" onClick={() => toast("Preview: reschedule opens the park calendar.")}>Reschedule</Button>
              <Button variant="outline" disabled={open.status === "Cancelled"} onClick={() => setConfirm(true)}>Cancel booking</Button>
              <Button variant="outline" onClick={() => toast("Preview: print opens when live.")}>Print</Button>
            </div>
          </div>
        ) : null}
      </Dialog>

      <ConfirmDialog
        open={confirm}
        title="Cancel this booking?"
        confirmLabel="Yes, cancel booking"
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          if (!open) return;
          setRows((r) => r.map((x) => (x.id === open.id ? { ...x, status: "Cancelled" } : x)));
          setOpen({ ...open, status: "Cancelled" });
          toast(`Booking ${open.id} cancelled. Changes saved.`);
        }}
      >
        {open ? (
          <>
            <p>
              This cancels booking <strong>{open.id}</strong> for {dateLabel(open.date)}: {ticketSummary(open)}. The QR ticket stops working at the gate and the guest gets a WhatsApp message.
            </p>
            <p className="mt-3">Refund: <span className="rounded bg-sun/45 px-1 font-bold">[YOUR REFUND RULE]</span></p>
          </>
        ) : null}
      </ConfirmDialog>
    </>
  );
}
