"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { outsideFoodNote } from "@/content/dining";
import { exactInr as money, tickets as ticketTypes } from "@/content/prices";
import { pickupNote } from "@/content/shop";
import { site } from "@/content/site";
import {
  BackendError, canAskLinkAgain, createBooking, explain, findCoupon, getAccount, getBookingRules, getExtras, getPaymentPage, isCouponRefused, isDayFull, isItemRefused, isPaymentPage, linkRefusal, ticketKinds,
  type BookingRules, type Coupon, type Extra, type SavedBooking, type TicketKind,
} from "@/lib/backend";
import { emailHelp, isEmail, mobileDigits, mobileHelp } from "@/lib/contact-details";
import { onlinePayment } from "@/lib/online";
import { endSession, useSession } from "@/lib/session";
import { tabStore } from "@/lib/tab-store";
import { Button } from "../Button";
import { Field } from "../forms";
import { ChevronDown } from "../glyphs";
import { RefundBlock } from "../PriceLadder";
import { Counter } from "../Stepper";
import { paymentWords, usePaymentStatus } from "./PaymentResult";
import { BookingFrame, DateStep, dateProblem, hoursFor, iso, shadow, StepHeading, useEarlyDate, useStartingCounts, useSteps, useToday } from "./parts";

/**
 * The last booking sent from this tab: saved, or sent without a clear answer. It outlives a reload, so that a
 * booking is not sent twice. It holds no name, phone number or email.
 * `payment` is there once a payment page was asked for: its address, or "" when no usable answer came. The server is
 * then not asked again for this booking, because a second link could take a second payment.
 * `refusal` is the server's own reason for giving no page. After some of them it may be asked again.
 */
type LastBooking = { saved: SavedBooking; couponCode?: string; payment?: string; refusal?: string } | { unsure: true };
const store = tabStore("joynjoyy-booking");
const remember = (last: LastBooking | null) => store.write(last ? JSON.stringify(last) : "");

type Loading<T> = { value?: T; problem?: string };
type Extras = Loading<Awaited<ReturnType<typeof getExtras>>>;
const loadExtras = (show: (extras: Extras) => void) => getExtras().then((value) => show({ value }), (e: unknown) => show({ problem: explain(e) }));
/** One thing to choose: an item, or one size of it. */
type Line = { key: string; item: Extra; size?: string };
const linesOf = (items: Extra[]): Line[] => items.flatMap((item) => (item.sizes.length ? item.sizes.map((size) => ({ key: `${item.id} ${size}`, item, size })) : [{ key: item.id, item }]));

const link = "font-extrabold whitespace-nowrap underline underline-offset-4";
const Call = () => <a href={site.phoneHref} className={link}>{site.phone}</a>;
const card = `rounded-card bg-white p-4 md:p-5 ${shadow}`;
const Problem = ({ children }: { children: React.ReactNode }) => <p role="alert" className="border-l-4 border-coral pl-3 text-[16px] font-bold text-coral-ink">{children}</p>;

function couponProblem(coupon: Coupon, date: string, count: number, today: string) {
  if (coupon.to && today > coupon.to) return "This coupon has ended.";
  if (date && coupon.from && coupon.to && (date < coupon.from || date > coupon.to)) return "This coupon cannot be used on your visit date.";
  if (count < coupon.minTickets) return `This coupon needs at least ${coupon.minTickets} tickets.`;
}

/** Tickets, extras and coupons from the park's backend. Every price and total shown here is the server's. */
export function OnlineBooking() {
  const last = store.useValue();
  const [sending, setSending] = useState(false);
  if (last && !sending) return <AfterBooking last={JSON.parse(last) as LastBooking} />;
  return <BookingForm sending={sending} setSending={setSending} />;
}

function BookingForm({ sending, setSending }: { sending: boolean; setSending: (sending: boolean) => void }) {
  const session = useSession();
  const { top, step, go } = useSteps();
  const form = useRef<HTMLFormElement>(null);
  const sendingNow = useRef(false);
  const today = useToday();
  const [date, setDate] = useState("");
  const [rules, setRules] = useState<Loading<BookingRules>>({});
  const [extras, setExtras] = useState<Extras>({});
  const [extrasNote, setExtrasNote] = useState("");
  const [attempt, setAttempt] = useState(0);
  const starting = useStartingCounts();
  const [picked, setPicked] = useState<Partial<Record<TicketKind, number>>>({});
  const [added, setAdded] = useState<Record<string, number>>({});
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [couponNote, setCouponNote] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [fullDays, setFullDays] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");

  useEffect(() => {
    getBookingRules().then((value) => setRules({ value }), (e: unknown) => setRules({ problem: explain(e) }));
    void loadExtras(setExtras);
  }, [attempt]);

  useEarlyDate(top, setDate);

  // A logged-in customer does not type their details again. What is already typed stays.
  useEffect(() => {
    if (!session) return;
    getAccount(session).then((account) => {
      for (const name of ["name", "phone", "email"] as const) {
        const input = form.current?.elements.namedItem(name);
        if (input instanceof HTMLInputElement && !input.value) input.value = account[name];
      }
    }, (e: unknown) => {
      if (!(e instanceof BackendError) || e.trouble !== "signed-out") return;
      endSession(session);
      setProblem("Your login has ended. You can still book here, or log in again first.");
    });
  }, [session]);

  const info = date ? hoursFor(date) : null;
  const prices = info && rules.value ? (info.weekend ? rules.value.weekend : rules.value.weekday) : {};
  const sold = ticketKinds.filter((kind) => prices[kind] !== undefined);
  const counts = { ...starting, ...picked };
  const count = sold.reduce((sum, kind) => sum + counts[kind], 0);
  const label = (kind: TicketKind) => ticketTypes.find((t) => t.id === kind)!.label;
  const shopLines = linesOf(extras.value?.shop ?? []);
  const foodLines = linesOf(extras.value?.food ?? []);
  const chosen = [...foodLines, ...shopLines].filter((l) => added[l.key]);
  const closed = rules.value?.closed;
  const dateError =
    dateProblem(date, today) ??
    (date && closed && date >= closed.from && date <= closed.to ? "The park is not taking bookings for this date. Pick another day." : fullDays.includes(date) ? "This day is full. Pick another day." : undefined);
  const couponError = coupon ? couponProblem(coupon, date, count, today) : undefined;
  const canContinue = !!rules.value && (step === 0 ? !!date && !dateError : step === 1 ? count > 0 : step === 2 ? !couponError : true);

  const checkCoupon = async (code: string) => {
    if (!code || checkingCoupon) return;
    setCheckingCoupon(true);
    setCouponNote("");
    try {
      const found = await findCoupon(code);
      setCoupon(found);
      if (!found) setCouponNote("This coupon does not exist, or it has ended.");
    } catch (e) {
      setCouponNote(explain(e));
    } finally {
      setCheckingCoupon(false);
    }
  };

  const save = async () => {
    if (sendingNow.current) return;
    if (dateError || !date || date < iso(new Date())) return go(0);
    if (!count) return go(1);
    if (couponError) return go(2);
    const data = new FormData(form.current ?? undefined);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found: Record<string, string> = {};
    if (!get("name")) found.name = "Please enter the name for the booking.";
    if (!mobileDigits(get("phone"))) found.phone = mobileHelp;
    if (!isEmail(get("email"))) found.email = emailHelp;
    if (!/^[1-9]\d{5}$/.test(get("pincode"))) found.pincode = "Enter your 6-digit PIN code.";
    setErrors(found);
    setProblem("");
    setExtrasNote("");
    const first = Object.keys(found)[0];
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

    sendingNow.current = true;
    setSending(true);
    // Until the answer comes. If the page is closed or reloaded meanwhile, the customer is told to check first.
    remember({ unsure: true });
    const pick = (lines: Line[]) => lines.filter((l) => added[l.key]).map(({ key, item, size }) => ({ item, size, count: added[key] }));
    try {
      const saved = await createBooking({
        date,
        tickets: Object.fromEntries(ticketKinds.map((kind) => [kind, sold.includes(kind) ? counts[kind] : 0])) as Record<TicketKind, number>,
        food: pick(foodLines),
        shop: pick(shopLines),
        couponCode: coupon?.code,
        name: get("name"),
        phone: mobileDigits(get("phone")),
        email: get("email"),
        pincode: get("pincode"),
      }, session ?? undefined);
      remember({ saved, couponCode: coupon?.code });
    } catch (e) {
      if (!(e instanceof BackendError) || e.uncertain) return;
      remember(null);
      if (isDayFull(e)) {
        setFullDays((days) => [...days, date]);
        go(0);
      } else if (isCouponRefused(e)) {
        setCoupon(null);
        setCouponNote(`${explain(e)} It was removed from your booking.`);
        go(2);
      } else if (isItemRefused(e)) {
        // The new list has only what is still sold, and only what is on the list is booked.
        setExtras({});
        void loadExtras(setExtras);
        setExtrasNote(`${explain(e)} The list below is up to date, and items that are not on it were taken out of your booking.`);
        go(2);
      } else if (session && e.trouble === "signed-out") {
        endSession(session);
        setProblem("Your login has ended, so nothing was saved. Log in again first, or press Save booking once more to book without a login.");
      } else setProblem(explain(e));
    } finally {
      sendingNow.current = false;
      setSending(false);
    }
  };

  if (rules.problem || rules.value?.stopped) {
    return (
      <div className={`max-w-2xl ${card}`}>
        <h2 className="font-splash text-[28px] leading-none uppercase">Online booking is closed right now</h2>
        <p className="mt-3 text-[17px] leading-relaxed">{rules.problem ? `Ticket prices are unavailable. ${rules.problem}` : "The park is not taking online bookings at the moment."} You can also call the park on <Call />.</p>
        {rules.problem ? <Button className="mt-5" onClick={() => { setRules({}); setExtras({}); setAttempt((n) => n + 1); }}>Try again</Button> : null}
      </div>
    );
  }

  const row = ({ key, item, size }: Line) => (
    <li key={key} className="booking-ticket py-3">
      <div className="min-w-0">
        <p className="text-[16px] font-extrabold break-words">{item.name}{size ? `, size ${size}` : ""}</p>
        <p className="text-[14px] text-slate">{money(item.price)} each</p>
        {item.about.length && (!size || size === item.sizes[0]) ? <p className="mt-1 text-[14px] break-words text-slate">{item.about.join(" ")}</p> : null}
      </div>
      <Counter label={size ? `${item.name}, size ${size}` : item.name} unit="" value={added[key] ?? 0} onChange={(n) => setAdded((a) => ({ ...a, [key]: n }))} />
    </li>
  );

  const ticketStep = (
    <div className="space-y-6">
      <StepHeading title="How many are coming?">Prices for {info?.label}, tax included.</StepHeading>
      <ul className={`divide-y divide-navy/10 rounded-card bg-white ${shadow}`}>
        {sold.map((kind) => (
          <li key={kind} className="booking-ticket p-4 md:p-5">
            <div className="min-w-0">
              <p className="text-[18px] font-extrabold">{label(kind)}</p>
              <p className="text-[14px] text-slate">{money(prices[kind]!)} each</p>
            </div>
            <Counter label={label(kind)} value={counts[kind]} onChange={(n) => setPicked((c) => ({ ...c, [kind]: n }))} />
          </li>
        ))}
      </ul>
      {count === 0 ? <Problem>Add at least one ticket to continue.</Problem> : null}
    </div>
  );

  const groups = extras.value ? [...extras.value.groups, { id: "", name: "More food" }].map((g) => ({
    ...g,
    lines: foodLines.filter((l) => (g.id ? l.item.group === g.id : !extras.value!.groups.some((x) => x.id === l.item.group))),
  })).filter((g) => g.lines.length) : [];

  const extraStep = (
    <div className="space-y-6">
      <StepHeading title="Add extras">All optional. {outsideFoodNote}</StepHeading>
      {extrasNote ? <Problem>{extrasNote}</Problem> : null}
      {extras.problem ? (
        <div className={card}>
          <Problem>Food and shop items cannot be added right now. You can continue without them.</Problem>
          <Button className="mt-4" variant="outline" size="sm" onClick={() => { setExtras({}); setAttempt((n) => n + 1); }}>Try again</Button>
        </div>
      ) : !extras.value ? (
        <p role="status" className={card}>Loading food and shop items…</p>
      ) : (
        <>
          {groups.length ? (
            <section className={card}>
              <h3 className="font-splash text-[22px] uppercase">Food</h3>
              {groups.map((g) => (
                <details key={g.id} className="group border-b border-navy/10 last:border-0">
                  <summary className="flex min-h-12 cursor-pointer items-center gap-3 text-[16px] font-extrabold">
                    {g.name} <span className="ml-auto text-[14px] font-bold text-slate">{g.lines.length} item{g.lines.length === 1 ? "" : "s"}</span>
                    <ChevronDown className="shrink-0 group-open:rotate-180" />
                  </summary>
                  <ul className="divide-y divide-navy/10">{g.lines.map(row)}</ul>
                </details>
              ))}
            </section>
          ) : null}
          {shopLines.length ? (
            <section className={card}>
              <h3 className="font-splash text-[22px] uppercase">Shop pre-order</h3>
              <p className="text-[14px] text-slate">{pickupNote}</p>
              <ul className="mt-2 divide-y divide-navy/10">{shopLines.map(row)}</ul>
            </section>
          ) : null}
        </>
      )}
      <form
        noValidate
        className={card}
        onSubmit={(e) => {
          e.preventDefault();
          void checkCoupon(String(new FormData(e.currentTarget).get("coupon") ?? "").trim().toUpperCase());
        }}
      >
        <Field label="Coupon code (optional)" name="coupon" autoComplete="off" error={couponNote || couponError} />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button type="submit" variant="outline" size="sm" loading={checkingCoupon}>Use coupon</Button>
          {coupon ? <Button variant="ghost" size="sm" onClick={() => { setCoupon(null); setCouponNote(""); }}>Remove {coupon.code}</Button> : null}
        </div>
        {coupon && !couponError ? <p role="status" className="mt-3 rounded-tile bg-teal/20 p-3 text-[16px] font-bold">{coupon.code} added: {coupon.percentage}% off tickets. You see the exact discount after you save your booking.</p> : null}
        {coupon && (coupon.name || coupon.about.length) ? (
          <div className="mt-3 text-[16px] break-words">
            <p className="font-extrabold">{coupon.name || coupon.code}</p>
            {coupon.subtitle ? <p className="mt-1">{coupon.subtitle}</p> : null}
            {coupon.about.map((line, i) => <p key={i} className="mt-1 text-[15px] text-slate">{line}</p>)}
          </div>
        ) : null}
      </form>
    </div>
  );

  const details = (
    <form
      ref={form}
      noValidate
      method="post"
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <StepHeading title="Your details">We save your booking and show the exact total. {process.env.NEXT_PUBLIC_ONLINE_PAYMENT === "on" ? "Then you can pay." : "You do not pay now."}</StepHeading>
      <div className={`grid gap-5 ${card}`}>
        <Field label="Name for the booking" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" required error={errors.phone} />
        <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" required hint="Use your account's email and mobile number to see this booking under My bookings." error={errors.email} />
        <Field label="PIN code" name="pincode" inputMode="numeric" autoComplete="postal-code" required error={errors.pincode} />
      </div>
      {problem ? <Problem>{problem}</Problem> : null}
      <RefundBlock compact />
      <button type="submit" tabIndex={-1} className="sr-only">Save booking</button>
    </form>
  );

  const summary = (
    <div className={`booking-summary rounded-card bg-white p-5 ${shadow}`}>
      <h2 className="font-splash text-[26px] leading-none">Booking summary</h2>
      <dl className="mt-4 space-y-3 text-[16px]">
        <div className="flex justify-between gap-3">
          <dt className="font-bold text-slate">Date</dt>
          <dd className="text-right font-extrabold">{info ? info.label : "Not chosen yet"}</dd>
        </div>
        {sold.filter((kind) => counts[kind]).map((kind) => (
          <div key={kind} className="flex justify-between gap-3">
            <dt>{counts[kind]} × {label(kind)}</dt>
            <dd className="font-extrabold">{money(prices[kind]!)} each</dd>
          </div>
        ))}
        {chosen.map(({ key, item, size }) => (
          <div key={key} className="flex justify-between gap-3">
            <dt className="min-w-0 break-words">{added[key]} × {item.name}{size ? `, size ${size}` : ""}</dt>
            <dd className="shrink-0 font-extrabold">{money(item.price)} each</dd>
          </div>
        ))}
        {coupon ? (
          <div className="flex justify-between gap-3"><dt>Coupon</dt><dd className="font-extrabold">{coupon.code}</dd></div>
        ) : null}
      </dl>
      <p className="mt-4 border-t-2 border-navy pt-4 text-[15px]">You see the exact total, with tax and any discount, after you save your booking.</p>
    </div>
  );

  return (
    <BookingFrame
      top={top}
      step={step}
      go={go}
      body={[<DateStep key="date" date={date} setDate={setDate} today={today} problem={dateError} />, ticketStep, extraStep][step]}
      details={details}
      summary={summary}
      bar={
        <>
          <p aria-live="polite" className="text-[16px] font-extrabold">{info && count ? `${count} ticket${count === 1 ? "" : "s"}` : "Your visit"}</p>
          <p className="text-[14px] text-slate">{info ? info.label : "Pick a date"}</p>
        </>
      }
      action={{ last: "Save booking", onClick: () => { if (canContinue) { if (step < 3) go(step + 1); else void save(); } }, disabled: !canContinue, loading: sending || (!rules.value && !rules.problem) }}
    />
  );
}

/** Paying a saved booking on PayU's page. One link for each booking, however often the buttons are pressed. */
function usePayment(last: LastBooking) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const busyNow = useRef(false);
  const settle = () => {
    busyNow.current = false;
    setBusy(false);
  };
  // The Back button can bring this page back as it was left.
  useEffect(() => {
    window.addEventListener("pageshow", settle);
    return () => window.removeEventListener("pageshow", settle);
  }, []);
  if ("unsure" in last) return null;
  const { payment, refusal, ...booking } = last;
  const again = canAskLinkAgain(refusal);
  const leave = (page: string) => {
    if (isPaymentPage(page)) window.location.assign(page);
    else settle();
  };
  return {
    busy,
    problem,
    asked: payment !== undefined && !(busy && !payment && !refusal),
    refusal,
    again,
    canReopen: !!payment && isPaymentPage(payment),
    open: async () => {
      if (busyNow.current) return;
      busyNow.current = true;
      setBusy(true);
      setProblem("");
      if (payment !== undefined && !again) return leave(payment);
      remember({ ...last, payment: "" });
      try {
        const page = await getPaymentPage(last.saved.id);
        remember({ ...booking, payment: page });
        leave(page);
      } catch (e) {
        if (e instanceof BackendError && e.trouble === "offline") {
          remember(last);
          setProblem(explain(e));
        } else remember({ ...booking, payment: "", refusal: linkRefusal(e) });
        settle();
      }
    },
  };
}

/** The server's own rule for an unpaid booking from the website. The booking itself stays saved. */
const held = "We keep your place for 30 minutes after you book. Then someone else can take it.";

/** What the server saved, or what to do when its answer never came. Then the payment, when that is open. */
function AfterBooking({ last }: { last: LastBooking }) {
  const session = useSession();
  const pay = usePayment(last);
  // After a visit to PayU's page, ask the server for the result. Until it knows, the customer is told not to pay again.
  const result = usePaymentStatus((pay?.canReopen || pay?.refusal) && !pay.busy && !("unsure" in last) ? last.saved.id : "");
  const settled = result && paymentWords[result.status];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
  const title = (words: string) => <h2 ref={heading} tabIndex={-1} className="font-splash text-[30px] leading-none uppercase outline-none">{words}</h2>;
  const startAgain = () => remember(null);

  if ("unsure" in last) {
    return (
      <section className={`max-w-2xl scroll-mt-28 rounded-card bg-white p-5 md:p-8 ${shadow}`}>
        {title("Please check before you book again")}
        <p className="mt-4 text-[17px] leading-relaxed">We did not get a clear answer from the park&rsquo;s system. <strong>Your booking may already be saved.</strong> Nothing has been charged.</p>
        <p className="mt-3 text-[17px] leading-relaxed">Call the park on <Call /> and ask them to check. {session ? <>If you used your account&rsquo;s email and mobile number, you can also look under <Link href="/account/" className={link}>My bookings</Link>. </> : null}A coupon that has ended can also cause this.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row [&_button]:min-h-14!">
          <Button href={site.phoneHref} size="lg">Call the park</Button>
          <Button variant="outline" size="lg" onClick={startAgain}>Not saved, start again</Button>
        </div>
      </section>
    );
  }

  const { saved, couponCode } = last;
  const nothingToPay = saved.total === 0 || saved.status === "success";
  const canPay = onlinePayment && !!pay && !nothingToPay && saved.status === "pending" && !!saved.id;
  const [d, m, y] = saved.date.split("/");
  const amounts: [string, number | null][] = [
    ["Ticket price", saved.tickets],
    [`Coupon ${couponCode}`, saved.discount ? -saved.discount : null],
    ["Food", saved.food || null],
    ["Shop items", saved.shop || null],
    ["Total before tax", saved.beforeTax],
    ["GST on tickets", saved.gst],
  ];
  return (
    <section className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className={`rounded-card bg-white p-5 md:p-8 ${shadow}`}>
        {title("Your booking is saved")}
        <p className="mt-4 text-[17px]">Booking number <strong className="text-[20px]">{saved.reference}</strong></p>
        {nothingToPay ? (
          <p className="mt-4 rounded-tile bg-teal/20 p-4 text-[17px] leading-relaxed font-bold">There is nothing to pay for this booking.{saved.plan ? " Your prepaid plan covers it." : ""}</p>
        ) : settled ? (
          <div role="status" className={`mt-4 rounded-tile p-4 text-[17px] leading-relaxed ${result.status === "success" ? "bg-teal/20" : "bg-sun/25"}`}>
            <p className="font-extrabold">{settled.title}</p>
            <p className="mt-1">{settled.text}</p>
          </div>
        ) : canPay && pay.asked ? (
          <div role="status" className="mt-4 rounded-tile bg-sun/25 p-4 text-[17px] leading-relaxed">
            <p className="font-extrabold">{pay.canReopen ? "If you have paid, do not pay again." : "We could not open the payment page."}</p>
            {pay.canReopen ? (
              <p className="mt-1">We do not have the result of your payment yet. Call the park on <Call /> with your booking number, and our team checks it.</p>
            ) : pay.refusal ? (
              <p className="mt-1">{pay.refusal} If you need help, call the park on <Call /> with your booking number.</p>
            ) : (
              <p className="mt-1">Your booking is still saved. Call the park on <Call /> with your booking number, and our team tells you how to pay. If a payment link reaches you, ask them before you use it.</p>
            )}
          </div>
        ) : canPay ? (
          <div className="mt-4 rounded-tile bg-sun/25 p-4 text-[17px] leading-relaxed">
            <p className="font-extrabold">It is not paid yet.</p>
            <p className="mt-1">You pay on PayU&rsquo;s own page. Pay only once. {held}</p>
          </div>
        ) : (
          <div className="mt-4 rounded-tile bg-sun/25 p-4 text-[17px] leading-relaxed">
            <p className="font-extrabold">It is not paid yet. Online payment is not open.</p>
            <p className="mt-1">Nothing has been charged. Call the park on <Call /> with your booking number, and our team tells you how to pay. {held}</p>
          </div>
        )}
        {!nothingToPay && saved.plan ? <p className="mt-4 text-[16px]">Your prepaid plan covers some of these tickets. The total is for the rest.</p> : null}
        {saved.messageFailed ? <p className="mt-4 text-[16px] font-bold">We could not send you a WhatsApp message about this booking. Please write down your booking number. Do not book again.</p> : null}
        {pay?.problem ? <div className="mt-4"><Problem>{pay.problem}</Problem></div> : null}
        {/* The site's rule for small touch targets would make the buttons lower than the links beside them. */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&_button]:min-h-14!">
          {canPay && !pay.asked ? <Button size="lg" arrow loading={pay.busy} onClick={() => void pay.open()}>Pay {money(saved.total)}</Button> : null}
          <Button href={site.phoneHref} variant={canPay && !pay.asked ? "outline" : undefined} size="lg">Call the park</Button>
          {canPay && pay.asked && pay.again && !settled ? <Button variant="outline" size="lg" loading={pay.busy} onClick={() => void pay.open()}>Try again</Button> : null}
          {canPay && pay.asked && pay.canReopen && !settled ? <Button variant="outline" size="lg" loading={pay.busy} onClick={() => void pay.open()}>Not paid, open it again</Button> : null}
          <Button href="/account/" variant="outline" size="lg">My bookings</Button>
          <Button variant="ghost" size="lg" onClick={startAgain}>Make another booking</Button>
        </div>
      </div>
      <div className={`booking-summary rounded-card bg-white p-5 ${shadow}`}>
        <h2 className="font-splash text-[26px] leading-none">Booking summary</h2>
        <dl className="mt-4 space-y-3 text-[16px]">
          <div className="flex justify-between gap-3"><dt className="font-bold text-slate">Date</dt><dd className="text-right font-extrabold">{hoursFor(`20${y}-${m}-${d}`)?.label ?? saved.date}</dd></div>
          <div className="flex justify-between gap-3"><dt className="font-bold text-slate">Tickets</dt><dd className="font-extrabold">{saved.ticketCount}</dd></div>
          {amounts.map(([name, amount]) => amount === null ? null : (
            <div key={name} className="flex justify-between gap-3">
              <dt>{name}</dt><dd className="font-extrabold">{amount < 0 ? `−${money(-amount)}` : money(amount)}</dd>
            </div>
          ))}
        </dl>
        {couponCode && !saved.discount ? <p className="mt-3 text-[15px] font-bold">The park&rsquo;s system gave no money off for coupon {couponCode}.</p> : null}
        <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-navy pt-4">
          <p className="font-extrabold">Total</p>
          <p className="font-splash text-[40px] leading-none">{money(saved.total)}</p>
        </div>
      </div>
    </section>
  );
}
