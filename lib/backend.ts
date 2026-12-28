// The only file that calls the park's backend. Every route and field here already exists there.
import { backendUrl, online, onlinePayment, paymentHosts, photoOrigin } from "./online";
import { setParkLinks } from "./park-links";
import { plainLines, plainText } from "./safe-text";

/**
 * offline      no connection, so nothing was sent
 * unreachable  the request left, but no answer came back
 * slow         no answer in time
 * signed-out   401: a wrong login or code, or an ended session
 * refused      any other 4xx: the server did not accept the request
 * unavailable  5xx, or an answer that is not in the agreed format
 */
export type Trouble = "offline" | "unreachable" | "slow" | "signed-out" | "refused" | "unavailable";

export class BackendError extends Error {
  readonly trouble: Trouble;
  /** The server's own words. Compare them, but show only what explain() returns. */
  readonly reason: string;
  constructor(trouble: Trouble, reason = "") {
    super(trouble);
    this.trouble = trouble;
    this.reason = reason;
  }
  /** The server may have done what was asked, so the same request must not simply be sent again. */
  get uncertain() {
    if (this.reason === noPrices) return false;
    return this.trouble === "unreachable" || this.trouble === "slow" || this.trouble === "unavailable";
  }
}

// The server's fixed reasons for refusing a booking. It stops before saving anything.
const noPrices = "Pricing information is unavailable. Please try again later.";
const couponReasons = ["This coupon has expired.", "This coupon is not available.", "This coupon is not valid for the selected booking date.", "This coupon is only valid for a visit on 15/08/25.", "This coupon code does not exist."];
const itemReasons = ["One of the food items is not available. Please remove it and try again.", "One of the merchandise items is not available. Please remove it and try again."];
/** Limits that end by themselves. Each reason says how long to wait. */
const limitReasons = ["You already have 3 unpaid bookings. Please pay for one of them, or wait 30 minutes and try again.", "Too many wrong tries. Please wait 15 minutes and try again.",
  "You asked for a code a moment ago. Please wait 1 minute and try again.", "You asked for a code too often. Please wait 1 hour and try again.", "Too many requests from your connection. Please wait 15 minutes and try again."];
/** No new link was made. A server that gives one of these reasons makes one link for each booking, so asking again is safe. */
const linkLater = ["Too many requests for this payment link. Please wait 15 minutes.", "A payment link was already requested for this booking. Please check the email and SMS for it, or try again in a minute."];
const linkReasons = [...linkLater, "The payment link for this booking has expired and cannot be renewed. If nothing was paid, please make a new booking.",
  "The visit date of this booking has passed, so it can no longer be paid. Please make a new booking."];
/** These are written for customers, so they are shown as they are. An older server answers with a general error instead. */
const showable = [...couponReasons, ...itemReasons, ...limitReasons, ...linkReasons, "Please choose a visit date.", "Please choose a valid visit date.", "Please choose today or a later date.", "The park is closed on the selected date. Please try a different date.", "Please choose at least one ticket, in whole numbers.", "This prepaid plan was just used for another booking. Please try again.", "Please check the food items and their quantities.", "Please check the merchandise items and their quantities.", "Some details are not valid. Please check them and try again."];

const words: Record<Trouble, string> = {
  offline: "You are offline. Check your connection and try again.",
  unreachable: "We could not reach the park's system. Check your connection and try again.",
  slow: "The park's system is taking too long to answer. Please try again in a few minutes.",
  "signed-out": "Your login has ended. Please log in again.",
  refused: "The park's system did not accept this. Check your details and try again.",
  unavailable: "The park's system is not available right now. Please try again in a few minutes.",
};

/** What to tell the customer. */
export function explain(error: unknown) {
  if (!(error instanceof BackendError)) return words.unavailable;
  return showable.includes(error.reason) ? error.reason : words[error.trouble];
}

type Json = Record<string, unknown>;
const isJson = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);
const rows = (v: unknown) => (Array.isArray(v) ? v.filter(isJson) : []);
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

async function call(method: "GET" | "POST", path: string, { body, token, seconds = 15 }: { body?: Json; token?: string; seconds?: number } = {}) {
  if (!online) throw new BackendError("unavailable");
  if (navigator.onLine === false) throw new BackendError("offline");
  let status: number;
  let reply: unknown;
  const limit = AbortSignal.timeout(seconds * 1000);
  try {
    const response = await fetch(backendUrl.replace(/\/+$/, "") + path, {
      method,
      headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: limit,
    });
    status = response.status;
    reply = await response.text().then((t) => JSON.parse(t) as unknown).catch((e: unknown) => {
      if (e instanceof SyntaxError) return null;
      throw e;
    });
  } catch {
    // Browsers name the error differently (Safari says it was aborted), so ask the limit itself.
    throw new BackendError(limit.aborted ? "slow" : "unreachable");
  }
  const reason = isJson(reply) ? text(reply.message) : "";
  if (status === 401) throw new BackendError("signed-out", reason);
  if (status >= 400 && status < 500) throw new BackendError("refused", reason);
  if (status >= 300 || !isJson(reply) || reply.data === undefined || reply.data === null) throw new BackendError("unavailable", reason);
  return reply.data;
}

const object = (v: unknown) => {
  if (!isJson(v)) throw new BackendError("unavailable");
  return v;
};

/** Money arrives as a number, as text, or as the database's { $numberDecimal: "789" }. */
function money(v: unknown): number | null {
  const raw = isJson(v) ? v.$numberDecimal : v;
  const n = typeof raw === "string" && raw.trim() ? Number(raw) : raw;
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : null;
}

// ---------- homepage ----------

/** A home banner of the admin. `web` is always there, and the others are for larger or smaller screens. */
export type Banner = { id: string; name: string; web: string; desktop: string; tab: string; mobile: string };

/** The fixed ID of "Hero Banner Images" in the park's database. The original website asks for the same one. */
const bannerCategory = "66f186046ac06aadbb1b2799";

/** The admin's banners in the admin's order. Only pictures from the park's own picture address count. */
export async function getHomeBanners(): Promise<Banner[]> {
  const picture = (v: unknown) => {
    const address = isJson(v) ? text(v.url) : "";
    return photoOrigin && URL.canParse(address) && new URL(address).origin === photoOrigin ? address : "";
  };
  return rows(await call("POST", "/cms/herobanner", { body: { categoryId: bannerCategory } }))
    .map((b) => ({ id: text(b._id), name: plainText(b.bannerName), web: picture(b.web), desktop: picture(b.desktop), tab: picture(b.tab), mobile: picture(b.mobile) }))
    .filter((b) => b.id && b.web);
}

// ---------- prices, extras and coupons ----------

export type TicketKind = "adult" | "child" | "senior" | "disabled";
export const ticketKinds: TicketKind[] = ["adult", "child", "senior", "disabled"];
export type TicketPrices = Partial<Record<TicketKind, number>>;
export type BookingRules = {
  weekday: TicketPrices;
  weekend: TicketPrices;
  /** Dates (yyyy-mm-dd, both included) on which the park has closed bookings. */
  closed: { from: string; to: string } | null;
  /** The daily limit is 0, which refuses every booking. */
  stopped: boolean;
};

/** A stored time as the park's calendar day. */
const parkDay = (v: unknown) =>
  typeof v === "number" && v > 0 ? new Date(v).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }) : "";

let settingsAsked = false;
/** The answer that the links have already brought, for prices that are asked for later on the page. */
let early: { at: number; answer: Promise<Json> } | null = null;

/** The park's settings. Every answer also brings the admin's WhatsApp number and social pages. */
async function getSettings() {
  settingsAsked = true;
  const settings = object(await call("GET", "/settings"));
  setParkLinks(settings.socialMeta);
  return settings;
}

/** Only for those links, when nothing else on the page has asked for the settings. */
export async function loadParkLinks() {
  if (settingsAsked) return;
  early = { at: Date.now(), answer: getSettings() };
  await early.answer;
}

export async function getBookingRules(): Promise<BookingRules> {
  const kept = early && Date.now() - early.at < 5 * 60_000 ? early.answer.catch(() => null) : null;
  early = null;
  const settings = (await kept) ?? (await getSettings());
  const meta = object(settings.priceMeta);
  const prices = (v: unknown) => {
    const given = object(v);
    const found: TicketPrices = {};
    for (const kind of ticketKinds) {
      const price = money(given[kind]);
      if (price !== null) found[kind] = price;
    }
    // The server would charge nothing for a price that is not set, so do not sell at all.
    if (!found.adult) throw new BackendError("unavailable");
    return found;
  };
  const from = parkDay(settings.startDate);
  const to = parkDay(settings.endDate);
  return {
    weekday: prices(meta.weekdaysPrice),
    weekend: prices(meta.weekendPrice),
    closed: settings.activeStatus === false && from && to ? { from, to } : null,
    stopped: settings.maxCount === 0,
  };
}

export type Extra = { id: string; name: string; /** The description, line by line. */ about: string[]; type: string; group: string; sizes: string[]; price: number };

function extra(v: Json): Extra | null {
  const price = money(v.price);
  const [id, name] = [text(v._id), plainText(v.name)];
  if (!id || !name || price === null) return null;
  return { id, name, about: plainLines(v.desc), type: plainText(v.type), group: text(v.categoryId), sizes: Array.isArray(v.size) ? v.size.map(plainText).filter(Boolean) : [], price };
}
const extras = (v: unknown) => rows(v).map(extra).filter((x) => x !== null);

/** The shop items on sale. The Shop page and the booking form both use this, so their prices cannot differ. */
export const getShopItems = async () => extras(object(await call("GET", "/merchandise/all")).merchandise);

export async function getExtras() {
  const [shop, food, groups] = await Promise.all([getShopItems(), call("GET", "/dinning/all"), call("GET", "/dinning/category")]);
  return {
    shop,
    food: extras(object(food).foods),
    groups: rows(groups).map((g) => ({ id: text(g._id), name: plainText(g.name) })).filter((g) => g.id && g.name),
  };
}

export type Coupon = { code: string; name: string; subtitle: string; /** Both descriptions, line by line. */ about: string[]; percentage: number; minTickets: number; from: string; to: string };

/** The coupon, or null when the code does not exist or is switched off. The server still decides the discount. */
export async function findCoupon(code: string): Promise<Coupon | null> {
  const c = object(await call("GET", `/coupons/getcoupon/${encodeURIComponent(code)}`));
  if (c.exists !== true || c.status !== 1 || c.isEnabled === false) return null;
  return {
    code: text(c.couponCode),
    name: plainText(c.offerName),
    subtitle: plainText(c.subTitle),
    about: [...plainLines(c.description), ...plainLines(c.subDescription)],
    percentage: money(c.percentage) ?? 0,
    minTickets: money(c.minTickets) ?? 0,
    from: parkDay(c.startDate),
    to: parkDay(c.endDate),
  };
}

// ---------- booking ----------

const dayFull = "Booking capacity exceeded for the selected date. Please try a different date.";
export const isDayFull = (error: unknown) => error instanceof BackendError && error.reason === dayFull;
export const isCouponRefused = (error: unknown) => error instanceof BackendError && couponReasons.includes(error.reason);
/** A chosen item is no longer sold. */
export const isItemRefused = (error: unknown) => error instanceof BackendError && itemReasons.includes(error.reason);

export type NewBooking = {
  /** yyyy-mm-dd */
  date: string;
  tickets: Record<TicketKind, number>;
  food: { item: Extra; count: number }[];
  shop: { item: Extra; count: number; size?: string }[];
  couponCode?: string;
  name: string;
  phone: string;
  email: string;
  pincode: string;
};

const statuses = ["pending", "success", "failure", "refund-initiated"] as const;
export type BookingStatus = (typeof statuses)[number] | "other";

/** Every amount is the server's own. */
export type SavedBooking = {
  /** The database ID, or "" when the server gave none. It opens the booking's payment, so it is never shown. */
  id: string;
  reference: string;
  /** DD/MM/YY, as the server keeps it. */
  date: string;
  status: BookingStatus;
  ticketCount: number;
  tickets: number | null;
  discount: number | null;
  food: number | null;
  shop: number | null;
  beforeTax: number | null;
  gst: number | null;
  total: number;
  /** The customer's prepaid plan paid for some or all of the tickets. */
  plan: boolean;
  /** The booking is saved, but its WhatsApp message could not be sent. */
  messageFailed: boolean;
};

function savedBooking(v: unknown): SavedBooking {
  const b = object(v);
  const total = money(b.totalAmount) ?? money(b.amount);
  if (!text(b.bookingId) || total === null) throw new BackendError("unavailable");
  return {
    id: /^[a-f\d]{24}$/i.test(text(b._id)) ? text(b._id) : "",
    reference: text(b.bookingId),
    date: text(b.bookingDate),
    status: statuses.find((s) => s === b.payment_status) ?? "other",
    ticketCount: isJson(b.ticketMeta) ? (money(b.ticketMeta.totalTicketCount) ?? 0) : 0,
    tickets: money(b.totalAmountBeforeDiscount),
    discount: money(b.discountAmount),
    food: money(b.foodTotal),
    shop: money(b.merchadiseTotal), // spelled this way by the server
    beforeTax: money(b.totalBeforeTax),
    gst: money(b.gstAmount),
    total,
    plan: b.isSubscriptionBooking === true,
    messageFailed: b.messageStatus === "failed",
  };
}

/**
 * Saves an unpaid booking. It takes a place on that day, so never send it a second time by itself.
 * The login of a customer goes with it, because a prepaid plan counts only for its own holder.
 */
export async function createBooking(b: NewBooking, session?: string) {
  const [y, m, d] = b.date.split("-");
  return savedBooking(
    await call("POST", "/ticket-booking/create", {
      seconds: 30,
      token: session,
      body: {
        bookingDate: `${d}/${m}/${y.slice(2)}`,
        ...b.tickets,
        food: b.food.map(({ item, count }) => ({ foodId: item.id, foodName: item.name, foodCategory: item.group, count })),
        merchandise: b.shop.map(({ item, count, size }) => ({ merchandiseId: item.id, merchandiseName: item.name, merchandiseType: item.type, count, size: size ?? null })),
        couponCode: b.couponCode ?? null,
        fullName: b.name,
        phoneNumber: b.phone,
        email: b.email,
        pincode: b.pincode,
      },
    }),
  );
}

// ---------- payment ----------

/** A payment page may be opened only over https, on a host name that is on the list exactly as written there. */
export function isPaymentPage(link: string) {
  if (!onlinePayment || !URL.canParse(link)) return false;
  const url = new URL(link);
  return url.protocol === "https:" && !url.port && !url.username && !url.password && paymentHosts.includes(url.hostname);
}

/**
 * Asks for the PayU page of a saved, unpaid booking. The server may make a payable link even when its answer never
 * arrives, so ask once for each booking. Ask again only after "offline", when nothing was sent, or canAskLinkAgain().
 * The server itself can take 20 seconds, so this waits longer than it does.
 */
export async function getPaymentPage(bookingId: string) {
  if (!onlinePayment) throw new BackendError("refused");
  const reply = object(await call("POST", "/payments/create-link", { seconds: 40, body: { orderId: bookingId, channel: "web" } }));
  const link = text(reply.paymentLink) || text(reply.payment_link); // a new link, or the one it made in the last 15 minutes
  if (!isPaymentPage(link)) throw new BackendError("unavailable");
  return link;
}

/** The server's reason for giving no payment page, if it is one for the customer. */
export const linkRefusal = (error: unknown) => (error instanceof BackendError && linkReasons.includes(error.reason) ? error.reason : undefined);
export const canAskLinkAgain = (refusal?: string) => !!refusal && linkLater.includes(refusal);

export type PaymentStatus = { reference: string; status: BookingStatus };

/** What the server has stored about a payment. Anyone with the long booking ID may ask, so it tells nothing else. */
export async function getPaymentStatus(bookingId: string): Promise<PaymentStatus> {
  const reply = object(await call("GET", `/payments/status/${bookingId}`));
  return { reference: text(reply.bookingId), status: statuses.find((s) => s === reply.status) ?? "other" };
}

// ---------- login ----------

/** A session, or the account that must first enter the code sent to its phone. */
export type LoginResult = { token: string } | { codeFor: string };

function loginResult(v: unknown): LoginResult {
  const reply = object(v);
  if (text(reply.token)) return { token: text(reply.token) };
  const waiting = reply.message === "Please verify OTP" && isJson(reply.data) ? text(reply.data.userId) : "";
  if (!waiting) throw new BackendError("unavailable");
  return { codeFor: waiting };
}

export const logIn = async (email: string, password: string) => loginResult(await call("POST", "/customer/login", { body: { email, password } }));

/** With Google's signed proof of who the customer is. The backend checks it, and makes the account if there is none. */
export const logInWithGoogle = async (credential: string) => loginResult(await call("POST", "/customer/google-login", { body: { googleToken: credential } }));

/** Five tries for a code, which works for 15 minutes. Then logging in sends a new one. Ten wrong tries in all stop every code for 15 minutes. */
export const enterCode = async (account: string, code: string) => loginResult(await call("POST", "/customer/verify-otp", { body: { _id: account, enteredOtp: code } }));

export const sendCodeAgain = (account: string) => call("POST", "/customer/send-otp", { body: { _id: account, channel: "web" } });

/** Creates the account and has a code sent to its phone. */
export async function signUp(a: { name: string; email: string; phone: string; password: string }): Promise<LoginResult> {
  const reply = object(
    await call("POST", "/customer/signup", {
      seconds: 30,
      body: { fullName: a.name, email: a.email, phone: a.phone, password: a.password, confirmPassword: a.password, customerType: "Individual" },
    }),
  );
  if (!text(reply._id)) throw new BackendError("unavailable");
  return { codeFor: text(reply._id) };
}
/** The account and password are fine, but the message with the code could not be sent. The second text is an older server's. */
const unsentCode = ["The code could not be sent. Please try again in a few minutes.", "Invalid or expired login"];
export const codeNotSent = (error: unknown) => error instanceof BackendError && unsentCode.includes(error.reason);
export const accountExists = (error: unknown) => error instanceof BackendError && error.reason === "Customer with same email already exists";

/** The answer is the same whether or not the account exists. */
export const forgotPassword = (email: string) => call("POST", "/customer/forgot-password", { body: { email, channel: "web" } });

/** Does not log the customer in, and ends every open session. */
export const resetPassword = (a: { email: string; code: string; password: string }) =>
  call("POST", "/customer/reset-password", { body: { email: a.email, code: a.code, password: a.password, confirmPassword: a.password } });

/**
 * A booking in the customer's list. `payUntil` is there while it waits for a payment for a day that is still to come. It
 * is the time (ms) until which it can be paid online: 0 when it cannot, and Infinity for one made by the park's staff. An
 * unpaid booking from the website keeps its place for 30 minutes. After that a payment could buy a place that is gone.
 */
export type ListedBooking = SavedBooking & { payUntil?: number };

function payUntil(b: Json, saved: SavedBooking) {
  const [d, m, y] = saved.date.split("/");
  if (saved.status !== "pending" || !saved.total || `20${y}-${m}-${d}` < parkDay(Date.now())) return;
  // `amount` is what the server charges. Never offer to pay a total that differs from it.
  if (!saved.id || money(b.amount) !== saved.total) return 0;
  if (text(b.createdBy) || b.isLinkSharable === true) return Infinity;
  return (Date.parse(text(b.createdAt)) || 0) + 30 * 60_000;
}

export type Account = { name: string; email: string; phone: string; bookings: ListedBooking[] };

export async function getAccount(token: string): Promise<Account> {
  const reply = object(await call("POST", "/customer/me", { token }));
  const c = object(reply.customer);
  return {
    name: text(c.fullName),
    email: text(c.email),
    phone: text(c.phone),
    // An old record that cannot be read must not hide the others.
    bookings: rows(reply.bookings).flatMap((b) => {
      try {
        if (b.status === 0) return [];
        const saved = savedBooking(b);
        return [{ ...saved, payUntil: payUntil(b, saved) }];
      } catch {
        return [];
      }
    }),
  };
}
