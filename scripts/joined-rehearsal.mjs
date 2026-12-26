/**
 * Lets verify-joined.mjs be tried without the backend: `--rehearse`. It puts online-mock.mjs behind the same addresses
 * as the backend's local test server, with the same made-up people, prices and coupons. It proves that the test works.
 * It proves nothing about the backend.
 */
import http from "node:http";
import { CODE, RESET_CODE, startMock } from "./online-mock.mjs";

const DAY = 86_400_000;
const id = (n) => n.toString(16).padStart(24, "0");

function madeUp(state) {
  const customer = (n, name, fullName, isOtpVerified = true) => ({ _id: id(n), fullName, email: `${name}@example.invalid`, phone: `910000000${n}`, password: "Local-Customer-Test-1", isOtpVerified, status: 1, customerType: "Individual", tries: 0, session: null });
  const food = (n, name, price, isEnabled = true) => ({ _id: id(n), name, desc: "Made-up item", type: "Veg", price, categoryId: id(900), isEnabled, status: 1 });
  const coupon = (n, couponCode, percentage, more = {}) => ({ _id: id(n), couponCode, offerName: `Offer ${couponCode}`, subTitle: "Made-up offer", description: "<p>Only for the local test server.</p>", percentage, minTickets: 1, startDate: Date.now() - 30 * DAY, endDate: Date.now() + 60 * DAY, isEnabled: true, status: 1, ...more });
  const booking = (n, bookingId, payment_status, amount) => ({ _id: id(n), bookingId, bookingDate: "10/01/27", email: "asha@example.invalid", fullName: "Asha Sample", status: 1, payment_status, amount, totalAmount: `${amount}.00`, ticketMeta: { totalTicketCount: 2 } });
  Object.assign(state.settings, { appName: "Local test park", maxCount: 40, priceMeta: { weekdaysPrice: { adult: 1000, child: 700, senior: 600, disabled: 500 }, weekendPrice: { adult: 1200, child: 900, senior: 800, disabled: 500 } } });
  state.unpaidLimit = 3;
  state.groups = [{ _id: id(900), name: "Veg", status: 1 }];
  state.foods = [food(901, "Veg Sandwich", 120), food(902, "Switched-off Snack", 90, false)];
  state.merchandise = [{ ...food(911, "Swim Cap", 150), size: ["Free size"] }, { ...food(912, "Switched-off Towel", 300, false), size: ["Free size"] }];
  state.coupons = [coupon(921, "LOCALTEN10", 10), coupon(922, "LOCALGRP20", 20, { minTickets: 5 }), coupon(923, "LOCALOFF30", 30, { isEnabled: false }), coupon(924, "LOCALEND40", 40, { startDate: Date.now() - 60 * DAY, endDate: Date.now() - 30 * DAY })];
  state.customers = [customer(101, "asha", "Asha Sample"), customer(102, "planholder", "Prem Planholder"), customer(103, "fewtickets", "Fay Fewtickets"), customer(104, "newcustomer", "Nora Newcustomer", false), customer(106, "unpaidplan", "Uma Unpaidplan")];
  state.bookings = [booking(931, "JOYNPAID", "success", 3090), booking(932, "JOYNWAIT", "pending", 2000), booking(933, "JOYNFAIL", "failure", 1000)];
  state.plans = [{ email: "planholder@example.invalid", left: 188 }, { email: "fewtickets@example.invalid", left: 1 }];
}

export async function rehearse({ backend, helper, website }) {
  const mock = await startMock(0);
  madeUp(mock.state);
  const read = async (req) => { const parts = []; for await (const p of req) parts.push(p); return Buffer.concat(parts); };
  const front = http.createServer(async (req, res) => {
    const body = await read(req);
    if (req.url === "/payments/callback") {
      return res.writeHead(302, { Location: `${website}/paymentfailed/${new URLSearchParams(body.toString()).get("udf1")}` }).end();
    }
    const reply = await fetch(mock.url + req.url, { method: req.method, headers: { "Content-Type": "application/json", ...(req.headers.authorization ? { Authorization: req.headers.authorization } : {}), ...(req.headers["access-control-request-headers"] ? { "Access-Control-Request-Headers": req.headers["access-control-request-headers"] } : {}) }, body: body.length ? body : undefined });
    res.writeHead(reply.status, Object.fromEntries([...reply.headers].filter(([k]) => /^(access-control|content-type)/.test(k)))).end(Buffer.from(await reply.arrayBuffer()));
  });
  const page = http.createServer((req, res) => {
    const s = mock.state;
    // Every new link needs an address that the website accepts.
    s.nextLink = "https://payu-stand-in.invalid/pay/rehearsal";
    const at = new Date().toISOString();
    const lists = {
      "/messages": () => s.customers.filter((c) => c.code || c.resetTries > 0).map((c) => ({ at, to: c.phone, template: "otp_auth", code: c.resetTries > 0 ? RESET_CODE : CODE })),
      "/payments": () => s.payments.map((p) => { const b = s.bookings.find((x) => x._id === p.bookingId); return { at, invoice: `${b.bookingId}00mock`, amount: b.totalAmount, link: p.payment_link, udf: { udf1: b._id, udf2: "web", udf3: "false", udf4: "false" } }; }).reverse(),
      "/stored/bookings": () => s.bookings,
      "/stored/bookingssubscriptions": () => s.plans.map((p) => ({ email: p.email, bookingData: { noOfTickets: p.left } })),
      "/stored/dinnings": () => s.foods,
      "/stored/merchandises": () => s.merchandise,
    };
    if (req.url === "/") return res.end("<h1>Local test server</h1>");
    if (req.url === "/reset") { mock.reset(); madeUp(mock.state); return res.end("{}"); }
    if (req.url.startsWith("/whatsapp?answer=")) { s.messages = req.url.endsWith("refused") ? "failed" : "accepted"; return res.end("{}"); }
    if (!lists[req.url]) return res.writeHead(404).end();
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(lists[req.url]()));
  });
  await Promise.all([[front, backend], [page, helper]].map(([server, address]) => new Promise((done, failed) => server.once("error", failed).listen(new URL(address).port, "127.0.0.1", done))));
  return async () => { for (const s of [front, page]) { s.closeAllConnections(); s.close(); } await mock.close(); };
}
