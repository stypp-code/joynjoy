"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { SampleTag } from "../Chip";
import { Icon } from "../Slot";
import { CheckGlyph, CloseGlyph, MinusGlyph, PauseGlyph } from "../glyphs";

type Result = "valid" | "used" | "wrong-date" | "not-found";
const order: Result[] = ["valid", "used", "wrong-date", "not-found"];

const looks: Record<Result, { title: string; tone: string; glyph: React.ReactNode; label: string }> = {
  valid: { title: "Valid ticket", tone: "bg-lime", glyph: <CheckGlyph className="size-8" />, label: "Valid" },
  used: { title: "Already used", tone: "bg-sun", glyph: <PauseGlyph className="size-8" />, label: "Already used" },
  "wrong-date": { title: "Wrong date", tone: "bg-coral", glyph: <MinusGlyph className="size-8" />, label: "Wrong date" },
  "not-found": { title: "Ticket not found", tone: "bg-slot", glyph: <CloseGlyph className="size-8" />, label: "Not found" },
};

/** Gate check-in, designed for a phone at 390 wide. Scan cycles through the four results in this preview. */
export function Gate() {
  const toast = useToast();
  const [result, setResult] = useState<Result | null>(null);
  const [next, setNext] = useState(0);
  const [admitted, setAdmitted] = useState(0);

  const scan = () => {
    setResult(order[next % order.length]);
    setNext((n) => n + 1);
  };

  return (
    <div className="mx-auto max-w-[420px]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Icon name="admin-qr-scanner" size={36} />
          <h1 className="font-display text-[34px] leading-none tracking-wide uppercase">Gate check-in</h1>
        </div>
      </div>
      <p className="mb-4 flex items-center justify-between gap-2 rounded-tile border-2 border-navy/15 bg-ground px-4 py-3 text-[16px] font-extrabold">
        <span>Admitted today: {admitted}</span>
        <SampleTag />
      </p>

      {result === null ? (
        <>
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-card border-2 border-navy/15 bg-navy text-white">
            <span aria-hidden className="absolute inset-10 rounded-tile border-4 border-dashed border-aqua" />
            <p className="relative max-w-[60%] text-center text-[16px] font-bold">Camera view. Point at the QR ticket.</p>
          </div>
          <Button variant="primary" size="lg" className="mt-5 w-full min-h-16 text-[20px]" onClick={scan}>
            Scan QR
          </Button>
          <p className="mt-3 text-center text-[14px] text-muted">Preview: each scan shows the next of the four results.</p>
        </>
      ) : (
        <section aria-live="polite" className={cn("rounded-card border-2 border-navy/15 p-5 shadow-hard", looks[result].tone)}>
          <div className="flex items-center gap-3">
            <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-navy/15 bg-white">{looks[result].glyph}</span>
            <div>
              <p className="text-[14px] font-extrabold uppercase">{looks[result].label}</p>
              <h2 className="font-display text-[32px] leading-none tracking-wide uppercase">{looks[result].title}</h2>
            </div>
          </div>
          <div className="mt-5 rounded-tile border-2 border-navy/15 bg-white p-4 text-[17px]">
            {result === "valid" ? (
              <dl className="grid gap-2">
                <div className="flex justify-between gap-3"><dt className="font-bold">Guest</dt><dd className="font-extrabold">Sample Guest A</dd></div>
                <div className="flex justify-between gap-3"><dt className="font-bold">Tickets</dt><dd className="font-extrabold">3 (2 Adult, 1 Child)</dd></div>
                <div className="flex justify-between gap-3"><dt className="font-bold">Booking</dt><dd className="font-extrabold">JNJ-SAMPLE-1001</dd></div>
                <div className="flex justify-between gap-3"><dt className="font-bold">Date</dt><dd className="font-extrabold">Today, Sun 6 Dec</dd></div>
              </dl>
            ) : result === "used" ? (
              <p>This ticket (JNJ-SAMPLE-1002) was scanned at 11:05 AM today at the main gate. Do not admit again. Ask the guest to see the ticket desk.</p>
            ) : result === "wrong-date" ? (
              <p>This ticket (JNJ-SAMPLE-1006) is for Sat 12 Dec. Today is Sun 6 Dec. Send the guest to the ticket desk to reschedule.</p>
            ) : (
              <p>This QR code is not a Joy n Joyy ticket, or it could not be read. Try scanning again, or type the booking ID at the ticket desk.</p>
            )}
          </div>
          <div className="mt-5 grid gap-3">
            {result === "valid" ? (
              <Button
                variant="dark"
                size="lg"
                className="min-h-16 w-full text-[20px]"
                onClick={() => {
                  setAdmitted((a) => a + 3);
                  setResult(null);
                  toast("3 guests admitted");
                }}
              >
                Admit 3 guests
              </Button>
            ) : null}
            <Button variant="outline" size="lg" className="w-full" onClick={() => setResult(null)}>
              Scan next ticket
            </Button>
          </div>
        </section>
      )}

      <div className="mt-8">
        <p className="mb-2 text-[13px] font-extrabold tracking-wide text-muted uppercase">Preview a result</p>
        <div className="grid grid-cols-2 gap-2">
          {order.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={result === r}
              onClick={() => setResult(r)}
              className={cn("min-h-12 rounded-full border-2 border-navy/15 px-3 text-[14px] font-extrabold", result === r ? "bg-navy text-white" : "bg-white")}
            >
              {looks[r].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
