/**
 * Browser checks of this website joined to the backend's own code, on its local test server (test/local-server in the
 * backend folder). Everyone in it is made up, it has no internet, and it forgets everything when it stops.
 *
 * 1. Start it as its own instructions say, and allow this website: -Website http://localhost:3300
 * 2. Build: NEXT_PUBLIC_ONLINE_BOOKING=on NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:4600 npm run build
 *    To test paying as well, add NEXT_PUBLIC_ONLINE_PAYMENT=on NEXT_PUBLIC_PAYMENT_HOSTS=payu-stand-in.invalid
 *    For the home banners, add NEXT_PUBLIC_PHOTO_ORIGIN=http://127.0.0.1:4601 (the helper page, one port higher)
 *    For the Google login, add NEXT_PUBLIC_GOOGLE_CLIENT_ID=local-test.apps.googleusercontent.com
 * 3. With the same settings: node scripts/verify-joined.mjs [http://127.0.0.1:4600] [--only=part,part]
 *    Start the test server anew before each run: it allows each account one reset code a minute and three an hour.
 *
 * Only addresses on this computer are accepted. The browser is kept from every other one, PayU included.
 * --rehearse tries this script against joined-rehearsal.mjs when the backend is not there. That says nothing about it.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const stop = (why) => { console.error(why); process.exit(2); };
const options = process.argv.slice(2);
const wanted = options.find((o) => o.startsWith("--only="))?.slice(7).split(",");
const backend = (options.find((o) => !o.startsWith("--")) ?? "http://127.0.0.1:4600").replace(/\/$/, "");
if (!/^http:\/\/(127\.0\.0\.1|localhost):\d{4,5}$/.test(backend)) stop(`Refused: ${backend} is not an address on this computer, such as http://127.0.0.1:4600.`);
const helper = `http://127.0.0.1:${+new URL(backend).port + 1}`; // its page with messages, codes and payments
const website = "http://localhost:3300";
const payHost = "payu-stand-in.invalid";
/** Google's script is not loaded. This stands in for it, and the backend's test server stands in for Google's check. */
const googleScript = `window.google = { accounts: { id: { initialize(o) { window.qaAnswer = o.callback; }, renderButton(place) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = "Stand-in Google button"; b.onclick = () => window.qaAnswer({ credential: window.qaCredential }); place.append(b); } } } };`;
const withGoogle = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID === "local-test.apps.googleusercontent.com";
const pictures = process.env.NEXT_PUBLIC_PHOTO_ORIGIN === helper;
const paying = process.env.NEXT_PUBLIC_ONLINE_PAYMENT === "on" && process.env.NEXT_PUBLIC_PAYMENT_HOSTS === payHost;

const scripts = fs.readdirSync(".next/static", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(".next/static", f), "utf8")).join("\n");
if (!scripts.includes(backend)) stop(`Refused: this build does not use ${backend}. Build it first, as described at the top of this file.`);

const rehearsal = options.includes("--rehearse") ? await (await import("./joined-rehearsal.mjs")).rehearse({ backend, helper, website }) : null;
const get = async (address) => (await fetch(address, { signal: AbortSignal.timeout(10_000) })).text();
// Another program may use the same port, so look for the two names that only the local test server has.
const marked = await Promise.all([get(helper + "/"), get(backend + "/settings")]).then(([a, b]) => a.includes("Local test server") && b.includes("Local test park"), () => false);
if (!marked) stop(`Refused: the backend's local test server does not answer at ${backend}.`);
const list = async (name) => JSON.parse(await get(`${helper}/${name}`));
const tell = (what) => fetch(`${helper}/${what}`, { method: "POST" });
const findStored = async (reference) => (await list("stored/bookings")).find((b) => b.bookingId === reference);
await tell("reset");
// The fixed ID in lib/backend.ts. The visitor's own request is not changed, so the server must know it.
const bannerCategory = "66f186046ac06aadbb1b2799";

const load = createRequire(import.meta.url);
const npx = path.join(process.env.USERPROFILE || "", "AppData/Local/npm-cache/_npx");
const installed = (name) => {
  for (const c of [name, ...(fs.existsSync(npx) ? fs.readdirSync(npx).map((d) => path.join(npx, d, "node_modules", name)) : [])]) {
    try { return load.resolve(c); } catch {}
  }
  throw Error(`Install ${name} first.`);
};
const shots = process.env.QA_OUTPUT;
if (shots) fs.mkdirSync(shots, { recursive: true });
let checks = 0, failed = 0;
const check = (name, good, detail = "") => { checks++; if (!good) { failed++; console.log("FAIL", name, String(detail).replace(/\s+/g, " ").slice(0, 400)); } };

const site = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3300"], { stdio: "ignore", windowsHide: true });
for (let i = 0; i < 100; i++) { try { if ((await fetch(website + "/robots.txt")).ok) break; } catch {} await new Promise((r) => setTimeout(r, 100)); }
if (site.exitCode !== null) stop("Refused: port 3300 is in use. Nothing was tested.");
const browser = await load(process.env.PLAYWRIGHT_MODULE || installed("playwright-core"))[process.env.BROWSER || "chromium"].launch({ executablePath: process.env.BROWSER_EXECUTABLE || process.env.CHROMIUM_EXECUTABLE });

/** A visitor with a browser of their own. `change` alters the next booking on its way, to get the server's own refusal. */
async function visitor(part) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", locale: "en-IN", timezoneId: "Asia/Kolkata" });
  const v = { guest: newGuest(), change: null, outside: [], refused: [] };
  await context.route("**/*", (r) => {
    const q = r.request(), url = q.url();
    if (url.startsWith(website + "/")) return r.continue();
    if (pictures && url.startsWith(helper + "/files/")) return r.continue();
    if (withGoogle && url === "https://accounts.google.com/gsi/client") return r.fulfill({ contentType: "text/javascript", body: googleScript });
    if (url.startsWith(backend + "/")) {
      if (!v.change || !url.endsWith("/ticket-booking/create") || q.method() !== "POST") return r.continue();
      const body = { ...q.postDataJSON(), ...v.change };
      v.change = null;
      return r.continue({ postData: JSON.stringify(body) });
    }
    if (paying && q.isNavigationRequest() && url.startsWith(`https://${payHost}/`)) return r.fulfill({ contentType: "text/html", body: "<title>Stand-in payment page</title><h1>Stand-in payment page</h1>" });
    v.outside.push(url);
    return r.abort();
  });
  context.setDefaultTimeout(15_000);
  const page = await context.newPage();
  page.on("pageerror", (e) => check(`${part}: no page error`, false, e.message));
  page.on("console", (m) => check(`${part}: nothing is blocked`, !/Content Security Policy|CORS/i.test(m.text()), m.text()));
  const main = page.locator("main");
  return Object.assign(v, {
    page,
    text: () => main.innerText(),
    see: async (name, words) => check(`${part}: ${name}`, await page.getByText(words).filter({ visible: true }).first().waitFor({ timeout: 15_000 }).then(() => true, () => false), await main.innerText().catch(() => "")),
    fill: async (values) => { for (const [label, value] of Object.entries(values)) await main.getByLabel(label).first().fill(value); },
    press: (name) => page.getByRole("button", { name, exact: true }).and(page.locator("button:not(.sr-only)")).filter({ visible: true }).first().click(),
    picture: async (name) => { if (shots) await page.screenshot({ path: path.join(shots, `${name}.png`), fullPage: true }); },
    finish: async () => { check(`${part}: only this computer is contacted`, !v.outside.length, v.outside.join()); await context.close(); },
  });
}

/** The code in the newest WhatsApp message to this number that came after `since`. */
async function codeFor(phone, since) {
  for (let i = 0; i < 40; i++) {
    const found = (await list("messages")).find((m) => m.code && m.to.endsWith(phone) && m.at >= since);
    if (found) return found.code;
    await new Promise((r) => setTimeout(r, 250));
  }
  return "";
}
const wrong = (code) => (code === "111111" ? "222222" : "111111");
const now = () => new Date().toISOString();

const password = "Local-Customer-Test-1";
const person = (name) => ({ Email: `${name}@example.invalid`, Password: password });
const logIn = async (v, who) => { await v.page.goto(website + "/login/"); await v.fill(who); await v.press("Log in"); };
/** The server takes three unpaid bookings from one phone number or email, so every visitor here is someone else. */
let guests = 400;
const newGuest = () => { guests++; return { "Name for the booking": "Gopal Sample", "Mobile number": `90000 00${guests}`, Email: `gopal${guests}@example.invalid`, "PIN code": "581334" }; };
/** Each part books on days of its own. */
const visitDay = (weeks, weekend = false) => { const d = new Date(Date.now() + (14 + weeks * 7) * 86_400_000); while ([0, 6].includes(d.getDay()) !== weekend) d.setDate(d.getDate() + 1); return new Intl.DateTimeFormat("en-CA").format(d); };
const asServer = (date) => date.split("-").reverse().map((x) => x.slice(-2)).join("/");
const next = async (v) => { await v.press("Continue"); await v.page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); };
async function toExtras(v, date, more = 0) {
  await v.page.getByLabel("Visit date", { exact: true }).fill(date);
  await next(v);
  await v.page.getByRole("heading", { name: "How many are coming?" }).waitFor();
  for (let i = 0; i < more; i++) await v.page.getByRole("button", { name: "One more adult ticket" }).click();
  await next(v);
  await v.page.getByRole("heading", { name: "Add extras" }).waitFor();
}
async function book(v, date, details = v.guest) {
  await v.page.goto(website + "/book/");
  await toExtras(v, date);
  await next(v);
  await v.fill(details);
  await v.press("Save booking");
}
/** The number that the page shows for the booking that was just saved. */
const reference = async (v) => /Booking number\s+(\w+)/.exec(await v.text())?.[1] ?? "";
const amount = (b) => Number(b?.amount?.$numberDecimal ?? b?.amount);
const planLeft = async (who) => (await list("stored/bookingssubscriptions")).find((p) => p.email === who.Email)?.bookingData.noOfTickets;

const parts = {
  async "prices"() {
    const v = await visitor("prices");
    await v.page.goto(website + "/tickets/");
    for (const price of ["₹1,000", "₹1,200", "₹700", "₹900", "₹600", "₹800", "₹500"]) await v.see(`the server's ${price}`, price);
    check("prices: none of the website's own", !/₹(789|636)\b/.test(await v.text()));
    await v.picture("prices");
    await v.page.goto(website + "/food-and-shop/#shop");
    await v.see("the shop shows the server's item", "Swim Cap");
    const shop = (await v.text()).replace(/\s+/g, " ");
    const stored = (await list("stored/merchandises")).filter((m) => m.isEnabled !== false && m.status !== 0);
    check("prices: every shop item that is on sale has the stored price", stored.length > 0 && stored.every((m) => shop.includes(m.name) && shop.includes(`₹${Number(m.price).toLocaleString("en-IN")}`)), shop);
    check("prices: the shop shows no switched-off item and none of the website's own", !/Switched-off|Rash guards|₹1,800/.test(shop), shop);
    await v.picture("shop-prices");
    await v.page.goto(website + "/book/");
    await toExtras(v, visitDay(8));
    for (const m of stored) await v.see(`the booking form asks the same for ${m.name}`, `₹${Number(m.price).toLocaleString("en-IN")} each`);
    await v.finish();
  },
  async "sign-up"() {
    const v = await visitor("sign-up");
    const maya = { "Your name": "Maya Sample", Email: "maya@example.invalid", "Mobile number": "90000 00302" };
    const form = async () => {
      await v.page.goto(website + "/signup/");
      await v.fill(maya);
      await v.page.getByLabel(/^Password \(/).fill("Local-New-Test-1");
      await v.page.getByLabel(/^Password again/).fill("Local-New-Test-1");
      await v.press("Create account");
    };
    const since = now();
    await form();
    await v.see("asks for the code", "Enter your code");
    const code = await codeFor("9000000302", since);
    check("sign-up: the code was sent on WhatsApp", /^\d{6}$/.test(code));
    await v.fill({ "6-digit code": wrong(code) });
    await v.press("Check code");
    await v.see("a wrong code is refused", "That code is not right");
    await v.fill({ "6-digit code": code });
    await v.press("Check code");
    await v.see("finishes logged in", "Hello, Maya Sample");
    await v.see("has no bookings", "No bookings yet.");
    // My bookings lists what was booked with this email and this proven mobile number. The form fills in both.
    await book(v, visitDay(14), { "PIN code": "581334" });
    await v.see("a booking without typing the details again", "Your booking is saved");
    const first = await reference(v), stored = await findStored(first);
    check("sign-up: it holds the account's email and number", stored?.email === maya.Email && String(stored?.phoneNumber).endsWith("9000000302"), JSON.stringify(stored));
    const other = await fetch(backend + "/ticket-booking/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bookingDate: asServer(visitDay(14)), adult: 1, child: 0, senior: 0, disabled: 0, food: [], merchandise: [], couponCode: null, fullName: "Someone Else", phoneNumber: "9000000399", email: maya.Email, pincode: "581334" }) }).then((r) => r.json());
    await v.page.goto(website + "/account/");
    await v.see("the booking is under My bookings", first);
    check("sign-up: My bookings says that it is not paid", (await v.page.locator("main li", { hasText: first }).innerText()).includes("Not paid yet"));
    check("sign-up: a booking with this email and another number is not listed", !!other.data?.bookingId && !(await v.text()).includes(other.data.bookingId), JSON.stringify(other));
    await v.see("and the page says so", "A booking with another email or mobile number is not listed here.");
    await v.picture("my-bookings");
    await v.press("Log out");
    await form();
    await v.see("the same email cannot sign up twice", "already has an account");
    await v.finish();
  },
  async "login"() {
    const v = await visitor("login");
    await logIn(v, { ...person("asha"), Password: "Not-the-password" });
    await v.see("a wrong password", "do not match an account");
    await logIn(v, person("nobody"));
    await v.see("an unknown email gets the same answer", "do not match an account");
    await logIn(v, person("asha"));
    await v.see("the customer's name", "Hello, Asha Sample");
    for (const [code, words] of [["JOYNPAID", "Confirmed"], ["JOYNWAIT", "Not paid yet"], ["JOYNFAIL", "Payment not completed"]]) {
      check(`login: ${code} is shown as "${words}"`, (await v.page.locator("main li", { hasText: code }).innerText().catch(() => "")).includes(words));
    }
    await v.picture("my-bookings");
    await v.page.reload();
    await v.see("a reload keeps the login", "Hello, Asha Sample");
    await v.press("Log out");
    await v.see("logged out", "Log in to see the bookings");
    const since = now();
    await logIn(v, person("newcustomer"));
    await v.see("an account that is not checked yet asks for a code", "Enter your code");
    await v.fill({ "6-digit code": await codeFor("0000000104", since) });
    await v.press("Check code");
    await v.see("the code logs in", "Hello, Nora Newcustomer");
    await v.finish();
  },
  async "recovery"() {
    const v = await visitor("recovery");
    const who = person("fewtickets"), since = now();
    await v.page.goto(website + "/forgot-password/");
    await v.fill({ Email: `nobody${Date.now()}@example.invalid` });
    await v.press("Send code");
    await v.see("an unknown email", "If this email has an account");
    await v.press("Ask for a new code");
    await v.fill({ Email: who.Email });
    await v.press("Send code");
    await v.see("a known email gets the same answer", "If this email has an account");
    const code = await codeFor("0000000103", since);
    check("recovery: the code was sent on WhatsApp", /^\d{6}$/.test(code));
    await v.press("Ask for a new code");
    await v.fill({ Email: who.Email });
    await v.press("Send code");
    await v.see("asking again at once says how long to wait", "You asked for a code a moment ago. Please wait 1 minute and try again.");
    await v.press("I already have a code");
    await v.fill({ Email: who.Email });
    await v.fill({ "Reset code": wrong(code) });
    await v.page.getByLabel(/^New password \(/).fill("Local-Changed-Test-1");
    await v.page.getByLabel(/^New password again/).fill("Local-Changed-Test-1");
    await v.press("Change password");
    await v.see("a wrong code changes nothing", "That code is not right");
    await v.fill({ "Reset code": code });
    await v.press("Change password");
    await v.see("the password is changed", "Your password is changed");
    await logIn(v, who);
    await v.see("the old password stops working", "do not match an account");
    await logIn(v, { ...who, Password: "Local-Changed-Test-1" });
    await v.see("the new password works", "Hello, Fay Fewtickets");

    // One ticket is left on this customer's plan, so the second one is to be paid.
    await book(v, visitDay(1), { ...v.guest, Email: who.Email });
    await v.see("a plan with one ticket left: saved", "Your booking is saved");
    await v.see("a plan with one ticket left: says so", "Your prepaid plan covers some of these tickets.");
    const saved = await findStored(await reference(v));
    check("plan: one ticket is paid by the plan and one is not", amount(saved) === 1000 && saved.payment_status === "pending" && (await planLeft(who)) === 0, JSON.stringify([saved?.amount, await planLeft(who)]));
    await v.finish();
  },
  async "booking"() {
    const v = await visitor("booking");
    const day = visitDay(2);
    await v.page.goto(website + "/book/");
    await toExtras(v, day);
    await v.page.locator("summary", { hasText: /^Veg/ }).click();
    check("booking: switched-off items are not sold", !(await v.text()).includes("Switched-off"));
    await v.page.getByRole("button", { name: "One more Veg Sandwich" }).click();
    await v.page.getByRole("button", { name: "One more Swim Cap, size Free size" }).click();
    await v.fill({ "Coupon code": "LOCALTEN10" });
    await v.press("Use coupon");
    await v.see("a coupon", "LOCALTEN10 added: 10% off tickets");
    await v.see("the coupon's own text, as words", "Only for the local test server.");
    await next(v);
    await v.fill(v.guest);
    await v.press("Save booking");
    await v.see("saved", "Your booking is saved");
    // Two adults at 1000, less 10%, with food for 120 and a cap for 150.
    await v.see("the server's total", "₹2,070");
    await v.see(paying ? "it can be paid" : "payment is closed", paying ? "It is not paid yet." : "Online payment is not open.");
    await v.picture("booking");
    const code = await reference(v), saved = await findStored(code);
    check("booking: the server stored the same", amount(saved) === 2070 && saved.payment_status === "pending" && saved.email === v.guest.Email && String(saved.bookingDate).includes(asServer(day)) && saved.ticketMeta.totalTicketCount === 2, JSON.stringify(saved));
    await v.page.reload();
    await v.see("a reload does not lose or repeat it", code);
    check("booking: stored once", (await list("stored/bookings")).filter((b) => b.email === v.guest.Email && b.bookingId === code).length === 1);
    await v.press("Make another booking");
    await book(v, visitDay(2, true));
    await v.see("a weekend: saved", "Your booking is saved");
    await v.see("a weekend: its own price", "₹2,400");
    await v.finish();
  },
  async "coupons"() {
    const v = await visitor("coupons");
    await v.page.goto(website + "/book/");
    await toExtras(v, visitDay(3));
    for (const [code, words] of [["NOSUCHCODE", "does not exist, or it has ended"], ["LOCALOFF30", "does not exist, or it has ended"], ["LOCALEND40", "This coupon has ended."], ["LOCALGRP20", "needs at least 5 tickets"]]) {
      await v.fill({ "Coupon code": code });
      await v.press("Use coupon");
      await v.see(code, words);
    }
    await v.press("Back to tickets");
    for (let i = 0; i < 3; i++) await v.page.getByRole("button", { name: "One more adult ticket" }).click();
    await next(v);
    await v.see("enough tickets for the group coupon", "LOCALGRP20 added: 20% off tickets");
    await next(v);
    await v.fill(v.guest);
    await v.press("Save booking");
    await v.see("the group coupon is taken off", "₹4,000");
    await v.finish();
  },
  async "refusals"() {
    // The page itself does not send these. The request is changed on its way, so that the real server refuses it.
    const v = await visitor("refusals");
    const off = (await list("stored/dinnings")).find((x) => x.name === "Switched-off Snack"), towel = (await list("stored/merchandises")).find((x) => x.name === "Switched-off Towel");
    check("refusals: the switched-off items were found", off && towel);
    await v.page.goto(website + "/book/");
    await toExtras(v, visitDay(4));
    await next(v);
    await v.fill(v.guest);
    const mine = async () => (await list("stored/bookings")).filter((b) => String(b.bookingDate).includes(asServer(visitDay(4)))).length;
    for (const [change, words, moved] of [
      [{ couponCode: "NOSUCHCODE" }, "This coupon code does not exist.", true],
      [{ couponCode: "LOCALOFF30" }, "This coupon is not available.", true],
      [{ couponCode: "LOCALEND40" }, "This coupon is not valid for the selected booking date.", true],
      [{ food: [{ foodId: off?._id, foodName: "x", foodCategory: "x", count: 1 }] }, "One of the food items is not available. Please remove it and try again.", true],
      [{ merchandise: [{ merchandiseId: towel?._id, merchandiseName: "x", merchandiseType: "x", count: 1, size: null }] }, "One of the merchandise items is not available. Please remove it and try again.", true],
      [{ bookingDate: "01/01/26" }, "Please choose today or a later date."],
      [{ adult: 0, child: 0, senior: 0, disabled: 0 }, "Please choose at least one ticket, in whole numbers."],
    ]) {
      v.change = change;
      await v.press("Save booking");
      await v.see(`"${words}"`, words);
      if (moved) await next(v);
    }
    check("refusals: nothing was saved", (await mine()) === 0, await mine());
    await v.press("Save booking");
    await v.see("the untouched booking is saved", "Your booking is saved");
    check("refusals: saved once", (await mine()) === 1, await mine());
    await v.finish();
  },
  async "limits"() {
    const v = await visitor("limits");
    const mine = async () => (await list("stored/bookings")).filter((b) => b.email === v.guest.Email).length;
    for (let n = 1; n <= 3; n++) {
      await book(v, visitDay(9 + n));
      await v.see(`unpaid booking ${n} is saved`, "Your booking is saved");
      await v.press("Make another booking");
    }
    await book(v, visitDay(13));
    await v.see("the fourth unpaid booking gets the server's reason", "You already have 3 unpaid bookings. Please pay for one of them, or wait 30 minutes and try again.");
    check("limits: the fourth is not saved", (await mine()) === 3, await mine());
    check("limits: the details are kept", (await v.page.getByLabel("Name for the booking").inputValue()) === "Gopal Sample");
    check("limits: it does not claim to be saved", !(await v.text()).includes("Your booking is saved"));
    await v.picture("limits-booking");

    // The server remembers wrong tries until it is stopped, so each run uses an address of its own.
    const triesUsed = "Too many wrong tries. Please wait 15 minutes and try again.";
    const run = Date.now();
    for (let n = 1; n <= 6; n++) {
      await logIn(v, { Email: `wrong${run}@example.invalid`, Password: "Not-the-password" });
      await v.see(`wrong password ${n}`, n < 6 ? "do not match an account" : triesUsed);
    }
    check("limits: nobody is logged in", !(await v.text()).includes("Hello,"));

    // Five wrong codes end a code. After ten in all, the right one has to wait too.
    const tara = { "Your name": "Tara Sample", Email: `tara${run}@example.invalid`, "Mobile number": "90000 00304" };
    const enter = async (code) => { await v.fill({ "6-digit code": code }); await v.press("Check code"); };
    let since = now();
    await v.page.goto(website + "/signup/");
    await v.fill(tara);
    await v.page.getByLabel(/^Password \(/).fill(password);
    await v.page.getByLabel(/^Password again/).fill(password);
    await v.press("Create account");
    for (let round = 1; round <= 3; round++) {
      await v.see(`code step ${round}`, "Enter your code");
      const code = await codeFor("9000000304", since);
      check(`limits: code ${round} was sent`, /^\d{6}$/.test(code));
      if (round === 3) {
        await enter(code);
        await v.see("after ten wrong codes the server's reason is shown", triesUsed);
        break;
      }
      for (let n = 1; n <= 5; n++) {
        const answer = v.page.waitForResponse((r) => r.url().endsWith("/customer/verify-otp") && r.request().method() === "POST");
        await enter(wrong(code));
        check(`limits: wrong code ${n} of code ${round} is refused`, (await answer).status() === 401);
        await v.see(`wrong code ${n} of code ${round} is explained`, n < 5 ? "That code is not right" : "Too many wrong codes. Log in to get a new one.");
      }
      since = now();
      await logIn(v, { Email: tara.Email, Password: password });
    }
    check("limits: the right code does not log in before the wait is over", !(await v.text()).includes("Hello,"));

    if (paying) {
      const payer = await visitor("limits");
      await book(payer, visitDay(14));
      await payer.see("a booking to pay", "Your booking is saved");
      const { _id } = await findStored(await reference(payer)), links = (await list("payments")).length;
      // The same request ten times, as someone would who keeps on asking.
      for (let n = 0; n < 10; n++) await fetch(backend + "/payments/create-link", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: _id, channel: "web" }) });
      await payer.page.locator("main button", { hasText: /^Pay/ }).click();
      await payer.see("too many requests for a payment link get the server's reason", "Too many requests for this payment link. Please wait 15 minutes.");
      check("limits: it can be tried again, and there is one link", (await payer.page.locator("main button", { hasText: "Try again" }).count()) === 1 && (await list("payments")).length === links + 1);
      await payer.picture("limits-payment");
      // A booking that takes no payment any more. The server's words for that are not for visitors.
      await payer.press("Make another booking");
      await book(payer, visitDay(15));
      await payer.see("another booking to pay", "Your booking is saved");
      await payer.page.evaluate(() => { const last = JSON.parse(sessionStorage.getItem("joynjoyy-booking")); last.saved.id = "f".repeat(24); sessionStorage.setItem("joynjoyy-booking", JSON.stringify(last)); });
      await payer.page.reload();
      await payer.page.locator("main button", { hasText: /^Pay/ }).click();
      await payer.see("a refusal in the server's own language is replaced", "We could not open the payment page.");
      check("limits: words of the server's program are not shown", !/reconciliation|Conflict|Exception/i.test(await payer.text()), await payer.text());
      // The booking page was left open until the visit day had passed: the same page, with a stored booking of yesterday.
      await payer.press("Make another booking");
      await book(payer, visitDay(16));
      await payer.see("a third booking to pay", "Your booking is saved");
      const { _id: missed } = await findStored("JOYNMISS"), before = (await list("payments")).length;
      await payer.page.evaluate((id) => { const last = JSON.parse(sessionStorage.getItem("joynjoyy-booking")); last.saved.id = id; sessionStorage.setItem("joynjoyy-booking", JSON.stringify(last)); }, missed);
      await payer.page.reload();
      await payer.page.locator("main button", { hasText: /^Pay/ }).click();
      await payer.see("a past visit gets the server's reason", "The visit date of this booking has passed, so it can no longer be paid. Please make a new booking.");
      check("limits: a past visit gets no link and cannot be asked for again", (await list("payments")).length === before && !(await payer.page.locator("main button", { hasText: /^Pay|Try again/ }).count()));
      await payer.finish();
    }
    await v.finish();
  },
  async "paying from My bookings"() {
    const v = await visitor("paying from My bookings");
    const card = (code) => v.page.locator("main li", { hasText: code });
    const pay = (code) => card(code).locator("button", { hasText: /^Pay/ });
    const { _id: waiting } = await findStored("JOYNWAIT");
    await logIn(v, person("asha"));
    await v.see("logged in", "Hello, Asha Sample");
    await v.see("an unpaid booking", "JOYNWAIT");
    if (!paying) {
      check("paying from My bookings: payment is closed, so nothing can be paid", !(await v.page.locator("main li button").count()));
      return v.finish();
    }
    check("paying from My bookings: only the unpaid booking can be paid, with the server's total", (await pay("JOYNWAIT").innerText()).startsWith("Pay ₹2,000") && (await v.page.locator("main li button").count()) === 1);
    check("paying from My bookings: not a failed or paid one", !(await pay("JOYNFAIL").count()) && !(await pay("JOYNPAID").count()));
    await v.picture("my-bookings-pay");
    const links = (await list("payments")).length;
    const page = async () => { await v.page.waitForURL(`https://${payHost}/**`, { timeout: 15_000 }); return v.page.url(); };
    // This booking already has its one link from the server, so no second one may be made.
    await pay("JOYNWAIT").evaluate((b) => { for (let i = 0; i < 5; i++) b.click(); });
    const first = await page();
    check("paying from My bookings: the server gives the link it already had", (rehearsal || first === `https://${payHost}/pay/JOYNWAIT00LOCL`) && (rehearsal || (await list("payments")).length === links), first);
    await v.page.goto(website + "/account/");
    await v.see("back without a result", "If you have paid, do not pay again.");
    check("paying from My bookings: no Pay button for it any more", !(await pay("JOYNWAIT").count()));
    await v.page.evaluate(() => sessionStorage.removeItem("joynjoyy-payments"));
    await v.page.reload();
    await pay("JOYNWAIT").click();
    check("paying from My bookings: even a browser that forgot gets the same link", (await page()) === first, v.page.url());

    // A booking made now with the account's own email and number. The booking form refuses such a made-up number, so this
    // goes to the server directly.
    const reply = await fetch(backend + "/ticket-booking/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bookingDate: asServer(visitDay(9)), adult: 1, child: 0, senior: 0, disabled: 0, food: [], merchandise: [], couponCode: null, fullName: "Asha Sample", phoneNumber: "910000000101", email: "asha@example.invalid", pincode: "581334" }) });
    check("paying from My bookings: a new booking is saved", reply.status === 201, `${reply.status} ${await reply.text()}`);
    const mine = (await list("stored/bookings")).filter((b) => b.email === "asha@example.invalid" && b.payment_status === "pending" && b._id !== waiting);
    check("paying from My bookings: one new unpaid booking", mine.length === 1, mine.length);
    await v.page.goto(website + "/account/");
    await v.see("it is listed", mine[0].bookingId);
    await v.see("until when its place is kept", "We keep your place until");
    const before = (await list("payments")).length;
    await pay(mine[0].bookingId).dblclick();
    const second = await page();
    const made = (await list("payments")).filter((p) => p.udf.udf1 === mine[0]._id);
    check("paying from My bookings: one new link, for the exact total", made.length === 1 && (await list("payments")).length === before + 1 && Number(made[0].amount) === amount(mine[0]) && made[0].link === second, JSON.stringify(made));
    await v.page.goto(website + "/account/");
    await v.see("its warning", "If you have paid, do not pay again.");
    check("paying from My bookings: the server still says pending for both", (await list("stored/bookings")).filter((b) => [waiting, mine[0]._id].includes(b._id)).every((b) => b.payment_status === "pending"));
    await v.finish();
  },
  async "home banners"() {
    const v = await visitor("home banners");
    const hero = v.page.locator("#hero");
    await v.page.goto(website + "/");
    if (!pictures) {
      await v.page.waitForTimeout(1500);
      check("home banners: without a picture address the page keeps its photographs", (await hero.getByRole("figure", { name: "Park photographs" }).count()) === 1);
      return v.finish();
    }
    const [first, second, ...more] = JSON.parse(await (await fetch(backend + "/cms/herobanner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ categoryId: bannerCategory }) })).text()).data.map((b) => b.bannerName);
    check("home banners: the server has two that are switched on", !!first && !!second && first !== second && !more.length, [first, second, ...more].join());
    const shown = async (name) => { const image = hero.getByRole("figure", { name: "Park banners" }).getByAltText(name, { exact: true }); return image.waitFor({ timeout: 15_000 }).then(() => image.evaluate((i) => i.complete && i.naturalWidth > 0), () => false); };
    check("home banners: the server's first banner is shown", await shown(first), await hero.innerText());
    await v.picture("home-banners");
    await hero.getByRole("button", { name: "Next banner" }).click();
    check("home banners: then the second", (await shown(second)) && (await hero.getByText("2 of 2").count()) === 1, await hero.innerText());
    await v.finish();
  },
  async "Google login"() {
    const v = await visitor("Google login");
    const button = v.page.getByRole("button", { name: "Stand-in Google button" });
    const answerWith = (credential) => v.page.evaluate((c) => { window.qaCredential = c; }, credential);
    await v.page.goto(website + "/login/");
    await v.see("the form", "Forgot your password?");
    if (!withGoogle) {
      await v.page.waitForTimeout(500);
      check("Google login: no button without a client ID", !(await button.count()));
      return v.finish();
    }
    await button.waitFor();
    await answerWith("something else");
    await button.click();
    await v.see("the server refuses anything that Google did not sign", "The Google login did not work.");
    await answerWith("local-google:asha@example.invalid");
    await button.click();
    await v.see("an account that is already there", "Hello, Asha Sample");
    await v.see("its bookings", "JOYNPAID");
    await v.see("by email alone", "Bookings made with asha@example.invalid.");
    await v.picture("google-my-bookings");
    await v.press("Log out");
    await v.page.goto(website + "/signup/");
    await button.waitFor();
    await answerWith(`local-google:gina${Date.now()}@example.invalid`);
    await button.click();
    await v.see("a new customer gets an account", "Hello, Local Google");
    await v.see("without bookings", "No bookings yet.");
    await v.finish();
  },
  async "admin's links"() {
    const v = await visitor("admin's links");
    const links = () => v.page.locator("footer ul[aria-label='Social media'] a").evaluateAll((a) => a.map((x) => x.href));
    await v.page.goto(website + "/account/");
    await v.page.waitForTimeout(1500);
    const own = await links();
    check("admin's links: nothing is set, so the website keeps its own", own.length === 3 && own.every((x) => /joynjoyy|61573875244052/i.test(x)), own.join());
    // As the admin page saves them, with a made-up member of staff of the test server.
    const send = (method, path_, body, token) => fetch(backend + path_, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
    const staff = (await (await send("POST", "/user/login", { email: "admin@example.invalid", password: "Local-Staff-Test-1" })).json()).data?.token;
    const settings = JSON.parse(await get(backend + "/settings")).data;
    const saved = await send("PUT", `/settings/update/${settings._id}`, { instagram: "https://www.instagram.com/samplepark", facebook: "facebook.com/samplepark", youtube: "https://youtu.be/sample", linkedIn: "9000012345", activeStatus: settings.activeStatus, startDate: settings.startDate, endDate: settings.endDate }, staff);
    check("admin's links: saved by the admin", saved.status === 200, `${saved.status} ${await saved.text()}`);
    await v.page.reload();
    await v.see("the WhatsApp number of the form", "ready to send to +91 90000 12345");
    check("admin's links: all three social pages", (await links()).join() === "https://www.instagram.com/samplepark,https://facebook.com/samplepark,https://youtu.be/sample", (await links()).join());
    await v.picture("admin-links");
    await v.finish();
  },
  async "prepaid plan"() {
    const v = await visitor("prepaid plan");
    const who = person("planholder"), before = await planLeft(who);
    await logIn(v, who);
    await v.see("logged in", "Hello, Prem Planholder");
    await book(v, visitDay(5), { ...v.guest, Email: who.Email });
    await v.see("saved", "Your booking is saved");
    await v.see("the plan pays", "Your prepaid plan covers it.");
    await v.picture("prepaid-plan");
    const saved = await findStored(await reference(v));
    check("prepaid plan: stored as paid by the plan", amount(saved) === 0 && saved.payment_status === "success" && saved.isSubscriptionBooking === true, JSON.stringify(saved));
    check("prepaid plan: two tickets are taken off", (await planLeft(who)) === before - 2, `${before} to ${await planLeft(who)}`);
    await v.press("Make another booking");
    await tell("whatsapp?answer=refused");
    await book(v, visitDay(5), { ...v.guest, Email: who.Email });
    await v.see("a message that is not sent does not undo the booking", "We could not send you a WhatsApp message");
    // A login code that cannot be sent either, for a new account and then for its owner's next login.
    const late = await visitor("code not sent");
    const lena = { Email: `lena${Date.now()}@example.invalid`, Password: password };
    await late.page.goto(website + "/signup/");
    await late.fill({ "Your name": "Lena Sample", Email: lena.Email, "Mobile number": "90000 00305" });
    await late.page.getByLabel(/^Password \(/).fill(password);
    await late.page.getByLabel(/^Password again/).fill(password);
    await late.press("Create account");
    await late.see("the new account is saved", "Your account is saved, but we could not send the code.");
    await logIn(late, lena);
    await late.see("the right password is not called wrong", "We could not send your code. Try again in a few minutes");
    await tell("whatsapp?answer=accepted");
    await logIn(late, lena);
    await late.see("the code comes when messages work again", "Enter your code");
    await late.finish();
    await v.finish();
    const other = await visitor("prepaid plan without a login");
    const left = await planLeft(who);
    await book(other, visitDay(5), { ...other.guest, Email: who.Email });
    await other.see("someone else with that email pays", "₹2,000");
    check("prepaid plan: it is not used without a login", (await planLeft(who)) === left);
    await other.finish();
  },
  async "full day"() {
    const v = await visitor("full day");
    const day = visitDay(6), free = visitDay(7);
    const on = async () => (await list("stored/bookings")).filter((b) => String(b.bookingDate).includes(asServer(day))).length;
    const limit = JSON.parse(await get(backend + "/settings")).data.maxCount;
    const one = (n) => fetch(backend + "/ticket-booking/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bookingDate: asServer(day), adult: 1, child: 0, senior: 0, disabled: 0, food: [], merchandise: [], couponCode: null, fullName: `Sample ${n}`, phoneNumber: `91${String(n).padStart(8, "0")}`, email: `sample${n}@example.invalid`, pincode: "581334" }) }).then((r) => r.status);
    const answers = [];
    for (let n = 0; n < limit; n++) answers.push(await one(n));
    check(`full day: ${limit} bookings fill the day`, answers.every((s) => s === 201) && (await on()) === limit, `${answers} ${await on()}`);
    await book(v, day);
    await v.see("another day is asked for", "This day is full. Pick another day.");
    check("full day: nothing more is saved", (await on()) === limit, await on());
    await v.picture("full-day");
    await toExtras(v, free);
    await next(v);
    check("full day: the details are kept", (await v.page.getByLabel("PIN code").inputValue()) === v.guest["PIN code"]);
    await v.press("Save booking");
    await v.see("another day works", "Your booking is saved");
    await v.finish();
  },
  async "unpaid booking and payment status"() {
    const v = await visitor("unpaid");
    const status = async (id) => JSON.parse(await get(`${backend}/payments/status/${id}`)).data;
    const seeds = await list("stored/bookings");
    // This customer has a prepaid plan that is not paid, so it must not be used.
    const who = person("unpaidplan");
    await logIn(v, who);
    await v.see("logged in", "Hello, Uma Unpaidplan");
    await book(v, visitDay(8), { ...v.guest, Email: who.Email });
    await v.see("saved", "Your booking is saved");
    await v.see("a plan that is not paid is not used", "₹2,000");
    const code = await reference(v), saved = await findStored(code);
    check("unpaid: the server says pending", (await status(saved._id)).status === "pending" && (await status(saved._id)).bookingId === code);
    check("unpaid: its status tells nothing else", Object.keys(await status(saved._id)).sort().join() === "bookingId,status");
    if (paying) {
      const links = (await list("payments")).length;
      await v.page.locator("main button", { hasText: /^Pay/ }).click();
      await v.page.waitForURL(`https://${payHost}/**`, { timeout: 15_000 });
      const [link] = await list("payments");
      check("unpaid: one payment link for the exact total", (await list("payments")).length === links + 1 && Number(link.amount) === 2000 && link.udf.udf1 === saved._id && v.page.url() === link.link, JSON.stringify(link));
      await v.page.goto(website + "/book/");
      await v.see("back without a result", "If you have paid, do not pay again.");
      await v.picture("unpaid-after-payu");
      // The server cannot confirm any payment yet, whatever PayU's form says.
      for (const answer of ["success", "failure"]) {
        // PayU's own page is not here, so this script sends the form that it would send.
        const reply = await fetch(backend + "/payments/callback", { method: "POST", redirect: "manual", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ txnid: link.invoice, mihpayid: "LOCAL" + link.invoice, status: answer, amount: String(link.amount), ...link.udf }) });
        const to = reply.headers.get("location") ?? "";
        check(`unpaid: PayU's "${answer}" sends the visitor to this website`, reply.status === 302 && to.startsWith(website + "/") && to.includes(saved._id), `${reply.status} ${to}`);
        await v.page.goto(to || website);
        await v.see(`PayU's "${answer}" is not believed`, "Your payment is being checked");
      }
      check("unpaid: still pending on the server", (await status(saved._id)).status === "pending");
    } else {
      await v.see("payment is closed", "Online payment is not open.");
      check("unpaid: no way to pay is offered", !(await v.page.locator("main button", { hasText: /^Pay/ }).count()));
    }
    for (const [name, words] of [["JOYNPAID", "This booking is paid"], ["JOYNFAIL", "This booking is not paid"], ["JOYNWAIT", "Your payment is being checked"]]) {
      // Both addresses give the same answer: the stored status decides, not the word in the address.
      for (const way of ["paymentsuccess", "paymentfailed"]) {
        await v.page.goto(`${website}/${way}/${seeds.find((b) => b.bookingId === name)._id}`);
        if (name === "JOYNWAIT") await v.page.waitForTimeout(500);
        await v.see(`/${way}/ for ${name}`, words);
      }
      await v.picture(`payment-${name}`);
    }
    await v.page.goto(`${website}/paymentsuccess/${"f".repeat(24)}`);
    await v.page.waitForTimeout(500);
    await v.see("an unknown booking claims nothing", "Your payment is being checked");
    await v.finish();
  },
};

try {
  // These come last, one at a time. Two log in the customer of the part "login", and a new login ends the one before. The
  // other two change what the others see: messages that fail, and 40 more bookings.
  const chosen = Object.entries(parts).filter(([name]) => !wanted || wanted.some((w) => name.startsWith(w)));
  const run = async ([name, part]) => { try { await part(); } catch (e) { check(`${name}: finished`, false, e.message); } };
  const alone = ["paying from My bookings", "Google login", "prepaid plan", "full day"];
  await Promise.all(chosen.filter(([name]) => !alone.includes(name)).map(run));
  for (const part of chosen.filter(([name]) => alone.includes(name))) await run(part);
} finally {
  await browser.close();
  site.kill();
  await tell("reset").catch(() => {});
  await rehearsal?.();
}
console.log(`${rehearsal ? "REHEARSAL, not the backend: " : ""}${checks} checks, ${failed} failed, payment ${paying ? "open" : "closed"}`);
process.exit(failed ? 1 : 0);
