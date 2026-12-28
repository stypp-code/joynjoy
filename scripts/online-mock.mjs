/**
 * A stand-in for the park's backend, for local tests of login and online booking only. It copies the routes,
 * fields and replies of the real one. Everyone in it is made up, and it sends no messages and takes no money.
 * Its prices differ from the website's own on purpose, so a test notices if the website uses its own.
 */
import http from "node:http";

const DAY = 86_400_000;
const id = (n) => n.toString(16).padStart(24, "0");
const decimal = (n) => ({ $numberDecimal: n.toFixed(2) });
const dayFull = "Booking capacity exceeded for the selected date. Please try a different date.";

/** A payment page that does not exist. The tests answer for it themselves, so nothing leaves this computer. */
export const PAY_HOST = "checkout.mock.test";
export const CODE = "246810";
export const RESET_CODE = "135791";

export function freshState() {
  const customer = (n, fullName, email, phone, password, verified) => ({ _id: id(n), fullName, email, phone, password, isOtpVerified: verified, status: 1, customerType: "Individual", tries: 0, session: null });
  return {
    settings: {
      _id: id(1), appName: "Mock park", activeStatus: true, startDate: null, endDate: null, minCount: 0, maxCount: 50, status: 1, socialMeta: null,
      priceMeta: {
        weekdaysPrice: { adult: decimal(811), child: decimal(655), senior: decimal(655), disabled: decimal(645) },
        weekendPrice: { adult: 922, child: 733, senior: 733, disabled: 722 },
      },
    },
    /** The home banners, in the admin's order. Their pictures come from /files/ of this server. */
    banners: [],
    merchandise: [
      { _id: id(20), name: "Mock swim cap", desc: "<p>One size. <strong>Mock</strong> colours.</p>", type: "Caps", size: [], price: 111, isEnabled: true, status: 1 },
      { _id: id(21), name: "Mock T-shirt", type: "Clothing", size: ["S", "M", "L"], price: 222, isEnabled: true, status: 1 },
    ],
    groups: [{ _id: id(30), name: "Mock meals", status: 1 }, { _id: id(31), name: "Mock drinks", status: 1 }],
    foods: [
      { _id: id(40), name: "Mock veg meal", desc: "<p>A mock plate with:</p><ul><li>mock rice</li><li>mock dal</li></ul>", type: "veg", price: 133, categoryId: id(30), isEnabled: true, status: 1 },
      { _id: id(41), name: "Mock lime soda", type: "veg", price: 44, categoryId: id(31), isEnabled: true, status: 1 },
    ],
    coupons: [
      { _id: id(50), offerName: "Mock splash", subTitle: "For mock groups", description: "<h2>How it works</h2><p>Mock words with <em>style</em> &amp; a <a href=\"https://example.test/\">link</a>.</p>", subDescription: "<ol><li>Mock rule one</li><li>Mock rule two</li></ol>", couponCode: "MOCKTEN", percentage: 10, minTickets: 2, startDate: Date.now() - 30 * DAY, endDate: Date.now() + 90 * DAY, isEnabled: true, status: 1 },
      { _id: id(51), offerName: "Mock ended", couponCode: "MOCKOLD", percentage: 20, minTickets: 1, startDate: Date.now() - 90 * DAY, endDate: Date.now() - 30 * DAY, isEnabled: true, status: 1 },
      { _id: id(52), offerName: "Mock group", couponCode: "MOCKGROUP", percentage: 15, minTickets: 10, startDate: null, endDate: null, isEnabled: true, status: 1 },
      { _id: id(53), offerName: "Mock used up", couponCode: "MOCKUSED", percentage: 10, minTickets: 1, startDate: null, endDate: null, isEnabled: true, status: 1, usedUp: true },
    ],
    customers: [
      customer(60, "Asha Mock", "asha@example.test", "9000000001", "Mock-pass-1", true),
      customer(61, "Ravi Mock", "ravi@example.test", "9000000002", "Mock-pass-2", false),
    ],
    bookings: [
      { _id: id(70), bookingId: "JOYNMOCK", bookingDate: "02/01/27", email: "asha@example.test", fullName: "Asha Mock", phoneNumber: "9000000001", status: 1, payment_status: "success", amount: decimal(1622), totalAmount: "1622.00", totalAmountBeforeDiscount: 1622, discountAmount: 0, foodTotal: 0, merchadiseTotal: 0, gstAmount: "247.42", totalBeforeTax: "1374.58", ticketMeta: { adult: 2, totalTicketCount: 2 } },
    ],
    /** Prepaid plans: { email, left }. They count only for the logged-in holder. */
    plans: [],
    /** What WhatsApp answers for a booking that is already paid. */
    messages: "accepted",
    /** Unpaid bookings that one guest may have. It is 3 on the real server, but most parts here book more often. */
    unpaidLimit: 1000,
    /** Wrong passwords and codes for each account. */
    wrongTries: {},
    /** Payment links that were made or asked for: { bookingId, payment_status, payment_link, paymentLinkUpdatedAt, tries }. */
    payments: [],
    /** DD/MM/YY dates that take no more bookings. */
    fullDays: new Set(),
    /** Faults for coming requests: { path, status, delay, hold (a promise), drop, afterSaving, html }, each used once. */
    faults: [],
    requests: [],
  };
}

export async function startMock(port = 0) {
  const mock = { state: freshState() };
  const fail = (status, message) => Object.assign(new Error(message), { status });
  const denied = () => fail(401, "Invalid or expired login");

  const startSession = (c) => {
    c.isOtpVerified = true;
    c.session = `mock-session-${c._id.slice(-4)}-${Math.random().toString(36).slice(2)}`;
    return { ...publicCustomer(c), token: c.session };
  };
  const publicCustomer = ({ _id, fullName, email, phone, customerType, isOtpVerified, status }) => ({ _id, fullName, email, phone, customerType, isOtpVerified, status });
  /** Sign-up wraps the server's own refusal in a 400. */
  const sendCode = (c, status = 401) => {
    if (mock.state.messages === "failed") throw fail(status, "The code could not be sent. Please try again in a few minutes.");
    c.code = CODE;
    c.tries = 5;
  };

  /** The real server counts for 15 minutes, and a right answer clears the count. */
  const limited = (key, most, attempt) => {
    const wrong = mock.state.wrongTries;
    if ((wrong[key] ?? 0) >= most) throw fail(429, "Too many wrong tries. Please wait 15 minutes and try again.");
    try {
      const answer = attempt();
      delete wrong[key];
      return answer;
    } catch (e) {
      wrong[key] = (wrong[key] ?? 0) + 1;
      throw e;
    }
  };

  function book(b, token) {
    const s = mock.state;
    const buyer = token && s.customers.find((c) => c.session === token);
    if (token && !buyer) throw fail(401, "Session expired. Please sign in again.");
    const kinds = ["adult", "child", "senior", "disabled"];
    if (kinds.some((k) => !Number.isSafeInteger(b[k]) || b[k] < 0) || !kinds.some((k) => b[k])) throw fail(400, "Please choose at least one ticket, in whole numbers.");
    if (typeof b.bookingDate !== "string" || !/^\d\d\/\d\d\/\d\d$/.test(b.bookingDate)) throw fail(400, "Please choose a visit date.");
    const [d, m, y] = b.bookingDate.split("/").map(Number);
    const day = new Date(2000 + y, m - 1, d);
    const now = new Date();
    if (day < new Date(now.getFullYear(), now.getMonth(), now.getDate())) throw fail(400, "Please choose today or a later date.");
    if (s.settings.activeStatus === false && s.settings.startDate && +day + DAY > s.settings.startDate && +day <= s.settings.endDate) throw fail(400, "The park is closed on the selected date. Please try a different date.");
    if (s.fullDays.has(b.bookingDate) || s.bookings.filter((x) => x.bookingDate === b.bookingDate && x.status === 1).length >= s.settings.maxCount) throw fail(400, dayFull);
    const unpaid = s.bookings.filter((x) => x.status === 1 && x.payment_status === "pending" && (x.email === b.email || x.phoneNumber === b.phoneNumber));
    if (unpaid.length >= s.unpaidLimit) throw fail(400, "You already have 3 unpaid bookings. Please pay for one of them, or wait 30 minutes and try again.");
    const price = s.settings.priceMeta[[0, 6].includes(day.getDay()) ? "weekendPrice" : "weekdaysPrice"];
    const value = (v) => Number(v?.$numberDecimal ?? v ?? 0);
    const count = b.adult + b.child + b.senior + b.disabled;
    const before = ["adult", "child", "senior", "disabled"].reduce((sum, k) => sum + b[k] * value(price[k]), 0);
    let tickets = before, discount;
    const coupon = b.couponCode !== null && s.coupons.find((c) => c.couponCode === b.couponCode && c.status === 1);
    if (b.couponCode && !coupon) throw fail(400, "This coupon code does not exist.");
    const ended = (list, stock, key) => list.some((x) => stock.find((i) => i._id === x[key])?.isEnabled === false);
    if (ended(b.food, s.foods, "foodId")) throw fail(400, "One of the food items is not available. Please remove it and try again.");
    if (ended(b.merchandise, s.merchandise, "merchandiseId")) throw fail(400, "One of the merchandise items is not available. Please remove it and try again.");
    if (coupon) {
      if (coupon.isEnabled === false) throw fail(400, "This coupon is not available.");
      if (coupon.usedUp) throw fail(400, "This coupon has expired.");
      if (count >= coupon.minTickets) {
        if (coupon.startDate && coupon.endDate && (day < coupon.startDate || day > coupon.endDate)) throw fail(400, "This coupon is not valid for the selected booking date.");
        discount = (tickets * coupon.percentage) / 100;
        tickets -= discount;
      }
    }
    const plan = buyer?.email === b.email && s.plans.find((p) => p.email === b.email && p.left > 0);
    if (plan) {
      // The plan pays for what it can. Adults are the first to be left to pay, as on the real server.
      let unpaid = Math.max(0, count - plan.left);
      plan.left -= count - unpaid;
      tickets = kinds.reduce((sum, k) => { const n = Math.min(b[k], unpaid); unpaid -= n; return sum + n * value(price[k]); }, 0);
      discount = undefined;
    }
    const total = (list, stock, key) => list.reduce((sum, x) => sum + (stock.find((i) => i._id === x[key])?.price ?? 0) * x.count, 0);
    const food = total(b.food, s.foods, "foodId"), shop = total(b.merchandise, s.merchandise, "merchandiseId");
    const all = Math.ceil(tickets + food + shop);
    const saved = {
      _id: id(100 + s.bookings.length), bookingId: "JOYN" + String.fromCharCode(...[0, 0, 0, 0].map(() => 65 + Math.floor(Math.random() * 26))), bookingDate: b.bookingDate, email: b.email, fullName: b.fullName,
      phoneNumber: b.phoneNumber, pincode: b.pincode, status: 1, payment_status: all > 0 ? "pending" : "success", amount: decimal(all), totalAmount: all.toFixed(2),
      totalAmountBeforeDiscount: before, discountAmount: discount ? Number(discount.toFixed(2)) : 0, foodTotal: food, merchadiseTotal: shop,
      gstAmount: ((tickets * 18) / 118).toFixed(2), totalBeforeTax: ((tickets * 100) / 118 + food + shop).toFixed(2), ticketMeta: { totalTicketCount: count }, isSubscriptionBooking: !!plan, isLinkSharable: false,
      createdBy: null, createdAt: new Date().toISOString(),
    };
    s.bookings.push(saved);
    return { ...saved, messageStatus: all > 0 ? undefined : s.messages };
  }

  const routes = {
    "POST /cms/herobanner": (b) => {
      // The real server keeps "Hero Banner Images" under this fixed ID.
      if (b.categoryId !== "66f186046ac06aadbb1b2799") throw fail(400, "Please Provide categoryId");
      return mock.state.banners;
    },
    "GET /settings": () => mock.state.settings,
    "GET /merchandise/all": () => ({ merchandise: mock.state.merchandise.filter((x) => x.isEnabled), totals: 2 }),
    "GET /dinning/all": () => ({ foods: mock.state.foods.filter((x) => x.isEnabled), totals: 2 }),
    "GET /dinning/category": () => mock.state.groups,
    "GET /coupons/getcoupon/:code": (_b, _t, code) => {
      const c = mock.state.coupons.find((x) => x.couponCode === code);
      return c ? { ...c, exists: true } : { message: "Coupon not Exists", exists: false };
    },
    "POST /ticket-booking/create": book,
    "POST /payments/create-link": (b) => {
      const s = mock.state;
      if (!/^[a-f0-9]{24}$/i.test(b.orderId ?? "") || !["admin", "web"].includes(b.channel)) throw fail(400, "Invalid payment link request");
      const booking = s.bookings.find((x) => x._id === b.orderId && x.status === 1 && x.payment_status === "pending");
      if (!booking) throw fail(409, "Payment requires reconciliation");
      const [day, month, year] = booking.bookingDate.split("/"), today = new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);
      if (`20${year}-${month}-${day}` < today) throw fail(409, "The visit date of this booking has passed, so it can no longer be paid. Please make a new booking.");
      const known = s.payments.find((p) => p.bookingId === booking._id);
      s.linkTries = { ...s.linkTries, [booking._id]: (s.linkTries?.[booking._id] ?? 0) + 1 };
      if (s.linkTries[booking._id] > 10) throw fail(429, "Too many requests for this payment link. Please wait 15 minutes.");
      const alive = known && Date.now() < known.paymentLinkUpdatedAt + 15 * 60_000;
      if (alive && known.payment_link) return known;
      if (alive) throw fail(409, "A payment link was already requested for this booking. Please check the email and SMS for it, or try again in a minute.");
      if (known) throw fail(409, "The payment link for this booking has expired and cannot be renewed. If nothing was paid, please make a new booking.");
      const paymentLink = s.nextLink ?? `https://${PAY_HOST}/v3/${Math.random().toString(36).slice(2, 10)}`;
      s.payments.push({ _id: id(300 + s.payments.length), bookingId: booking._id, amount: booking.amount, payment_status: "pending", payment_link: paymentLink, paymentLinkUpdatedAt: Date.now() });
      s.linksMade = (s.linksMade ?? 0) + 1;
      return { subAmount: Number(booking.totalAmount), invoiceNumber: booking.bookingId + "00mock", paymentLink };
    },
    "GET /payments/status/:id": (_b, _t, id) => {
      const booking = mock.state.bookings.find((x) => x._id === id && x.status === 1);
      if (!booking) throw fail(404, "Booking not found");
      return { bookingId: booking.bookingId, status: booking.payment_status };
    },
    "POST /customer/signup": (b) => {
      if (b.password !== b.confirmPassword) throw fail(400, "Password and Confirm Password not matched");
      if (mock.state.customers.some((c) => c.email === b.email)) throw fail(400, "Customer with same email already exists");
      const c = { _id: id(200 + mock.state.customers.length), fullName: b.fullName, email: b.email, phone: b.phone, password: b.password, customerType: b.customerType, isOtpVerified: false, status: 1 };
      mock.state.customers.push(c);
      sendCode(c, 400);
      return publicCustomer(c);
    },
    "POST /customer/login": (b) => {
      const c = limited(`password ${b.email}`, 5, () => {
        const found = mock.state.customers.find((x) => x.email === b.email && x.password === b.password);
        if (!found) throw fail(401, "Invalid login");
        return found;
      });
      if (!c.isOtpVerified) {
        sendCode(c);
        return { success: false, statusCode: 400, message: "Please verify OTP", data: { userId: c._id } };
      }
      return startSession(c);
    },
    "POST /customer/google-login": (b) => {
      // The tests stand in for Google's signed proof with "mock-google:" and an email address.
      const [, from, email] = /^(mock|local)-google:(\S+@\S+)$/.exec(b.googleToken ?? "") ?? [];
      if (!email || Object.keys(b).length !== 1) throw fail(400, "Google authentication failed");
      let c = mock.state.customers.find((x) => x.email === email);
      if (!c) mock.state.customers.push((c = { _id: id(200 + mock.state.customers.length), fullName: from === "local" ? "Local Google" : "Gita Mock", email, isOtpVerified: false, status: 1 }));
      const proven = c.isOtpVerified, answer = startSession(c);
      Object.assign(c, { isOtpVerified: proven, googleSession: c.session });
      return answer;
    },
    "POST /customer/verify-otp": (b) => limited(`code ${b._id}`, 10, () => {
      const c = mock.state.customers.find((x) => x._id === b._id);
      if (!c || !(c.tries > 0)) throw denied();
      c.tries--;
      if (c.code !== b.enteredOtp) throw denied();
      c.tries = 0;
      return { ...startSession(c), success: true, message: "OTP verified successfully" };
    }),
    "POST /customer/send-otp": (b) => {
      if (b.channel !== "web" || Object.keys(b).some((k) => k !== "_id" && k !== "channel")) throw fail(410, "Sign in again to request a login OTP");
      return { message: "If still pending, the login code will be sent again." };
    },
    "POST /customer/forgot-password": (b) => {
      if (Object.keys(b).some((k) => !["email", "channel"].includes(k))) throw fail(400, "Invalid or expired recovery request");
      // The newest server counts every address, with or without an account.
      if (mock.state.resetRefusal) throw fail(429, mock.state.resetRefusal);
      const asked = (mock.state.resetAsked ??= {});
      if (Date.now() - asked[b.email] < 60_000) throw fail(429, "You asked for a code a moment ago. Please wait 1 minute and try again.");
      asked[b.email] = Date.now();
      const c = mock.state.customers.find((x) => x.email === b.email);
      if (c) c.resetTries = 5;
      return { success: true, message: "If eligible, the account will receive recovery instructions." };
    },
    "POST /customer/reset-password": (b) => {
      const c = mock.state.customers.find((x) => x.email === b.email);
      if (typeof b.password !== "string" || b.password.length < 8 || b.password !== b.confirmPassword || !c || !(c.resetTries-- > 0) || b.code !== RESET_CODE) throw fail(400, "Invalid or expired recovery request");
      Object.assign(c, { password: b.password, session: null, resetTries: 0 });
      return { success: true, message: "Password changed. Sign in again." };
    },
    "POST /customer/me": (_b, token) => {
      const c = token && mock.state.customers.find((x) => x.session === token);
      if (!c) throw fail(401, "Session expired. Please sign in again.");
      // The newest server lists only what was booked with the account's email and its proven mobile number. A Google
      // login has proven the email, so that is enough.
      const own = (b) => b.email === c.email && (c.googleSession === token || String(b.phoneNumber).slice(-10) === c.phone?.slice(-10));
      return { customer: publicCustomer(c), bookings: mock.state.bookings.filter(own).reverse(), bookingLogs: [], bookingSubscription: [] };
    },
  };

  const server = http.createServer(async (req, res) => {
    const s = mock.state;
    const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE", "Content-Type": "application/json" };
    if (req.method === "OPTIONS") return res.writeHead(204, { ...headers, "Access-Control-Allow-Headers": req.headers["access-control-request-headers"] ?? "" }).end();
    let raw = "";
    for await (const part of req) raw += part;
    const body = raw ? JSON.parse(raw) : {};
    const token = req.headers.authorization?.replace(/^Bearer +/i, "");
    s.requests.push({ method: req.method, url: req.url, body, token, referer: req.headers.referer });
    const [, base, code] = /^(\/coupons\/getcoupon\/|\/payments\/status\/)([^/?]+)$/.exec(req.url) ?? [];
    const route = routes[`${req.method} ${code ? base + (base.startsWith("/coupons") ? ":code" : ":id") : req.url}`];
    const at = s.faults.findIndex((f) => req.url.startsWith(f.path));
    const fault = at < 0 ? {} : s.faults.splice(at, 1)[0];
    if (fault.delay) await new Promise((r) => setTimeout(r, fault.delay));
    if (fault.hold) await fault.hold;
    if (fault.drop) return req.socket.destroy();
    if (req.url.startsWith("/files/") && !fault.status) {
      const [, color] = /-([0-9a-f]{6})/.exec(req.url) ?? [];
      if (!color) return res.writeHead(404, headers).end();
      return res.writeHead(200, { ...headers, "Content-Type": "image/svg+xml" }).end(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="#${color}"/><circle cx="800" cy="450" r="300" fill="#fff" opacity=".4"/></svg>`);
    }
    if (fault.html) return res.writeHead(502, { ...headers, "Content-Type": "text/html" }).end("<h1>Bad gateway</h1>");
    try {
      if (fault.status && !fault.afterSaving) throw fail(fault.status, fault.message ?? "Mock fault");
      if (!route) throw fail(404, "Not found");
      const data = route(body, token, code && decodeURIComponent(code));
      if (fault.status) throw fail(fault.status, "Booking operation failed");
      res.writeHead(req.method === "POST" ? 201 : 200, headers).end(JSON.stringify({ data, statusCode: 200, timestamp: new Date().toISOString() }));
    } catch (e) {
      res.writeHead(e.status ?? 500, headers).end(JSON.stringify({ statusCode: e.status ?? 500, timestamp: new Date().toISOString(), error: "Mock", message: e.message }));
    }
  });
  await new Promise((r) => server.listen(port, "127.0.0.1", r));
  return Object.assign(mock, { url: `http://127.0.0.1:${server.address().port}`, reset: () => (mock.state = freshState()), close: () => new Promise((r) => { server.closeAllConnections(); server.close(r); }) });
}
