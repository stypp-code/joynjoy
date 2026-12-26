"use client";

import { useEffect, useState } from "react";
import { exactInr } from "@/content/prices";
import { site } from "@/content/site";
import { BackendError, explain, getAccount, type Account, type BookingStatus, type ListedBooking } from "@/lib/backend";
import { onlinePayment } from "@/lib/online";
import { endSession, useIsGoogleSession, useSession } from "@/lib/session";
import { AskedToPay, paymentWords, usePaymentStatus } from "../booking/PaymentResult";
import { usePayment } from "../booking/use-payment";
import { Button } from "../Button";

const statusWords: Record<BookingStatus, { label: string; tone: string }> = {
  success: { label: "Confirmed", tone: "bg-teal" },
  pending: { label: "Not paid yet", tone: "bg-sun" },
  failure: { label: "Payment not completed", tone: "bg-coral" },
  "refund-initiated": { label: "Refund started", tone: "bg-line" },
  other: { label: "Ask the park", tone: "bg-line" },
};

/** DD/MM/YY as a readable date, or as it was stored. */
function longDate(value: string) {
  const [d, m, y] = value.split("/").map(Number);
  const date = new Date((y < 100 ? 2000 : 0) + y, m - 1, d);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

const clock = (time: number) => new Date(time).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });

/** Paying an unpaid booking from the list. The server gives one payment page for each booking, so this cannot open a second. */
function PayBooking({ booking: b, until, pay }: { booking: ListedBooking; until: number; pay: ReturnType<typeof usePayment> }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(timer);
  }, []);
  const open = () => void pay.open();
  if (pay.asked) {
    return (
      <>
        <AskedToPay canReopen={pay.canReopen} refusal={pay.refusal} />
        {pay.again || pay.canReopen ? (
          <Button className="mt-4 w-full" variant="outline" loading={pay.busy} onClick={open}>{pay.again ? "Try again" : "Not paid, open it again"}</Button>
        ) : null}
      </>
    );
  }
  if (now >= until && !pay.busy) {
    return <p className="mt-4 text-[16px]">This booking cannot be paid online now. If you have not paid, please make a new booking. If you have paid, call the park.</p>;
  }
  return (
    <>
      {pay.problem ? <p role="alert" className="mt-4 border-l-4 border-coral pl-3 text-[16px] font-bold text-coral-ink">{pay.problem}</p> : null}
      <Button className="mt-4 w-full" arrow loading={pay.busy} onClick={open}>Pay {exactInr(b.total)}<span className="sr-only"> for booking {b.reference}</span></Button>
      <p className="mt-3 text-[15px]">
        You pay on PayU&rsquo;s own page. Pay only once: if you have already paid, call the park.
        {Number.isFinite(until) ? ` We keep your place until ${clock(until)}.` : ""}
      </p>
    </>
  );
}

function BookingCard({ booking: b }: { booking: ListedBooking }) {
  const pay = usePayment(b.id, true);
  const unpaid = onlinePayment && b.payUntil !== undefined;
  // After a visit to PayU's page, ask the server for the result, as the booking page does.
  const answer = usePaymentStatus(unpaid && (pay.canReopen || pay.refusal) && !pay.busy ? b.id : "");
  const result = pay.found ?? answer;
  const settled = unpaid && result ? paymentWords[result.status] : undefined;
  const status = settled ? result!.status : b.status;
  return (
    <li className="rounded-tile border-2 border-navy/15 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[18px] font-extrabold">{longDate(b.date)}</p>
        <span className={`rounded-full px-3 py-1 text-[14px] font-extrabold text-navy ${statusWords[status].tone}`}>{statusWords[status].label}</span>
      </div>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[16px]">
        <dt className="text-slate">Booking</dt><dd className="font-extrabold">{b.reference}</dd>
        <dt className="text-slate">Tickets</dt><dd className="font-extrabold">{b.ticketCount}</dd>
        <dt className="text-slate">Total</dt><dd className="font-extrabold">{exactInr(b.total)}</dd>
      </dl>
      {settled ? <p role="status" className="mt-4 text-[16px] font-bold">{settled.text}</p> : unpaid ? <PayBooking booking={b} until={b.payUntil!} pay={pay} /> : null}
    </li>
  );
}

type Loaded = { session: string; account?: Account; problem?: string };

/** The logged-in customer's bookings, or the way in. */
export function MyBookings() {
  const session = useSession();
  const google = useIsGoogleSession();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [ended, setEnded] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!session) return;
    let current = true;
    getAccount(session).then(
      (account) => current && setLoaded({ session, account }),
      (error: unknown) => {
        if (!current) return;
        if (error instanceof BackendError && error.trouble === "signed-out") {
          setEnded(true);
          endSession(session);
        } else setLoaded({ session, problem: explain(error) });
      },
    );
    return () => {
      current = false;
    };
  }, [session, attempt]);

  // Never shows one customer's bookings to the next person who logs in here.
  const mine = session && loaded?.session === session ? loaded : null;

  let body;
  if (session === "") {
    body = (
      <>
        <p className="mt-3 text-[17px] leading-relaxed" role={ended ? "status" : undefined}>
          {ended ? "Your login has ended. Please log in again to see your bookings." : "Log in to see the bookings made with your email and mobile number."}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button href="/login/">Log in</Button>
          <Button href="/signup/" variant="outline">Create an account</Button>
        </div>
      </>
    );
  } else if (mine?.problem) {
    body = (
      <>
        <p role="alert" className="mt-4 border-l-4 border-coral pl-3 text-[16px] font-bold text-coral-ink">{mine.problem}</p>
        <Button className="mt-5" variant="outline" onClick={() => { setLoaded(null); setAttempt((n) => n + 1); }}>Try again</Button>
      </>
    );
  } else if (mine?.account) {
    const { bookings } = mine.account;
    body = (
      <>
        <p className="mt-2 text-[16px] break-words text-slate">Bookings made with {mine.account.email}{google || !mine.account.phone ? "" : " and your mobile number"}.</p>
        {bookings.length ? (
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {bookings.map((b) => <BookingCard key={b.reference} booking={b} />)}
          </ul>
        ) : (
          <p className="mt-5 text-[17px] font-bold">No bookings yet.</p>
        )}
        <p className="mt-4 text-[15px] text-slate">
          Something missing? A booking with another email or mobile number is not listed here. Call{" "}
          <a href={site.phoneHref} className="font-extrabold whitespace-nowrap underline underline-offset-4">{site.phone}</a>
        </p>
      </>
    );
  } else {
    body = <p role="status" className="mt-3 text-[17px]">Loading your bookings…</p>;
  }

  return (
    <section aria-labelledby="bookings-h" className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] sm:p-8 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="bookings-h" className="font-splash text-[32px] leading-none uppercase break-words">
          {mine?.account?.name ? `Hello, ${mine.account.name}` : "Your bookings"}
        </h2>
        {session ? <Button size="sm" variant="outline" onClick={() => { setEnded(false); setLoaded(null); endSession(session); }}>Log out</Button> : null}
      </div>
      {body}
    </section>
  );
}
