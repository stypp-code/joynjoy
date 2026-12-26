"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { site } from "@/content/site";
import { BackendError, getPaymentStatus, type PaymentStatus } from "@/lib/backend";

/** Seconds before each question. PayU's confirmation can reach the park after the visitor is back. */
const waits = [0, 3, 5, 10, 20];

/** The result that the server has stored for a booking. It stays null while that is not known. */
export function usePaymentStatus(id: string) {
  const [found, setFound] = useState<{ id: string; answer: PaymentStatus } | null>(null);
  useEffect(() => {
    if (!id) return;
    let left = false;
    let timer = 0;
    const ask = async (turn: number) => {
      try {
        const answer = await getPaymentStatus(id);
        if (left) return;
        setFound({ id, answer });
        if (answer.status !== "pending") return; // settled
      } catch (e) {
        if (left || (e instanceof BackendError && e.trouble === "refused")) return; // no such booking
      }
      if (turn + 1 < waits.length) timer = window.setTimeout(ask, waits[turn + 1] * 1000, turn + 1);
    };
    timer = window.setTimeout(ask, 0, 0);
    return () => {
      left = true;
      window.clearTimeout(timer);
    };
  }, [id]);
  return found?.id === id ? found.answer : null;
}

/** A final result in words. Nothing for a payment that is not settled. */
export const paymentWords: Partial<Record<PaymentStatus["status"], { title: string; text: string }>> = {
  success: { title: "This booking is paid", text: "We have received your payment. Do not pay again, and keep your booking number." },
  failure: { title: "This booking is not paid", text: "The payment did not go through. If money has left your account, do not pay again. Call the park and give your booking number." },
  "refund-initiated": { title: "A refund was started", text: "Call the park if you have a question about it, and give your booking number." },
};

/** Once a payment page was asked for, and the result is not known: what to do now. */
export function AskedToPay({ canReopen, refusal }: { canReopen: boolean; refusal?: string }) {
  const call = <a href={site.phoneHref} className="font-extrabold whitespace-nowrap underline underline-offset-4">{site.phone}</a>;
  return (
    <div role="status" className="mt-4 rounded-tile bg-sun/25 p-4 text-[17px] leading-relaxed">
      <p className="font-extrabold">{canReopen ? "If you have paid, do not pay again." : "We could not open the payment page."}</p>
      {canReopen ? (
        <p className="mt-1">We do not have the result of your payment yet. Call the park on {call} with your booking number, and our team checks it.</p>
      ) : refusal ? (
        <p className="mt-1">{refusal} If you need help, call the park on {call} with your booking number.</p>
      ) : (
        <p className="mt-1">Your booking is still saved. Call the park on {call} with your booking number, and our team tells you how to pay. If a payment link reaches you, ask them before you use it.</p>
      )}
    </div>
  );
}

/** The long booking ID at the end of the address. */
const idInAddress = () => /\/([a-f\d]{24})\/?$/i.exec(window.location.pathname)?.[1] ?? "";

/**
 * On the page to which PayU sends visitors back. Anyone can type its address, so the words "success" and "failed" in it
 * prove nothing: only the server's stored answer is shown. Until there is one, the page's own text stays.
 */
export function PaymentResult({ children }: { children: ReactNode }) {
  const id = useSyncExternalStore(() => () => {}, idInAddress, () => "");
  const answer = usePaymentStatus(id);
  const words = answer && paymentWords[answer.status];
  return (
    <div aria-live="polite">
      {words ? (
        <>
          <h2 className="font-splash text-[28px] leading-none uppercase">{words.title}</h2>
          <p className="mt-4 text-[17px]">Booking number <strong className="text-[20px]">{answer.reference}</strong></p>
          <p className="mt-3 text-[17px] leading-relaxed">{words.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref} size="lg">Call {site.phone}</Button>
            <Button href="/account/" variant="outline" size="lg">My bookings</Button>
          </div>
        </>
      ) : children}
    </div>
  );
}
