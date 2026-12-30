/**
 * Browser checks of login and online booking, with the switch on, against scripts/online-mock.mjs only.
 * Build first: NEXT_PUBLIC_ONLINE_BOOKING=on NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:4010 npm run build
 * Then: node scripts/verify-online.mjs [part ...]   Every other host is blocked. No real server is ever called.
 * To test paying, set NEXT_PUBLIC_ONLINE_PAYMENT=on and NEXT_PUBLIC_PAYMENT_HOSTS=checkout.mock.test for both commands.
 * To test the admin's home banners, set NEXT_PUBLIC_PHOTO_ORIGIN=http://127.0.0.1:4010 for both.
 * To test the Google login, set NEXT_PUBLIC_GOOGLE_CLIENT_ID=mock-website.apps.googleusercontent.com for both. The tests
 * answer for Google themselves.
 * BROWSER=webkit runs the same checks in Safari's engine, when Playwright has it.
 */
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { CODE, freshState, PAY_HOST, RESET_CODE, startMock } from "./online-mock.mjs";

const load = createRequire(import.meta.url);
const npx = path.join(process.env.USERPROFILE || "", "AppData/Local/npm-cache/_npx");
const installed = (name) => {
  for (const c of [name, ...(fs.existsSync(npx) ? fs.readdirSync(npx).map((d) => path.join(npx, d, "node_modules", name)) : [])]) {
    try { return load.resolve(c); } catch {}
  }
  throw Error(`Install ${name} first.`);
};
const engine = process.env.BROWSER || "chromium";
const browsers = load(process.env.PLAYWRIGHT_MODULE || installed("playwright-core"));
const axePath = installed("axe-core/axe.min.js");
const backend = "http://127.0.0.1:4010";
const shots = process.env.QA_OUTPUT;
if (shots) fs.mkdirSync(shots, { recursive: true });
const widths = [320, 360, 375, 390, 414, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560];

let checks = 0;
const failures = [];
const check = (name, good, detail = "") => { checks++; if (!good) { failures.push(name); console.log("FAIL", name, String(detail).slice(0, 600)); } };

const port = await new Promise((r) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => r(p)); }); });
const origin = `http://127.0.0.1:${port}`;
const site = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "ignore", windowsHide: true });
for (let i = 0; i < 100; i++) { try { if ((await fetch(origin + "/robots.txt")).ok) break; } catch {} await new Promise((r) => setTimeout(r, 100)); }
const browser = await browsers[engine].launch({ executablePath: process.env.BROWSER_EXECUTABLE || process.env.CHROMIUM_EXECUTABLE });
/** Whether this build has payment open. */
const paying = process.env.NEXT_PUBLIC_ONLINE_PAYMENT === "on" && process.env.NEXT_PUBLIC_PAYMENT_HOSTS === PAY_HOST;

/** Whether this build may show the admin's pictures. */
const pictures = process.env.NEXT_PUBLIC_PHOTO_ORIGIN === backend;

/** Whether this build has the Google login, and a stand-in for Google's script. Pressing its button answers with window.qaCredential. */
const withGoogle = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID === "mock-website.apps.googleusercontent.com";
const googleScript = `window.google = { accounts: { id: {
  initialize(o) { (window.qaGoogle ??= []).push([o.client_id, o.ux_mode, o.auto_select].join()); window.qaAnswer = o.callback; },
  renderButton(place, look) {
    window.qaLook = look;
    const b = document.createElement("div");
    b.setAttribute("role", "button"); b.tabIndex = 0;
    b.style.cssText = "box-sizing:border-box;height:40px;border:1px solid #747775;border-radius:20px;background:#fff;color:#1f1f1f;font:500 14px/38px sans-serif;text-align:center;width:" + look.width + "px";
    b.textContent = look.text === "signup_with" ? "Sign up with Google" : "Sign in with Google";
    b.onclick = () => window.qaAnswer({ credential: window.qaCredential });
    place.append(b);
  },
} } };`;

/** The page of each part, to say what it showed when a part stops early. */
const opened = new Map();
/** A visitor with a browser and a backend of their own. */
async function visitor(part, { width = 390, direct = false } = {}) {
  const mock = await startMock(direct ? 4010 : 0);
  const context = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: "reduce", locale: "en-IN", timezoneId: "Asia/Kolkata" });
  const outside = [], console_ = [], paid = [], google = [];
  await context.route("**/*", (r) => {
    const url = r.request().url();
    if (url.startsWith(origin + "/")) return r.continue();
    if (url.startsWith(backend + "/")) {
      if (direct) return r.continue();
      const to = { url: mock.url + url.slice(backend.length) };
      // WebKit would show the page the stand-in's own port, which the security policy refuses.
      return engine === "webkit" ? r.fetch({ ...to, timeout: 0 }).then((response) => r.fulfill({ response })).catch(() => r.abort().catch(() => {})) : r.continue(to);
    }
    if (paying && r.request().isNavigationRequest() && url.startsWith(`https://${PAY_HOST}/`)) {
      paid.push({ url, referer: r.request().headers().referer ?? "" });
      return r.fulfill({ contentType: "text/html", body: "<title>Mock payment page</title><h1>Mock payment page</h1>" });
    }
    if (withGoogle && url === "https://accounts.google.com/gsi/client") {
      google.push({ from: new URL(page.url()).pathname, referer: r.request().headers().referer ?? "" });
      return mock.state.noGoogle ? r.abort() : r.fulfill({ contentType: "text/javascript", body: googleScript });
    }
    // The Contact page always has the park's Google map. It is blocked here like everything else outside.
    if (!url.startsWith("https://www.google.com/maps?")) outside.push(url);
    return r.abort();
  });
  // Waiting limits run 10 times faster, so that a slow reply can be tested.
  await context.addInitScript(() => { const real = AbortSignal.timeout.bind(AbortSignal); AbortSignal.timeout = (ms) => real(window.qaPatient ? ms : ms / 10); });
  const page = await context.newPage();
  opened.set(part, page);
  page.on("console", (m) => { console_.push(m.text()); check(`${part}: the security headers block nothing`, !/Content Security Policy/i.test(m.text()), m.text()); });
  page.on("pageerror", (e) => check(`${part}: no page error`, false, e.message));
  const sent = (path_) => mock.state.requests.filter((q) => q.url.startsWith(path_));
  const text = () => page.locator("main").innerText();
  /** Waits until that many requests have arrived, because a busy computer can take a while to send the first one. */
  const arrived = async (path_, count) => { for (let t = 0; t < 300 && sent(path_).length < count; t++) await page.waitForTimeout(50); };
  const see = async (name, words) => check(`${part}: ${name}`, await page.getByText(words).filter({ visible: true }).first().waitFor({ timeout: 15000 }).then(() => true, () => false), await text());
  const finish = async ({ payments = 0 } = {}) => {
    check(`${part}: no other host is contacted`, !outside.length, outside.join());
    check(`${part}: Google is asked only for the login step, and learns only the website's name`, google.every((g) => g.referer === origin + "/" && !["/", "/account/", "/book/", "/contact/"].includes(g.from)), JSON.stringify(google));
    const asked = mock.state.requests.filter((q) => /payment/.test(q.url) && !q.url.startsWith("/payments/status/")).map((q) => q.url);
    check(`${part}: the payment route is called ${payments} times`, asked.length === payments && asked.every((u) => u === "/payments/create-link"), asked.join());
    const links = mock.state.payments.map((p) => p.payment_link).filter(Boolean);
    check(`${part}: a payment link is never logged or kept for long`, !links.some((l) => console_.some((c) => c.includes(l))) && !(await page.evaluate(() => JSON.stringify(localStorage)).catch(() => "")).includes(PAY_HOST));
    const tokens = [...new Set(mock.state.requests.map((q) => q.token).filter(Boolean))];
    const leaks = [page.url(), ...console_, ...mock.state.requests.flatMap((q) => [q.url, JSON.stringify(q.body), q.referer ?? ""])].filter((x) => tokens.some((t) => x.includes(t)));
    check(`${part}: the token is never in an address, a body or a log`, !leaks.length, leaks.join());
    check(`${part}: nothing is kept in long-term storage`, await page.evaluate(() => !JSON.stringify(localStorage).includes("mock-session")).catch(() => true));
    await context.close();
    await mock.close();
  };
  return { page, context, mock, sent, arrived, see, text, finish, paid, google };
}

/** Every width, plus accessibility and pictures at phone and desktop size. `known`: rules that this page breaks in every build. */
async function screen(page, name, known = []) {
  const size = page.viewportSize();
  await page.evaluate(() => document.fonts.ready);
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: w < 700 ? 844 : 900 });
    await page.waitForTimeout(90);
    await page.evaluate((width) => new Promise((done) => { const look = () => requestAnimationFrame(innerWidth === width ? () => requestAnimationFrame(done) : look); look(); }), w);
    const issues = await page.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push("page wider than the screen");
      for (const e of document.querySelectorAll("main :is(h1,h2,h3,p,dd,dt,button,a,input,select,summary)")) {
        const r = e.getBoundingClientRect(), css = getComputedStyle(e);
        if (r.width < 3 || !r.height || css.visibility === "hidden" || e.closest(".sr-only")) continue;
        let row = e.parentElement; // cards and tabs that scroll sideways may end outside the screen
        while (row && !/auto|scroll/.test(getComputedStyle(row).overflowX)) row = row.parentElement;
        if (!row && (r.left < -1 || r.right > innerWidth + 1)) out.push("outside: " + e.textContent.trim().slice(0, 40));
        if (e.matches("button,h1,h2,h3,p,dd") && e.scrollWidth > e.clientWidth + 3) out.push("text too wide: " + e.textContent.trim().slice(0, 40));
        if (e.matches("button,input:not([type=radio],[type=checkbox]),select,summary") && (r.height < 43.9 || r.width < 43.9)) out.push("small target: " + (e.getAttribute("aria-label") || e.textContent).trim().slice(0, 40));
      }
      return [...new Set(out)];
    });
    check(`${name} at ${w}px`, !issues.length, issues.join(" | "));
  }
  for (const [kind, w, h] of [["phone", 390, 844], ["desktop", 1440, 900]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.addScriptTag({ path: axePath });
    const found = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] })).violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 120)}`)).then((all) => all.filter((v) => !known.includes(v.split(":")[0])));
    check(`${name} accessibility, ${kind}`, !found.length, found.join(" | "));
    if (shots) {
      await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(shots, `${name.replaceAll(" ", "-")}-${kind}.png`), fullPage: true });
    }
  }
  await page.setViewportSize(size);
}

const fill = async (page, values) => { for (const [label, value] of Object.entries(values)) await page.locator("main").getByLabel(label).first().fill(value); };
/** The button a visitor sees. Forms also have a hidden one, for the Enter key. */
const seen = (page, name) => page.getByRole("button", { name, exact: true }).and(page.locator("button:not(.sr-only)")).filter({ visible: true });
const press = (page, name) => seen(page, name).first().click();
const asha = { Email: "asha@example.test", Password: "Mock-pass-1" };
const ravi = { Email: "ravi@example.test", Password: "Mock-pass-2" };
const token = (page) => page.evaluate(() => sessionStorage.getItem("joynjoyy-session"));

const parts = {
  async "login"() {
    // Straight to the mock, so the browser's own cross-site rules are part of the test.
    const { page, mock, see, sent, finish } = await visitor("login", { direct: true });
    await page.goto(origin + "/login");
    check("the backend's /login link opens the login page", new URL(page.url()).pathname === "/login/" && (await page.getByRole("button", { name: "Log in", exact: true }).isVisible()));
    check("login page stays out of search", /noindex/.test(await page.locator("meta[name=robots]").first().getAttribute("content")));
    await press(page, "Log in");
    await see("empty form is explained", "Enter an email address");
    check("an empty form is not sent", !sent("/customer").length);
    await fill(page, { ...asha, Password: "wrong-password" });
    await press(page, "Log in");
    await see("wrong password", "do not match an account");
    check("a wrong password starts no session", !(await token(page)));
    await fill(page, asha);
    const before = sent("/customer/login").length;
    await page.getByRole("button", { name: "Log in", exact: true }).dblclick();
    await page.waitForURL("**/account/");
    await see("bookings shown", "JOYNMOCK");
    await see("server total shown", "₹1,622");
    check("a double click logs in once", sent("/customer/login").length === before + 1);
    check("the address is clean", page.url() === origin + "/account/", page.url());
    await page.reload();
    await see("still logged in after a reload", "Hello, Asha Mock");
    await page.goto(origin + "/login/");
    await page.waitForURL("**/account/");
    await see("a logged-in visitor skips the login page", "Hello, Asha Mock");
    mock.state.customers[0].session = "mock-session-somewhere-else";
    await page.reload();
    await see("an ended session is explained", "Your login has ended");
    check("an ended session is cleared", !(await token(page)));
    check("an ended session shows no booking", !(await page.locator("main").innerText()).includes("JOYNMOCK"));
    await page.getByRole("link", { name: "Log in", exact: true }).click();
    await page.waitForURL("**/login/");
    await fill(page, asha);
    await press(page, "Log in");
    await see("log in again", "JOYNMOCK");
    await press(page, "Log out");
    await see("log out", "Log in to see the bookings");
    check("log out clears the session", !(await token(page)));
    await page.reload();
    await see("still logged out after a reload", "Log in to see the bookings");
    await finish();
  },
  async "code"() {
    const { page, context, mock, see, sent, finish } = await visitor("code");
    await page.clock.install();
    await page.goto(origin + "/login/");
    mock.state.messages = "failed";
    await fill(page, ravi);
    await press(page, "Log in");
    await see("a code that could not be sent is not called a wrong password", "We could not send your code. Try again in a few minutes");
    check("and nothing says that the password is wrong", !(await page.locator("main").innerText()).includes("do not match an account"));
    mock.state.messages = "accepted";
    await fill(page, ravi);
    await press(page, "Log in");
    await see("a new account must enter a code", "Enter your code");
    await fill(page, { "6-digit code": "12" });
    await press(page, "Check code");
    await see("a short code is explained", "Enter the 6 digits");
    check("a short code is not sent", !sent("/customer/verify-otp").length);
    await fill(page, { "6-digit code": "111111" });
    await press(page, "Check code");
    await see("a wrong code is explained", "That code is not right");
    check("a wrong code starts no session", !(await token(page)));
    check("the code cannot be sent again at once", await page.getByRole("button", { name: /Send the code again in/ }).isDisabled());
    // One second at a time: each second is drawn before the next one starts, and WebKit needs a moment for that.
    const again = page.getByRole("button", { name: /^Send the code again/ });
    for (let i = 0; i < 200 && (await again.isDisabled()); i++) await page.clock.runFor(1000);
    await press(page, "Send the code again");
    await see("sending again is confirmed", "on its way again");
    check("sending again uses the agreed fields", JSON.stringify(sent("/customer/send-otp").map((q) => q.body)) === JSON.stringify([{ _id: mock.state.customers[1]._id, channel: "web" }]));
    check("and waits another minute", await page.getByRole("button", { name: /Send the code again in/ }).isDisabled());
    for (let i = 0; i < 4; i++) {
      const n = sent("/customer/verify-otp").length;
      await fill(page, { "6-digit code": "222222" });
      await press(page, "Check code");
      for (let t = 0; t < 40 && sent("/customer/verify-otp").length === n; t++) await new Promise((r) => setTimeout(r, 50));
      await page.clock.runFor(200);
    }
    await see("five wrong codes go back to login", "Too many wrong codes");
    await fill(page, ravi);
    await press(page, "Log in");
    await see("a new code step", "Enter your code");
    await fill(page, { "6-digit code": CODE });
    await press(page, "Check code");
    await see("the right code logs in", "Hello, Ravi Mock");
    await see("an account without bookings", "No bookings yet");
    check("the account is not in the address", !page.url().includes(mock.state.customers[1]._id));
    await context.clearCookies();
    await finish();
  },
  async "signup and recovery"() {
    const { page, mock, see, sent, finish } = await visitor("signup and recovery");
    const maya = { "Your name": "Maya Mock", Email: "maya@example.test", "Mobile number": "+91 90000 00009" };
    await page.goto(origin + "/signup/");
    await fill(page, { ...maya, "Mobile number": "12345" });
    await page.getByLabel(/^Password \(/).fill("short");
    await page.getByLabel(/^Password again/).fill("other");
    await press(page, "Create account");
    await see("short password", "Use at least 8 characters.");
    await see("different passwords", "not the same");
    await see("wrong phone number", "Enter a 10-digit Indian");
    check("nothing is sent yet", !sent("/customer").length);
    await fill(page, { ...maya, Email: "asha@example.test" });
    await page.getByLabel(/^Password \(/).fill("Mock-pass-9");
    await page.getByLabel(/^Password again/).fill("Mock-pass-9");
    await press(page, "Create account");
    await see("email already used", "already has an account");
    await fill(page, maya);
    await page.getByRole("button", { name: "Create account", exact: true }).dblclick();
    await see("sign-up asks for the code", "Enter your code");
    const made = sent("/customer/signup").filter((q) => q.body.email === "maya@example.test");
    check("a double click signs up once", made.length === 1, made.length);
    check("sign-up uses the agreed fields", JSON.stringify(made[0]?.body) === JSON.stringify({ fullName: "Maya Mock", email: "maya@example.test", phone: "9000000009", password: "Mock-pass-9", confirmPassword: "Mock-pass-9", customerType: "Individual" }), JSON.stringify(made[0]?.body));
    await fill(page, { "6-digit code": CODE });
    await press(page, "Check code");
    await see("sign-up finishes logged in", "Hello, Maya Mock");
    await press(page, "Log out");

    await page.goto(origin + "/signup/");
    mock.state.faults.push({ path: "/customer/signup", status: 400, message: "Invalid or expired login" });
    await fill(page, { ...maya, Email: "nocode@example.test" });
    await page.getByLabel(/^Password \(/).fill("Mock-pass-9");
    await page.getByLabel(/^Password again/).fill("Mock-pass-9");
    await press(page, "Create account");
    await see("the account is saved but the code failed", "Your account is saved");
    await page.getByRole("link", { name: "Create an account" }).click();
    await see("sign-up opens again from there", "We send a code to your mobile number");
    mock.state.messages = "failed";
    await fill(page, { ...maya, Email: "nocode2@example.test" });
    await page.getByLabel(/^Password \(/).fill("Mock-pass-9");
    await page.getByLabel(/^Password again/).fill("Mock-pass-9");
    await press(page, "Create account");
    await see("the same with the newest server's words", "Your account is saved");
    mock.state.messages = "accepted";

    await page.goto(origin + "/forgot-password/");
    await fill(page, { Email: "nobody@example.test" });
    await press(page, "Send code");
    await see("an unknown email gets the same answer", "If this email has an account");
    await press(page, "Ask for a new code");
    await fill(page, { Email: asha.Email });
    await press(page, "Send code");
    await see("a known email gets the same answer", "If this email has an account");
    for (const [name, email, refusal, says] of [
      ["asking again at once", asha.Email, "", "Please wait 1 minute and try again."],
      ["asking again at once, without an account", "nobody@example.test", "", "Please wait 1 minute and try again."],
      ["asking too often", asha.Email, "You asked for a code too often. Please wait 1 hour and try again.", "Please wait 1 hour and try again."],
      ["too many from one connection", asha.Email, "Too many requests from your connection. Please wait 15 minutes and try again.", "Please wait 15 minutes and try again."],
      ["any other words stay hidden", asha.Email, "ThrottlerException: table recovery_asks", "did not accept this"],
    ]) {
      mock.state.resetRefusal = refusal;
      await press(page, "Ask for a new code");
      await fill(page, { Email: email });
      await press(page, "Send code");
      await see(name, says);
      check(`recovery: ${name}: no code is promised`, !(await page.getByText("a code is on its way").isVisible()));
      await press(page, "I already have a code");
    }
    mock.state.resetRefusal = "";
    await fill(page, { "Reset code": "000000" });
    await page.getByLabel(/^New password \(/).fill("Mock-new-pass");
    await page.getByLabel(/^New password again/).fill("Mock-new-pass");
    await press(page, "Change password");
    await see("a wrong reset code", "That code is not right");
    await fill(page, { "Reset code": RESET_CODE });
    await press(page, "Change password");
    await see("the password is changed", "Your password is changed");
    check("a reset does not log in", !(await token(page)));
    await fill(page, asha);
    await press(page, "Log in");
    await see("the old password stops working", "do not match an account");
    await fill(page, { Password: "Mock-new-pass" });
    await press(page, "Log in");
    await see("the new password works", "JOYNMOCK");
    await finish();
  },
  async "login faults"() {
    const { page, context, mock, see, sent, finish } = await visitor("login faults");
    await page.goto(origin + "/login/");
    const attempt = async () => { await fill(page, asha); await press(page, "Log in"); };
    await context.setOffline(true);
    await attempt();
    await see("offline", "You are offline");
    check("offline sends nothing", !sent("/customer").length);
    await context.setOffline(false);
    for (const [fault, words] of [[{ status: 500 }, "not available right now"], [{ html: true }, "not available right now"], [{ drop: true }, "could not reach"], [{ delay: 2500 }, "taking too long"], [{ status: 429 }, "did not accept"]]) {
      // Chrome repeats a request by itself when a kept-open connection is cut, so cut the repeat as well.
      // Safari's engine does not, so clear what the fault before this one left over.
      mock.state.faults.length = 0;
      for (let n = fault.drop ? 2 : 1; n > 0; n--) mock.state.faults.push({ path: "/customer/login", ...fault });
      await attempt();
      await see(`login with ${JSON.stringify(fault)}`, words);
      // The server still finishes a slow login, and that ends any login made before it. Let it finish first.
      if (fault.delay) await page.waitForTimeout(fault.delay);
    }
    await attempt();
    await see("login works after the faults", "JOYNMOCK");
    mock.state.faults.push({ path: "/customer/me", status: 503 });
    await page.reload();
    await see("bookings not available", "not available right now");
    check("a server fault does not log out", !!(await token(page)));
    await press(page, "Try again");
    await see("bookings after trying again", "JOYNMOCK");
    for (const [from, to] of [["/verify-otp", "/login/"], ["/accountflow/", "/login/"], ["/accountsuccess", "/login/"]]) {
      const reply = await fetch(origin + from);
      check(`${from} opens the login page`, reply.status === 200 && new URL(reply.url).pathname === to, reply.url);
    }
    const map = await (await fetch(origin + "/sitemap.xml")).text();
    check("login pages are not in the sitemap", !/login|signup|password|account/.test(map));
    await finish();
  },
  async "login screens"() {
    const { page, see, finish } = await visitor("login screens");
    for (const [address, name] of [["/login/", "login"], ["/signup/", "sign up"], ["/forgot-password/", "forgot password"], ["/reset-password/", "reset password"], ["/account/", "my bookings logged out"]]) {
      await page.goto(origin + address);
      await screen(page, name);
    }
    await page.goto(origin + "/login/");
    await fill(page, ravi);
    await press(page, "Log in");
    await see("code screen", "Enter your code");
    await screen(page, "enter code");
    await page.goto(origin + "/login/");
    await fill(page, { ...asha, Password: "wrong" });
    await press(page, "Log in");
    await see("error screen", "do not match");
    await screen(page, "login error");
    await fill(page, asha);
    await press(page, "Log in");
    await see("bookings screen", "JOYNMOCK");
    await screen(page, "my bookings");
    await finish();
  },
};

/** A banner as the server sends it. A size that is not named is not there. */
const banner = (n, name, files) => ({ _id: n.toString(16).padStart(24, "0"), bannerName: name, ...Object.fromEntries(Object.entries(files).map(([size, file]) => [size, { url: /^[a-z]+:/.test(file) ? file : `${backend}/files/${file}?signature=mock` }])) });

/** Chrome repeats a request by itself when a kept-open connection is cut, so that fault is there more than once. */
const faulty = (path_, fault) => Array.from({ length: fault.drop ? 6 : 1 }, () => ({ path: path_, ...fault }));
/** Counts what the page itself asks for, without such repeats of the browser. */
const pageAsks = (page, path_) => {
  const count = { now: 0 };
  page.on("request", (q) => { if (q.method() !== "OPTIONS" && q.url().startsWith(backend + path_)) count.now++; });
  return count;
};

Object.assign(parts, {
  async "home banners"() {
    const { page, context, mock, sent, arrived, finish } = await visitor("home banners");
    const s = mock.state;
    const hero = page.locator("#hero"), photos = hero.getByRole("figure", { name: "Park photographs" }), banners = hero.getByRole("figure", { name: "Park banners" });
    const files = () => sent("/files/").map((q) => q.url.slice(7).split("?")[0]);
    const now = () => banners.locator("img").evaluateAll((all) => all.map((i) => `${i.alt}=${i.currentSrc.split("/files/")[1]?.split("?")[0]}`).join());
    const until = async (name, want) => { let got; for (let t = 0; t < 150 && (got = await now().catch(() => "")) !== want; t++) await page.waitForTimeout(50); check(`home banners: ${name}`, got === want, `${got} instead of ${want}`); };
    const open = async (list) => { s.banners = list; s.requests.length = 0; await page.goto(origin + "/"); if (pictures) await arrived("/cms/herobanner", 1); };
    const stay = async (name) => { await page.waitForTimeout(600); check(`home banners: ${name}`, (await photos.count()) === 1 && !(await banners.count()) && (await photos.locator("img").count()) >= 3 && (await hero.getByText("The castle entrance").count()) === 1, await hero.innerText()); };
    const three = [
      banner(0xb01, "Mock monsoon", { desktop: "d1-114488.svg", web: "w1-115588.svg", tab: "t1-116688.svg", mobile: "m1-117788.svg" }),
      banner(0xb02, "Mock <b>school</b> days", { web: "w2-882244.svg", tab: "t2-883344.svg" }),
      banner(0xb03, "Mock evening", { web: "w3-448822.svg" }),
    ];

    if (!pictures) {
      await open(three);
      await stay("without a picture address the page keeps its photographs");
      check("home banners: and asks for none", !sent("/cms").length && !files().length);
      return finish();
    }

    await open([]);
    await stay("no banners, so the photographs stay");
    check("home banners: asked once, with the agreed field", JSON.stringify(sent("/cms").map((q) => [q.method, q.url, q.body])) === JSON.stringify([["POST", "/cms/herobanner", { categoryId: "66f186046ac06aadbb1b2799" }]]), JSON.stringify(sent("/cms")));

    await page.addInitScript(() => {
      window.qaPaint = []; window.qaShift = 0;
      if (!PerformanceObserver.supportedEntryTypes.includes("largest-contentful-paint")) return;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.qaPaint.push(e.url); }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.qaShift += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(three);
    await until("the first banner takes the place of the photographs", "Mock monsoon=m1-117788.svg");
    check("home banners: the photographs are gone", !(await photos.count()));
    check("home banners: only the picture for this screen is loaded", files().join() === "m1-117788.svg", files().join());
    check("home banners: the picture's address learns nothing", sent("/files/").every((q) => !q.referer), JSON.stringify(sent("/files/")));
    check("home banners: the first big picture is still the page's own, and nothing moves", await page.evaluate(() => window.qaPaint.every((u) => !u.includes("/files/")) && window.qaShift < 0.01), await page.evaluate(() => JSON.stringify([window.qaPaint, window.qaShift])));
    check("home banners: the headline, both buttons and the timings link stay", (await hero.getByRole("heading", { level: 1 }).innerText()).includes("SPLASH") && (await hero.getByRole("link").allInnerTexts()).map((t) => t.trim()).join("|") === "Book tickets|Explore rides|Opens 10:30 AM, closing time varies by season" && (await hero.getByRole("link", { name: /^Opens/ }).getAttribute("href")) === "/plan-your-visit/#timings");
    check("home banners: the headline is in front", await hero.getByRole("link", { name: "Explore rides" }).evaluate((a) => { const r = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }));
    const next = hero.getByRole("button", { name: "Next banner" });
    check("home banners: it says which one", (await hero.getByText("1 of 3").count()) === 1);
    await next.click();
    await until("the next one, without a phone picture and with its name as it was typed", "Mock <b>school</b> days=t2-883344.svg");
    await next.click();
    await until("a banner with one picture only", "Mock evening=w3-448822.svg");
    await next.click();
    await until("after the last comes the first", "Mock monsoon=m1-117788.svg");
    await hero.getByRole("button", { name: "Previous banner" }).click();
    await until("and back", "Mock evening=w3-448822.svg");
    await next.focus();
    await page.keyboard.press("Enter");
    await until("with the keyboard", "Mock monsoon=m1-117788.svg");
    for (const [width, file] of [[833, "m1-117788.svg"], [834, "t1-116688.svg"], [1024, "w1-115588.svg"], [1440, "d1-114488.svg"]]) {
      await page.setViewportSize({ width, height: 900 });
      await until(`the picture for ${width}px`, `Mock monsoon=${file}`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload();
    await until("without movement for those who ask for that", "Mock monsoon=m1-117788.svg");
    await screen(page, "home banners");

    await open([three[2]]);
    await until("a single banner", "Mock evening=w3-448822.svg");
    check("home banners: a single one has no buttons", !(await hero.getByRole("button").count()));
    await open([banner(0xb04, "Mock broken", { web: "missing.svg" }), three[2], banner(0xb05, "Mock broken too", { web: "missing-too.svg" }), three[0]]);
    await until("a broken first picture is left out", "Mock evening=w3-448822.svg");
    await next.click();
    await until("so is a later one", "Mock monsoon=m1-117788.svg");
    check("home banners: the count follows", (await hero.getByText("2 of 2").count()) === 1, await hero.innerText());
    await open([banner(0xb06, "Mock broken", { web: "missing.svg" })]);
    await arrived("/files/", 1);
    await stay("only broken pictures, so the photographs stay");
    await open([banner(0xb07, "Mock other host", { web: "https://pictures.other.test/x.svg" }), banner(0xb08, "Mock script", { web: "javascript:alert(1)" }), banner(0xb09, "Mock no picture", {})]);
    await stay("pictures from anywhere else are not shown");
    check("home banners: nor asked for", !files().length);
    const asks = pageAsks(page, "/cms/herobanner");
    for (const [name, fault] of [["503", { status: 503 }], ["no answer", { drop: true }], ["a page that is not the backend", { html: true }]]) {
      s.faults = faulty("/cms/herobanner", fault);
      asks.now = 0;
      await open(three);
      await stay(`${name}: the photographs stay`);
      check(`home banners: ${name}: asked once, and the visitor sees no error`, asks.now === 1 && !/not available|try again/i.test(await hero.innerText()), asks.now);
      s.faults = [];
    }
    await context.setOffline(false);
    await finish();
  },
});

Object.assign(parts, {
  async "park links"() {
    const { page, mock, sent, arrived, see, finish } = await visitor("park links");
    const s = mock.state;
    const own = { whatsapp: "919739777566", instagram: "https://www.instagram.com/joynjoyywaterpark/", youtube: "https://www.youtube.com/@JoynjoyyWaterpark", facebook: "https://www.facebook.com/profile.php?id=61573875244052" };
    const park = { whatsapp: "919000012345", instagram: "https://instagram.com/mockpark", youtube: "https://www.youtube.com/@mockpark", facebook: "https://m.facebook.com/profile.php?id=123" };
    await page.addInitScript(() => { window.open = (address) => { window.qaOpened = String(address); return null; }; });
    /** Every link to WhatsApp and the social pages, hidden ones too: { kind: [addresses] }. */
    const links = () => page.evaluate(() => {
      const out = { whatsapp: [], instagram: [], youtube: [], facebook: [] };
      for (const a of document.querySelectorAll("a[href]")) {
        const host = new URL(a.href).hostname;
        if (host === "wa.me") out.whatsapp.push(new URL(a.href).pathname.slice(1));
        for (const kind of ["instagram", "youtube", "facebook"]) if (host.endsWith(`${kind}.com`)) out[kind].push(a.href);
      }
      return out;
    });
    const expect = async (name, want, kinds = ["instagram", "youtube", "facebook"]) => {
      let got;
      const good = () => kinds.every((k) => got[k].length) && Object.entries(got).every(([k, all]) => all.every((x) => x === want[k]));
      for (let t = 0; t < 150; t++) { got = await links(); if (good()) break; await page.waitForTimeout(50); }
      check(`park links: ${name}`, good(), JSON.stringify(got));
    };
    const open = async (path_, meta) => { s.settings.socialMeta = meta; s.requests.length = 0; await page.goto(origin + path_); await arrived("/settings", 1); };
    const given = { instagram: " http://instagram.com/mockpark ", youtube: "www.youtube.com/@mockpark", facebook: "https://m.facebook.com/profile.php?id=123", linkedIn: 9000012345, twitter: "https://x.com/mockpark" };
    const all = ["whatsapp", "instagram", "youtube", "facebook"];

    for (const [path_, kinds] of [["/", undefined], ["/stories/", all], ["/rides/", all], ["/resort/", all], ["/nearby/kandla-walk/", all], ["/contact/", undefined]]) {
      await open(path_, given);
      await expect(`${path_} has the admin's links`, park, kinds);
      await page.waitForTimeout(300);
      check(`park links: ${path_} asks for the settings once`, sent("/settings").length === 1, sent("/settings").length);
    }
    check("park links: each opens in a new tab and learns no address of ours", await page.locator('a[href*="mockpark"]').evaluateAll((a) => a.length > 0 && a.every((x) => x.target === "_blank" && x.rel === "noopener noreferrer")));
    await see("the contact page has the other WhatsApp number", "+91 90000 12345 (WhatsApp)");
    const contact = await page.locator("main address").innerText();
    check("park links: no phone number is called the WhatsApp number then", !contact.includes("Phone and WhatsApp") && contact.includes("+91 97397 77566"), contact);
    check("park links: calling still uses the phone numbers", await page.locator('a[href^="tel:"]').evaluateAll((a) => a.length > 2 && a.every((x) => !x.href.includes("9000012345"))));
    const form = page.locator("main form").filter({ hasText: "ready to send to +91 90000 12345" }).first();
    check("park links: the form names the number", (await form.count()) === 1);
    await form.getByLabel("Your name").fill("Dev Mock");
    await form.getByLabel("Phone number").fill("90000 00007");
    await form.locator('button[type="submit"]:not(.sr-only)').first().click();
    const sentTo = await page.waitForFunction(() => window.qaOpened, null, { timeout: 15000 }).then((h) => h.jsonValue(), () => "");
    check("park links: the form's message goes to the admin's number", sentTo.startsWith("https://wa.me/919000012345?text="), sentTo);
    await screen(page, "contact with other links");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: /menu/i }).first().click();
    check("park links: so do the links in the menu", JSON.stringify(await page.locator("dialog[open] ul[aria-label='Follow us'] a").evaluateAll((a) => a.map((x) => x.href))) === JSON.stringify([park.instagram, park.youtube, park.facebook]));
    await page.locator("dialog[open]").getByRole("link", { name: "Rides", exact: true }).first().click();
    await page.waitForURL(origin + "/rides/");
    await expect("they stay on the next page", park, all);
    check("park links: and nothing is asked again", sent("/settings").length === 1);

    await open("/contact/", null);
    await page.waitForTimeout(500);
    await expect("nothing set keeps the website's own", own);
    check("park links: with its own number beside the phone number", (await page.locator("main address").innerText()).includes("(Phone and WhatsApp)") && (await page.getByText("ready to send to +91 97397 77566").count()) >= 1 && !(await page.getByText("(WhatsApp)", { exact: true }).count()));
    await open("/stories/", { youtube: "youtu.be/mockclip", linkedIn: 919000012345 });
    await expect("only what is set changes", { ...own, whatsapp: park.whatsapp }, ["whatsapp", "instagram", "facebook"]);
    check("park links: a short YouTube address is used", (await page.locator('a[href="https://youtu.be/mockclip"]').count()) >= 1);
    for (const bad of [
      { instagram: "javascript:alert(1)", youtube: "https://youtube.com.other.test/@x", facebook: "https://other.test/facebook.com", linkedIn: 12345 },
      { instagram: "https://instagram.com", youtube: "https://x@youtube.com/@x", facebook: "https://facebook.com:8443/x", linkedIn: "call us" },
      { instagram: "data:text/html,x", youtube: "ftp://youtube.com/x", facebook: "@mockpark", linkedIn: { $numberDecimal: "1" } },
      { instagram: 5, youtube: ["https://youtube.com/@x"], facebook: "   ", linkedIn: 0 },
    ]) {
      await open("/stories/", bad);
      await page.waitForTimeout(300);
      await expect(`unusable values are left out: ${JSON.stringify(bad)}`, own, all);
    }
    const asks = pageAsks(page, "/settings");
    for (const [name, fault] of [["503", { status: 503 }], ["no answer", { drop: true }], ["a page that is not the backend", { html: true }]]) {
      s.faults = faulty("/settings", fault);
      asks.now = 0;
      await open("/stories/", given);
      await page.waitForTimeout(400);
      await expect(`${name}: the website's own links stay`, own, all);
      check(`park links: ${name}: asked once`, asks.now === 1, asks.now);
      s.faults = [];
    }
    for (const path_ of ["/tickets/", "/book/"]) {
      await open(path_, given);
      await expect(`${path_} uses the answer it already has`, park);
      await page.waitForTimeout(400);
      check(`park links: ${path_} asks for the settings once`, sent("/settings").length === 1, sent("/settings").length);
    }
    await finish();
  },
});

Object.assign(parts, {
  async "Google login"() {
    const { page, context, mock, see, sent, text, finish, google } = await visitor("Google login");
    const s = mock.state;
    const button = (name = "Sign in with Google") => page.locator("main").getByRole("button", { name, exact: true });
    const answerWith = (credential) => page.evaluate((c) => { window.qaCredential = c; }, credential);
    await page.goto(origin + "/login/");
    await see("the login form", "Forgot your password?");
    const rule = await page.locator('meta[name="referrer"]').getAttribute("content");
    if (!withGoogle) {
      await page.waitForTimeout(500);
      check("Google login: without a client ID there is no button and no script", !(await page.getByText("Google").count()) && !(await page.locator('script[src*="google"]').count()));
      check("Google login: and the login pages still name themselves to nobody", rule === "no-referrer", rule);
      return finish();
    }
    check("Google login: Google may learn the website's name, but no page address", rule === "strict-origin-when-cross-origin", rule);
    await button().waitFor({ timeout: 15000 });
    check("Google login: set up once, with the public client ID, in a window of its own", (await page.evaluate(() => window.qaGoogle.join("|"))) === "mock-website.apps.googleusercontent.com,popup,false", await page.evaluate(() => window.qaGoogle.join("|")));
    check("Google login: it never starts by itself", !sent("/customer").length);
    await screen(page, "login with Google");
    await page.getByRole("link", { name: "Create an account" }).click();
    await button("Sign up with Google").waitFor({ timeout: 15000 });
    await screen(page, "sign up with Google");
    await page.locator("main").getByRole("link", { name: "Log in", exact: true }).click();
    await button().waitFor({ timeout: 15000 });
    check("Google login: the script is loaded and set up once for all steps", google.length === 1 && (await page.evaluate(() => window.qaGoogle.length)) === 1, `${google.length} loads`);
    await page.getByRole("link", { name: "Forgot your password?" }).click();
    await see("the reset step", "Get a reset code");
    check("Google login: no button where a password is reset", !(await button().count()));
    await page.locator("main").getByRole("link", { name: "Log in", exact: true }).click();

    // Refused, unanswered, and closed by the visitor.
    await answerWith("not-from-google");
    await button().click();
    await see("a refused login is explained", "The Google login did not work. Try again, or use your email and password.");
    check("Google login: a refused one starts no session", !(await token(page)));
    await answerWith(undefined);
    const before = sent("/customer").length;
    await button().click();
    await page.waitForTimeout(200);
    check("Google login: without Google's proof nothing is sent", sent("/customer").length === before);
    await answerWith("mock-google:asha@example.test");
    for (const [name, fault, words] of [["503", { status: 503 }, "not available right now"], ["no answer", { drop: true }, "could not reach the park"], ["a page that is not the backend", { html: true }, "not available right now"]]) {
      s.faults = faulty("/customer/google-login", fault);
      await button().click();
      await see(`${name}: explained`, words);
      s.faults = [];
    }
    await context.setOffline(true);
    await button().click();
    await see("offline", "You are offline");
    await context.setOffline(false);

    // An account that has a mobile number: Google proves the email, so every booking with it is listed.
    s.bookings.push({ ...s.bookings[0], _id: "c".repeat(24), bookingId: "JOYNGOOG", phoneNumber: "9000000055" });
    s.requests.length = 0;
    s.faults.push({ path: "/customer/google-login", delay: 300 });
    await button().evaluate((b) => { for (let i = 0; i < 4; i++) b.click(); });
    await see("logged in", "Hello, Asha Mock");
    check("Google login: many presses log in once, with the agreed field", JSON.stringify(sent("/customer/google-login").map((q) => q.body)) === JSON.stringify([{ googleToken: "mock-google:asha@example.test" }]), JSON.stringify(sent("/customer/google-login")));
    await see("the booking with another number", "JOYNGOOG");
    await see("whose bookings these are", "Bookings made with asha@example.test.");
    check("Google login: Google's proof is not kept, shown or put in an address", !(await page.evaluate(() => JSON.stringify([{ ...sessionStorage }, { ...localStorage }, document.cookie, location.href]))).includes("mock-google") && !(await text()).includes("mock-google"));
    await page.reload();
    await see("still after a reload", "Bookings made with asha@example.test.");
    await press(page, "Log out");
    await see("logged out", "Log in to see the bookings");
    await page.goto(origin + "/login/");
    await fill(page, asha);
    await press(page, "Log in");
    await see("the password still works, and lists by both", "Bookings made with asha@example.test and your mobile number.");
    check("Google login: without Google's proof the other number's booking is not listed", !(await text()).includes("JOYNGOOG"));
    await press(page, "Log out");

    // A new customer, who has no mobile number yet.
    await page.goto(origin + "/signup/");
    await button("Sign up with Google").waitFor({ timeout: 15000 });
    await answerWith("mock-google:gita@example.test");
    await button("Sign up with Google").focus();
    await button("Sign up with Google").click();
    await see("a new account", "Hello, Gita Mock");
    await see("its bookings", "No bookings yet.");
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    await next(page);
    check("Google login: the booking form takes the name and email, and leaves the number open", (await page.getByLabel("Email").first().inputValue()) === "gita@example.test" && (await page.getByLabel("Mobile number").first().inputValue()) === "", await page.getByLabel("Email").first().inputValue());
    await page.goto(origin + "/account/");
    await press(page, "Log out");

    // Google's script does not load.
    s.noGoogle = true;
    await page.goto(origin + "/login/");
    await see("a script that does not load is explained", "The Google button could not load. Please use your email and password.");
    await fill(page, asha);
    await press(page, "Log in");
    await see("and the form still works", "Hello, Asha Mock");
    await finish();
  },
});

/** Made-up booking details, and a weekday and a weekend day well ahead. */
const guest = { "Name for the booking": "Dev Mock", "Mobile number": "90000 00007", Email: "dev@example.test", "PIN code": "581335" };
const ahead = (weekend) => { const d = new Date(Date.now() + 20 * 86_400_000); while ([0, 6].includes(d.getDay()) !== weekend) d.setDate(d.getDate() + 1); return new Intl.DateTimeFormat("en-CA").format(d); };
const asServer = (date) => date.split("-").reverse().map((x) => x.slice(-2)).join("/");
/** To the next step. The page then moves the focus to the step's heading, so wait for that before typing. */
const next = async (page) => { await press(page, "Continue"); await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); };
async function toDetails(page, date) {
  await page.getByLabel("Visit date", { exact: true }).fill(date);
  await next(page);
  await page.getByRole("heading", { name: "How many are coming?" }).waitFor();
  await next(page);
  await page.getByRole("heading", { name: "Add extras" }).waitFor();
}

Object.assign(parts, {
  async "booking"() {
    const { page, mock, see, sent, text, finish } = await visitor("booking", { direct: false });
    const [weekday, weekend] = [ahead(false), ahead(true)];
    await page.goto(origin + "/book/?adults=2&children=1");
    await page.getByLabel("Visit date", { exact: true }).fill("2020-01-01");
    await see("a past date is refused", "Pick today or a later date.");
    await page.getByLabel("Visit date", { exact: true }).fill(weekend);
    await next(page);
    await see("weekend price from the server", "₹922 each");
    await press(page, "Back to date");
    await page.getByLabel("Visit date", { exact: true }).fill(weekday);
    await next(page);
    await see("weekday price from the server", "₹811 each");
    await see("every ticket type has its own price", "₹645 each");
    await next(page);
    await page.getByText("Mock meals").click();
    await page.getByRole("button", { name: "One more Mock veg meal" }).click();
    await page.getByRole("button", { name: "One more Mock swim cap" }).click();
    await page.getByRole("button", { name: "One more Mock T-shirt, size M" }).dblclick();
    await see("extras use the server's prices", "₹222 each");
    await fill(page, { "Coupon code": "mockten" });
    await press(page, "Use coupon");
    await see("a good coupon", "MOCKTEN added: 10% off tickets");
    check("no total is shown before the server gives one", !/₹789|₹636|₹2,277/.test(await text()) && !/\bTotal\b/.test(await text()), await text());
    await next(page);
    await press(page, "Save booking");
    await see("missing details are explained", "Enter your 6-digit PIN code.");
    await fill(page, { ...guest, "Mobile number": "12345", Email: "wrong" });
    await press(page, "Save booking");
    await see("a wrong phone number is explained", "Enter a 10-digit Indian mobile number");
    check("nothing is sent before the details are right", !sent("/ticket-booking").length);
    await fill(page, guest);
    mock.state.faults.push({ path: "/ticket-booking/create", delay: 400 });
    await seen(page, "Save booking").first().evaluate((b) => { for (let i = 0; i < 5; i++) b.click(); });
    await page.keyboard.press("Enter");
    await see("the booking is saved", "Your booking is saved");
    const [q, ...more] = sent("/ticket-booking/create");
    check("five clicks and Enter send one booking", !more.length && mock.state.bookings.length === 2, more.length + 1);
    check("the booking uses the agreed fields", JSON.stringify(q?.body) === JSON.stringify({
      bookingDate: asServer(weekday), adult: 2, child: 1, senior: 0, disabled: 0,
      food: [{ foodId: mock.state.foods[0]._id, foodName: "Mock veg meal", foodCategory: mock.state.groups[0]._id, count: 1 }],
      merchandise: [{ merchandiseId: mock.state.merchandise[0]._id, merchandiseName: "Mock swim cap", merchandiseType: "Caps", count: 1, size: null }, { merchandiseId: mock.state.merchandise[1]._id, merchandiseName: "Mock T-shirt", merchandiseType: "Clothing", count: 2, size: "M" }],
      couponCode: "MOCKTEN", fullName: "Dev Mock", phoneNumber: "9000000007", email: "dev@example.test", pincode: "581335",
    }), JSON.stringify(q?.body));
    const saved = mock.state.bookings.at(-1), money = (n) => "₹" + Number(n).toLocaleString("en-IN", Number.isInteger(Number(n)) ? {} : { minimumFractionDigits: 2 });
    const shown = await text();
    for (const [name, value] of Object.entries({ reference: saved.bookingId, tickets: money(saved.totalAmountBeforeDiscount), discount: "−" + money(saved.discountAmount), food: money(saved.foodTotal), shop: money(saved.merchadiseTotal), "before tax": money(saved.totalBeforeTax), GST: money(saved.gstAmount), total: money(saved.totalAmount) })) check(`the server's ${name} is shown`, shown.includes(value), `${value} not in ${shown}`);
    if (paying) check("it can be paid once the total is known", (await seen(page, `Pay ${money(saved.totalAmount)}`).count()) === 1 && shown.includes("Pay only once."), shown);
    else check("it stops before payment with a clear message", shown.includes("It is not paid yet. Online payment is not open.") && shown.includes("Nothing has been charged") && !(await page.locator("main button", { hasText: /^Pay/ }).count()), shown);
    check("the address holds no booking", page.url() === origin + "/book/?adults=2&children=1", page.url());
    check("no personal detail is kept in the tab", await page.evaluate(() => !/Dev Mock|9000000007|dev@example|581335/.test(JSON.stringify(sessionStorage))));
    await page.reload();
    await see("a reload shows the same booking", saved.bookingId);
    check("a reload sends nothing again", sent("/ticket-booking/create").length === 1);
    await press(page, "Make another booking");
    await see("another booking is a clear choice", "Pick your day");
    await finish();
  },
  async "ticket prices"() {
    // The stand-in: weekdays 811, 655, 655, 645 and weekends 922, 733, 733, 722. The website's own prices are 789 and 636.
    const built = fs.readdirSync(".next/server/app", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));
    const own = built.filter((f) => /(₹|Rs |₹<!-- -->)(789|636)\b/.test(fs.readFileSync(path.join(".next/server/app", f), "utf8")));
    check("ticket prices: no built page holds the website's own ticket price", built.length > 45 && !own.length, own.join());
    const { page, mock, see, sent, arrived, text, finish } = await visitor("ticket prices");
    const asked = () => sent("/settings").length;
    const open = async (address) => { mock.state.requests.length = 0; await page.goto(origin + address); };
    const answer = async (question) => { const b = page.getByRole("button", { name: question }); if ((await b.getAttribute("aria-expanded")) !== "true") await b.click(); };
    const places = {
      "/tickets/": ["Weekend prices are for Saturday and Sunday", "₹811", "₹922", "₹645", "₹722"],
      "/": ["₹811"],
      "/rides/wave-pool/": ["Weekdays: Adult ₹811 · Child ₹655", "Weekends: Adult ₹922 · Child ₹733"],
      "/faq/": ["Weekdays: Adult ₹811 · Child ₹655 · Senior citizen ₹655 · Disabled ₹645", "Weekends: Adult ₹922 · Child ₹733 · Senior citizen ₹733 · Disabled ₹722"],
      "/guest-services/": ["Weekdays: ₹645", "Weekends: ₹722"],
      "/contact/": ["Weekdays: ₹811 each", "Weekends: ₹922 each", "Weekdays: ₹645 to ₹655 each", "Weekends: ₹722 to ₹733 each"],
    };
    const ready = async (address) => {
      if (address === "/faq/") await answer("How much is a day ticket?");
      if (address === "/contact/") for (const step of ["When", "Tickets"]) await page.getByRole("button", { name: "Next: " + step }).click();
    };
    for (const [address, words] of Object.entries(places)) {
      await open(address);
      await ready(address);
      for (const w of words) await see(`${address} shows the server's ${w}`, w);
      check(`ticket prices: ${address} asks the server once, and shows no other ticket price`, asked() === 1 && !/₹(789|636)\b/.test(await text()), asked());
      await screen(page, `prices ${address === "/" ? "home" : address.replaceAll("/", " ").trim()}`);
    }
    for (const [name, fault] of [["an error", { status: 500 }], ["no answer", { drop: true }], ["a slow answer", { delay: 2500 }], ["a page instead of data", { html: true }]]) {
      for (const address of name === "an error" ? Object.keys(places) : ["/tickets/"]) {
        // A browser repeats a dropped GET by itself, so there are enough faults for that. Contact asks for the park's
        // links first, and asks again for the prices because that failed.
        mock.state.faults = Array.from({ length: fault.drop ? 6 : address === "/contact/" ? 2 : 1 }, () => ({ path: "/settings", ...fault }));
        await open(address);
        await ready(address);
        await see(`${address} after ${name}: says so`, /prices? (are )?unavailable right now/i);
        check(`ticket prices: ${address} after ${name}: no ticket price at all`, !/₹(789|636|811|922|655|733|645|722)\b/.test(await text()));
        if (address === "/tickets/" && name === "an error") await screen(page, "prices unavailable");
        mock.state.faults = [];
      }
    }
    await press(page, "Try again");
    await see("trying again brings the prices", "₹811");
    mock.state.faults.push({ path: "/settings", status: 503 });
    await open("/contact/");
    await arrived("/settings", 1);
    await ready("/contact/");
    await see("a fault from before the prices were needed is not kept", "Weekdays: ₹811 each");
    check("ticket prices: the server was asked again for that", asked() === 2, asked());
    mock.state.faults.push({ path: "/settings", delay: 500 });
    await open("/tickets/");
    await see("while waiting, no price is guessed", "Checking today");
    check("ticket prices: nothing is shown before the answer", !/₹\d/.test(await text()));
    await see("then the price comes", "₹811");
    const meta = mock.state.settings.priceMeta;
    meta.weekdaysPrice = { adult: { $numberDecimal: "812.50" }, child: 0, senior: 655 };
    meta.weekendPrice = { ...meta.weekdaysPrice };
    await open("/tickets/");
    await see("one price for every day is shown once", "The same price on weekdays and weekends");
    check("ticket prices: paise, a free ticket and a ticket that is not sold", /₹812\.50/.test(await text()) && /Child\s+₹0\b/.test(await text()) && !/Disabled/.test(await page.getByRole("list", { name: "Day ticket prices" }).innerText()), await text());
    await open("/faq/");
    await ready("/faq/");
    await see("the answer follows", "Adult ₹812.50 · Child ₹0 · Senior citizen ₹655");
    delete meta.weekdaysPrice.adult;
    await open("/tickets/");
    await see("without an adult price nothing is sold", "Ticket prices are unavailable right now");
    await open("/book/");
    await see("the booking form says so too", "Ticket prices are unavailable.");
    await finish();
  },
  async "shop prices"() {
    // With booking on, no built page may hold the website's own shop prices. The Shop page and the booking form ask the server.
    const built = ["food-and-shop.html", "index.html"].map((f) => fs.readFileSync(path.join(".next/server/app", f), "utf8"));
    check("shop prices: no built page holds the website's own", !built.some((h) => /Rash guards<|Keychains (&amp;|&) magnets<|(₹|₹<!-- -->)(140|1,800)\b/.test(h)));
    const { page, mock, see, sent, text, finish } = await visitor("shop prices");
    const item = (n, name, price, more) => ({ _id: `${n}`.padStart(24, "0"), name, price, type: "souveniors", size: [], isEnabled: true, status: 1, ...more });
    mock.state.merchandise.push(item(901, "Mock magnet", 49.5, { size: ["One size"] }), item(902, "Mock hidden towel", 77, { type: "towels", isEnabled: false }), item(903, "Mock swim cap", 0, { type: "constructor" }));
    // Going to the same address with a # does not load the page again, so leave it first.
    const open = async () => { await page.goto("about:blank"); mock.state.requests.length = 0; await page.goto(origin + "/food-and-shop/#shop"); };
    const list = async () => (await text()).replace(/\s+/g, " ");
    /** What the booking form asks for each shop item. */
    const sold = async () => {
      await page.goto(origin + "/book/");
      await toDetails(page, ahead(false));
      await page.getByText("Mock magnet").first().waitFor();
      return page.locator("main").innerText().then((t) => t.replace(/\s+/g, " "));
    };
    await open();
    await see("the server's items are shown", "Mock T-shirt");
    const shown = await list();
    check("shop prices: names, sizes and prices are the server's", /CAPS Mock swim cap ₹111 /i.test(shown) && /Mock T-shirt Sizes: S, M, L ₹222 /.test(shown) && /SOUVENIRS Mock magnet One size ₹49\.50/i.test(shown) && /Mock swim cap ₹0/.test(shown), shown);
    check("shop prices: a switched-off item is not shown", !shown.includes("hidden towel"));
    check("shop prices: none of the website's own", !/Rash guards|Beach towel|₹140|₹1,800/.test(shown));
    check("shop prices: the shop is asked for once", sent("/merchandise/all").length === 1, sent("/merchandise/all").length);
    await screen(page, "shop prices");
    const form = await sold();
    check("shop prices: the booking form asks the same", ["₹111", "₹222", "₹49.50"].every((p) => form.includes(`${p} each`)), form);
    // The park changes a price. A visitor who goes back must not see the old one.
    mock.state.merchandise[1].price = 230;
    await page.goBack();
    await see("a changed price is there on the next visit", "₹230");
    check("shop prices: the old price is gone", !(await text()).includes("₹222"));
    check("shop prices: the form has the new one too", (await sold()).includes("₹230 each"));
    for (const [name, fault] of [["an error", { status: 500, message: "MongoServerError at MerchandiseService" }], ["no answer", { drop: true }], ["a page instead of data", { html: true }]]) {
      mock.state.faults = Array.from({ length: fault.drop ? 6 : 1 }, () => ({ path: "/merchandise/all", ...fault }));
      await open();
      await see(`after ${name} the page says so`, "Shop prices are unavailable right now.");
      check(`shop prices: after ${name} no price and no internal words`, !/₹\d|Mongo|Service/.test(await text()), await text());
      if (name === "an error") await screen(page, "shop unavailable");
      mock.state.faults = [];
    }
    await press(page, "Try again");
    await see("trying again brings the prices", "₹230");
    // The answer waits until the page was looked at, however slow the computer is.
    await page.addInitScript(() => { window.qaPatient = true; });
    let answer;
    mock.state.faults.push({ path: "/merchandise/all", hold: new Promise((r) => { answer = r; }) });
    await open();
    await see("while waiting, no price is guessed", "Checking today");
    check("shop prices: nothing is shown before the answer", !/₹\d/.test(await text()));
    answer();
    await see("then the prices come", "₹230");
    mock.state.merchandise = [];
    await open();
    await see("an empty shop is explained", "No shop items are on sale online right now.");
    await finish();
  },
  async "booking on a slow phone"() {
    const { page, context, see, finish } = await visitor("booking on a slow phone");
    let arrive;
    const code = new Promise((r) => { arrive = r; });
    await context.route(/\/_next\/static\/.*\.js/, async (r) => { await code; await r.continue(); });
    await page.goto(origin + "/book/", { waitUntil: "commit" });
    await page.getByLabel("Visit date", { exact: true }).fill(ahead(false));
    arrive();
    await see("a date picked before the page is ready is kept", "weekday hours");
    await next(page);
    await see("and the booking goes on", "How many are coming?");
    await finish();
  },
  async "booking limits and coupons"() {
    const { page, mock, see, sent, finish } = await visitor("booking limits and coupons");
    const day = ahead(false), other = ahead(true);
    const closed = new Date(Date.now() + 40 * 86_400_000), closedDay = new Intl.DateTimeFormat("en-CA").format(closed);
    Object.assign(mock.state.settings, { activeStatus: false, startDate: closed.getTime(), endDate: closed.getTime() + 86_400_000 });
    mock.state.fullDays.add(asServer(day));
    await page.goto(origin + "/book/");
    await page.getByLabel("Visit date", { exact: true }).fill(closedDay);
    await see("a closed date is refused", "not taking bookings for this date");
    check("a closed date cannot continue", await seen(page, "Continue").first().isDisabled());
    await toDetails(page, day);
    for (const [code, words] of [["NOSUCHCODE", "does not exist, or it has ended"], ["MOCKOLD", "This coupon has ended."], ["MOCKGROUP", "needs at least 10 tickets"]]) {
      await fill(page, { "Coupon code": code });
      await press(page, "Use coupon");
      await see(`coupon ${code}`, words);
      const stuck = await seen(page, "Continue").first().isDisabled();
      check(`coupon ${code} ${code === "NOSUCHCODE" ? "is not used" : "must be removed first"}`, stuck === (code !== "NOSUCHCODE"));
    }
    await press(page, "Remove MOCKGROUP");
    await next(page);
    await fill(page, guest);
    await press(page, "Save booking");
    await see("a full day asks for another date", "This day is full. Pick another day.");
    check("a full day is asked once, and nothing is saved", sent("/ticket-booking/create").length === 1 && mock.state.bookings.length === 1);
    await toDetails(page, other);
    await next(page);
    check("the details are kept", (await page.getByLabel("Name for the booking").inputValue()) === "Dev Mock" && (await page.getByLabel("PIN code").inputValue()) === "581335");
    check("the new date is not sent by itself", sent("/ticket-booking/create").length === 1);
    await press(page, "Save booking");
    await see("the new date is saved", "Your booking is saved");
    await see("the weekend total from the server", "₹1,844");
    await press(page, "Make another booking");
    // A coupon that is used up between the check and the booking.
    await toDetails(page, other);
    await fill(page, { "Coupon code": "MOCKUSED" });
    await press(page, "Use coupon");
    await see("coupon still looks fine", "MOCKUSED added");
    await next(page);
    await fill(page, guest);
    await press(page, "Save booking");
    await see("a coupon refused by the server is explained", "This coupon has expired. It was removed from your booking.");
    const tries = sent("/ticket-booking/create").length;
    await next(page);
    check("the details are kept after a refused coupon", (await page.getByLabel("Name for the booking").inputValue()) === "Dev Mock");
    check("nothing is sent again by itself", sent("/ticket-booking/create").length === tries);
    await press(page, "Save booking");
    await see("saved without the coupon", "Your booking is saved");
    check("the coupon is not sent again", sent("/ticket-booking/create").at(-1).body.couponCode === null);
    await press(page, "Make another booking");
    mock.state.settings.maxCount = 0;
    await page.reload();
    await see("a limit of 0 closes booking", "not taking online bookings");
    await finish();
  },
  async "booking faults"() {
    const { page, context, mock, see, sent, arrived, finish } = await visitor("booking faults");
    const day = ahead(false);
    mock.state.faults.push({ path: "/settings", status: 503 });
    await page.goto(origin + "/book/");
    await see("no prices, no booking", "Online booking is closed right now");
    mock.state.faults.push({ path: "/merchandise", status: 500 });
    await press(page, "Try again");
    await see("booking opens again", "Pick your day");
    await toDetails(page, day);
    await see("extras can fail alone", "You can continue without them");
    await next(page);
    await fill(page, guest);
    await context.setOffline(true);
    await press(page, "Save booking");
    await see("offline is explained", "You are offline");
    check("offline sends nothing", !sent("/ticket-booking").length);
    await context.setOffline(false);
    mock.state.faults.push({ path: "/ticket-booking/create", status: 400, message: "Mock refusal" });
    await press(page, "Save booking");
    await see("a refusal keeps the form", "did not accept this");
    mock.state.faults.push({ path: "/ticket-booking/create", status: 400, message: "Some details are not valid. Please check them and try again." });
    await press(page, "Save booking");
    await see("the server's own reason is shown", "Some details are not valid. Please check them and try again.");
    mock.state.faults.push({ path: "/ticket-booking/create", status: 500, message: "Pricing information is unavailable. Please try again later." });
    await press(page, "Save booking");
    await see("no prices means nothing was saved", "not available right now");
    for (const [name, fault] of [["saved, then an error", { status: 500, afterSaving: true }], ["a reply that never comes", { delay: 4000 }], ["a page that is not the backend", { html: true }]]) {
      const before = sent("/ticket-booking/create").length;
      mock.state.faults.push({ path: "/ticket-booking/create", ...fault });
      await press(page, "Save booking");
      await see(`${name}: check first`, "Your booking may already be saved");
      check(`${name}: sent once`, sent("/ticket-booking/create").length === before + 1);
      await page.reload();
      await see(`${name}: the warning stays after a reload`, "Your booking may already be saved");
      check(`${name}: still sent once`, sent("/ticket-booking/create").length === before + 1);
      await press(page, "Not saved, start again");
      await toDetails(page, day);
      await next(page);
      await fill(page, guest);
    }
    mock.state.faults.push({ path: "/ticket-booking/create", delay: 2000 });
    const before = sent("/ticket-booking/create").length;
    await press(page, "Save booking");
    await arrived("/ticket-booking/create", before + 1);
    await page.reload();
    await see("leaving while it is being sent", "Your booking may already be saved");
    await finish();
  },
  async "booking while logged in"() {
    const { page, mock, see, arrived, finish } = await visitor("booking while logged in");
    mock.state.bookings.push(...[["JOYNREFD", "refund-initiated"], ["JOYNNEWS", "a-later-status"]].map(([bookingId, payment_status]) => ({ ...mock.state.bookings[0], bookingId, payment_status })), { ...mock.state.bookings[0], bookingId: "JOYNPAIS", totalAmount: "1549.50" }, { ...mock.state.bookings[0], bookingId: "JOYNELSE", phoneNumber: "9000000055" });
    await page.goto(origin + "/login/");
    await fill(page, asha);
    await press(page, "Log in");
    await see("logged in", "JOYNMOCK");
    await see("a booking with a refund under way is shown", "Refund started");
    await see("paise are written in full", "₹1,549.50");
    check("a booking with another mobile number is not listed, and the page says so", !(await page.locator("main").innerText()).includes("JOYNELSE") && (await page.getByText("A booking with another email or mobile number is not listed here.").count()) === 1);
    await see("a status this site does not know is shown safely", "Ask the park");
    await page.getByRole("link", { name: "Book another visit" }).click();
    await page.waitForURL("**/book/");
    await toDetails(page, ahead(false));
    await next(page);
    check("known details are filled in", (await page.getByLabel("Name for the booking").inputValue()) === "Asha Mock" && (await page.getByLabel("Email").first().inputValue()) === "asha@example.test");
    await fill(page, { "PIN code": "581335" });
    await press(page, "Save booking");
    await see("saved", "Your booking is saved");
    await page.locator("main").getByRole("link", { name: "My bookings" }).last().click();
    await see("the new booking is under My bookings", mock.state.bookings.at(-1).bookingId);
    await see("and it is not paid", "Not paid yet");
    await page.goto(origin + "/book/");
    await press(page, "Make another booking");
    await toDetails(page, ahead(false));
    await next(page);
    await fill(page, { "PIN code": "581335" });
    mock.state.faults.push({ path: "/ticket-booking/create", status: 500, afterSaving: true });
    await press(page, "Save booking");
    await see("a lost answer says when My bookings can help", "If you used your account’s email and mobile number, you can also look under My bookings.");
    // The form asks for the account again. Let it have its answer before the login ends.
    mock.state.requests.length = 0;
    await press(page, "Not saved, start again");
    await arrived("/customer/me", 1);
    await page.waitForTimeout(300);
    check("the login is still there until then", !!(await token(page)));
    mock.state.customers[0].session = "mock-session-elsewhere";
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    await next(page);
    await see("an ended login is explained", "Your login has ended. You can still book here");
    check("an ended login is cleared", !(await token(page)));
    await finish();
  },
  async "booking with a login"() {
    const { page, mock, see, sent, text, finish } = await visitor("booking with a login");
    const create = "/ticket-booking/create";
    const day = ahead(false);
    const saveAgain = async () => { await press(page, "Make another booking"); await toDetails(page, day); await next(page); };
    mock.state.plans.push({ email: asha.Email, left: 3 });
    await page.goto(origin + "/book/");
    await toDetails(page, day);
    await next(page);
    await fill(page, { ...guest, "Email (required)": asha.Email });
    await press(page, "Save booking");
    await see("a guest with a plan holder's email pays the normal price", "It is not paid yet");
    await see("a guest learns how long the place is kept", "30 minutes");
    check("a guest sends no login, and hears nothing of a plan", !sent(create)[0].token && mock.state.plans[0].left === 3 && !/plan/i.test(await text()));
    await page.goto(origin + "/login/");
    await fill(page, asha);
    await press(page, "Log in");
    await see("logged in", "JOYNMOCK");
    await page.goto(origin + "/book/");
    await saveAgain();
    await fill(page, { "PIN code": "581335" });
    await press(page, "Save booking");
    await see("a plan holder has nothing to pay", "Your prepaid plan covers it");
    check("the login goes with the booking", sent(create).at(-1).token === mock.state.customers[0].session && mock.state.plans[0].left === 1);
    mock.state.messages = "failed";
    mock.state.plans[0].left = 2;
    await saveAgain();
    await fill(page, { "PIN code": "581335" });
    await press(page, "Save booking");
    await see("a message that was not sent is explained", "We could not send you a WhatsApp message");
    check("and the booking number is shown", (await text()).includes(mock.state.bookings.at(-1).bookingId));
    mock.state.plans[0].left = 1;
    await saveAgain();
    await fill(page, { "PIN code": "581335" });
    await press(page, "Save booking");
    await see("a plan that covers a part", "The total is for the rest");
    await see("and the rest is the server's price", "₹811");
    await saveAgain();
    await fill(page, { "PIN code": "581335" });
    mock.state.customers[0].session = "mock-session-elsewhere";
    const before = mock.state.bookings.length;
    await press(page, "Save booking");
    await see("a login that ended is explained", "nothing was saved");
    check("nothing is booked as a guest without asking", mock.state.bookings.length === before && !(await token(page)));
    await press(page, "Save booking");
    await see("the customer can then book as a guest", "It is not paid yet");
    check("without a login and with the same details", !sent(create).at(-1).token && sent(create).at(-1).body.pincode === "581335" && mock.state.bookings.length === before + 1);
    await finish();
  },
  async "booking reasons"() {
    const { page, mock, see, finish } = await visitor("booking reasons");
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    await next(page);
    await fill(page, guest);
    for (const [status, message] of [[400, "Please choose a valid visit date."], [400, "Please choose today or a later date."], [400, "The park is closed on the selected date. Please try a different date."], [400, "Please choose at least one ticket, in whole numbers."], [409, "This prepaid plan was just used for another booking. Please try again."]]) {
      mock.state.faults.push({ path: "/ticket-booking/create", status, message });
      await press(page, "Save booking");
      await see(`"${message}"`, message);
    }
    mock.state.faults.push({ path: "/ticket-booking/create", status: 403, message: "This customer has a prepaid plan, and your role may not book with it." });
    await press(page, "Save booking");
    await see("words for staff are not shown", "did not accept this");
    check("nothing was saved", mock.state.bookings.length === 1);
    await finish();
  },
  async "limits"() {
    const { page, context, mock, see, sent, text, finish } = await visitor("limits");
    const s = mock.state;
    const triesUsed = "Too many wrong tries. Please wait 15 minutes and try again.";
    s.unpaidLimit = 3;
    await page.goto(origin + "/book/");
    const fillBooking = async () => { await toDetails(page, ahead(false)); await next(page); await fill(page, guest); await press(page, "Save booking"); };
    for (let n = 1; n <= 3; n++) {
      await fillBooking();
      await see(`unpaid booking ${n}`, "Your booking is saved");
      await press(page, "Make another booking");
    }
    const before = s.bookings.length;
    await fillBooking();
    await see("the fourth unpaid booking gets the server's reason", "You already have 3 unpaid bookings. Please pay for one of them, or wait 30 minutes and try again.");
    check("limits: the fourth is not saved, and not called saved", s.bookings.length === before && !(await text()).includes("Your booking is saved"));
    check("limits: the details are kept", (await page.getByLabel("PIN code").inputValue()) === "581335");
    await screen(page, "limits booking");
    s.bookings.at(-1).payment_status = "success";
    await press(page, "Save booking");
    await see("after paying one, the same form is saved", "Your booking is saved");

    await page.goto(origin + "/login/");
    const attempt = async (who) => {
      const n = sent("/customer/login").length;
      await fill(page, who);
      await press(page, "Log in");
      for (let t = 0; t < 60 && sent("/customer/login").length === n; t++) await page.waitForTimeout(50);
    };
    for (let n = 1; n <= 5; n++) {
      await attempt({ ...asha, Password: `wrong-${n}` });
      await see(`wrong password ${n}`, "do not match an account");
    }
    await attempt({ ...asha, Password: "wrong-6" });
    await see("the sixth wrong password gets the server's reason", triesUsed);
    await screen(page, "limits login");
    await attempt(asha);
    await see("the right password has to wait as well", triesUsed);
    check("limits: nobody is logged in", !(await token(page)));
    s.wrongTries = {};
    await attempt(asha);
    await see("after the wait it works", "Hello, Asha Mock");
    await press(page, "Log out");

    // A code takes five tries, and then a new one is needed. The server stops after ten tries in all.
    await page.goto(origin + "/login/");
    const enter = async (code) => {
      const n = sent("/customer/verify-otp").length;
      await fill(page, { "6-digit code": code });
      await press(page, "Check code");
      for (let t = 0; t < 60 && sent("/customer/verify-otp").length === n; t++) await page.waitForTimeout(50);
    };
    for (let round = 1; round <= 2; round++) {
      await attempt(ravi);
      await see(`code step ${round}`, "Enter your code");
      for (let n = 1; n <= 5; n++) {
        await enter("111111");
        await see(`wrong code ${n} of round ${round}`, n < 5 ? "That code is not right" : "Too many wrong codes. Log in to get a new one.");
      }
    }
    await attempt(ravi);
    await see("the third code step", "Enter your code");
    await enter(CODE);
    await see("after ten wrong codes the server's reason is shown", triesUsed);
    check("limits: the visitor stays on the code step", (await text()).toUpperCase().includes("ENTER YOUR CODE") && !(await token(page)));
    s.wrongTries = {};
    await enter(CODE);
    await see("after the wait the code works", "Hello, Ravi Mock");
    await press(page, "Log out");

    // Words of a program are never shown, whichever step they come from.
    await page.goto(origin + "/login/");
    for (const [status, message] of [[429, "ThrottlerException: Too Many Requests"], [400, "Customer ID is Required"], [400, "E11000 duplicate key error collection: park.customers"], [500, "Payment provider unavailable"], [429, ""]]) {
      s.faults.push({ path: "/customer/login", status, message });
      await attempt(asha);
      await see(`login: "${message}" is replaced`, status < 500 ? "did not accept this" : "not available right now");
      check(`limits: "${message}" is not shown`, !message || !(await text()).includes(message));
    }
    await context.clearCookies();
    await finish();
  },
  async "refused items"() {
    const { page, mock, see, sent, text, finish } = await visitor("refused items");
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    const add = async (name) => page.getByRole("button", { name: `One more ${name}`, exact: true }).click();
    await page.getByText("Mock meals").click();
    await add("Mock veg meal");
    await add("Mock swim cap");
    await add("Mock T-shirt, size M");
    await fill(page, { "Coupon code": "MOCKTEN" });
    await press(page, "Use coupon");
    await see("a coupon", "MOCKTEN added");
    await next(page);
    await fill(page, guest);
    const refused = async (name, words, gone) => {
      const tries = sent("/ticket-booking/create").length;
      await press(page, "Save booking");
      await see(name, words);
      check(`refused items: ${name}: nothing is saved or sent again`, mock.state.bookings.length === 1 && sent("/ticket-booking/create").length === tries + 1);
      await page.getByText("Loading food and shop items").waitFor({ state: "hidden" });
      check(`refused items: ${name}: it is out of the booking`, !(await text()).includes(gone), await text());
      if (gone === "Mock veg meal") await screen(page, "refused item");
      await next(page);
      check(`refused items: ${name}: the details are kept`, (await page.getByLabel("PIN code").inputValue()) === "581335");
    };
    mock.state.foods[0].isEnabled = false;
    await refused("a food item that ended", "One of the food items is not available. Please remove it and try again. The list below is up to date", "Mock veg meal");
    mock.state.merchandise[0].isEnabled = false;
    await refused("a shop item that ended", "One of the merchandise items is not available. Please remove it and try again. The list below is up to date", "Mock swim cap");
    mock.state.coupons.shift();
    await refused("a coupon that was deleted", "This coupon code does not exist. It was removed from your booking.", "MOCKTEN added");
    await press(page, "Save booking");
    await see("the rest is saved", "Your booking is saved");
    const last = sent("/ticket-booking/create").at(-1).body;
    check("refused items: only what is still sold is booked", !last.food.length && last.merchandise.length === 1 && last.merchandise[0].size === "M" && last.couponCode === null, JSON.stringify(last));
    await finish();
  },
  async "unsafe text"() {
    const { page, context, mock, see, text, finish } = await visitor("unsafe text");
    // Every sample only sets a mark on the page. None of them may run, load anything or add an element.
    const ran = "(window.top.qaRan??=[]).push(1)";
    const samples = {
      "image error": `<img src="/none.png" onerror="${ran}">`,
      "image error without quotes": "<IMG SRC=/none.png OnError=(window.top.qaRan??=[]).push(1)>",
      script: `<script>${ran}</script>`,
      "script address": `<script src="https://outside.example.test/x.js"></script>`,
      "drawing load": `<svg onload="${ran}"><title>x</title></svg>`,
      "script in a drawing": `<svg><script>${ran}</script></svg>`,
      "frame document": `<iframe srcdoc="<script>${ran}</script>"></iframe>`,
      "frame address": `<iframe src="javascript:${ran}"></iframe>`,
      "link address": `<a href="javascript:${ran}">Link</a>`,
      "hidden link address": `<a href="java&#10;script:${ran}">Link</a>`,
      "open details": `<details open ontoggle="${ran}">x</details>`,
      "focused field": `<input autofocus onfocus="${ran}">`,
      "nested markup": `<noscript><p title="</noscript><img src=/none.png onerror=${ran}>"></noscript>`,
      "math and style": `<math><mtext><table><mglyph><style><img src=/none.png onerror=${ran}></style></mglyph></table></mtext></math>`,
      "outside picture": `<img src="https://outside.example.test/seen.png">`,
      "style sheet": `<style>@import "https://outside.example.test/x.css"; body{display:none}</style><link rel="stylesheet" href="https://outside.example.test/y.css">`,
      "other page": `<meta http-equiv="refresh" content="0;url=https://outside.example.test/"><base href="https://outside.example.test/">`,
      "sent form": `<form action="https://outside.example.test/"><button>Go</button></form>`,
      "broken tag": `<img src=/none.png onerror=${ran} //`,
      "escaped twice": `&lt;img src=/none.png onerror=${ran}&gt;`,
    };
    // First, that the samples do work where text is put on a page as HTML.
    const control = await context.newPage();
    await control.setContent("<div></div>");
    await control.evaluate((html) => { document.querySelector("div").innerHTML = html; }, samples["image error"] + samples["frame document"]);
    check("unsafe text: the samples work on an unsafe page", await control.waitForFunction(() => window.qaRan?.length === 2, null, { timeout: 4000 }).then(() => true, () => false));
    await control.close();

    const s = mock.state;
    const all = Object.entries(samples);
    const around = (html, n) => `<p>Before ${n}.</p>${html}<p>After ${n}.</p>`;
    s.groups = [{ _id: "1".repeat(24), name: `Mock group ${samples["image error"]}`, status: 1 }];
    s.foods = all.map(([, html], i) => ({ _id: (1000 + i).toString(16).padStart(24, "0"), name: `Food ${i} ${html}`, desc: around(html, `food ${i}`), type: html, price: 10, categoryId: "1".repeat(24), isEnabled: true, status: 1 }));
    s.merchandise = all.map(([, html], i) => ({ _id: (2000 + i).toString(16).padStart(24, "0"), name: `Shop ${i} ${html}`, desc: around(html, `shop ${i}`), type: html, size: i ? [] : [`S ${html}`], price: 20, isEnabled: true, status: 1 }));
    s.coupons = all.map(([, html], i) => ({ ...s.coupons[2], couponCode: `MOCK${i}`, minTickets: 1, offerName: `Offer ${i} ${html}`, subTitle: `Subtitle ${html}`, description: around(html, `offer ${i}`), subDescription: around(html, `rules ${i}`) }));
    const clean = async (name) => {
      const found = await page.evaluate(() => ({
        ran: window.qaRan ?? null,
        added: [...document.querySelectorAll("main *")].filter((e) => !e.matches("script[type='application/ld+json'], img[data-nimg]")).filter((e) => /^(script|style|iframe|img|link|meta|base|math|object|embed)$/.test(e.localName) || [...e.attributes].some((a) => /^on/i.test(a.name) || /^\s*j\s*a\s*v\s*a\s*script:/i.test(a.value))).map((e) => e.outerHTML.slice(0, 80)),
        base: document.baseURI,
        shown: getComputedStyle(document.body).display,
      }));
      check(`unsafe text: ${name} is only text`, !found.ran && !found.added.length && found.base.startsWith(origin) && found.shown !== "none" && page.url().startsWith(origin + "/"), JSON.stringify(found));
    };
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    await page.getByText("Mock group").click();
    await page.waitForTimeout(400);
    await clean("food and shop");
    const words = await text();
    all.forEach(([name, html], i) => {
      // An unfinished tag swallows what follows it in a browser too.
      const cut = name === "broken tag";
      check(`unsafe text: ${name}: the words stay`, ["food", "shop"].every((k) => words.includes(`Before ${k} ${i}.`) && (cut || words.includes(`After ${k} ${i}.`))));
      check(`unsafe text: ${name}: a name is shown as it was typed`, words.replace(/\s+/g, " ").includes(`Food ${i} ${html.replace(/\s+/g, " ")}`));
    });
    await screen(page, "unsafe text");
    await page.getByRole("button", { name: "One more Food 0" }).click();
    await page.getByRole("button", { name: "One more Shop 0" }).click();
    for (const [i, [name]] of all.entries()) {
      await fill(page, { "Coupon code": `MOCK${i}` });
      await press(page, "Use coupon");
      await see(`coupon with ${name}`, `Before rules ${i}.`);
      await clean(`coupon with ${name}`);
    }
    await fill(page, { "Coupon code": samples["image error"] });
    await press(page, "Use coupon");
    await see("a code that is not a code", "This coupon does not exist, or it has ended.");
    await next(page);
    await fill(page, { ...guest, "Name for the booking": `Dev ${samples["image error"]}` });
    s.faults.push({ path: "/ticket-booking/create", status: 400, message: samples["image error"] });
    await press(page, "Save booking");
    await see("a reason that is not known is not shown", "did not accept this");
    await clean("a refusal");
    s.settings.priceMeta.weekdaysPrice.adult = { $numberDecimal: samples["image error"] };
    await page.goto(origin + "/tickets/");
    await see("a price that is not a number", "Ticket prices are unavailable right now");
    await clean("a price");
    // Characters that nobody sees can turn words around. Kannada and emoji need the joiners.
    s.settings = freshState().settings;
    const family = "\u{1F468}\u200d\u{1F469}\u200d\u{1F467}", kannada = "\u0c95\u0ccd\u200d\u0cb7";
    s.foods = [{ ...s.foods[0], name: `Mock \u202eevil\u202c \u200bmeal\u0007 ${family} ${kannada}`, desc: `<p>Plain \u2066turned\u2069 words</p>` }];
    await page.goto(origin + "/book/");
    await toDetails(page, ahead(false));
    await page.getByText("Mock group").click();
    await see("hidden characters are gone, joiners stay", `Mock evil meal ${family} ${kannada}`);
    check("unsafe text: no hidden character is on the page", !/[\u202a-\u202e\u2066-\u2069\u200b\u0007]/.test(await page.evaluate(() => document.querySelector("main").textContent)));
    await finish();
  },
  async "return from payment"() {
    const { page, mock, see, sent, arrived, text, finish } = await visitor("return from payment");
    const booking = mock.state.bookings[0];
    const asked = () => sent("/payments/status/").length;
    const open = async (way, id = booking._id) => { mock.state.requests.length = 0; await page.goto(`${origin}/${way}/${id}`); };
    for (const [way, status, words] of [["paymentsuccess", "success", "This booking is paid"], ["paymentfailed", "success", "This booking is paid"], ["paymentsuccess", "failure", "This booking is not paid"], ["paymentfailed", "refund-initiated", "A refund was started"]]) {
      booking.payment_status = status;
      await open(way);
      await see(`/${way}/ with the stored result "${status}"`, words);
      check(`${way} ${status}: the booking number is shown, not its ID`, (await text()).includes("JOYNMOCK") && !(await text()).includes(booking._id));
      check(`${way} ${status}: asked once and without a login`, asked() === 1 && !sent("/payments/status/")[0].token && !sent("/payments/status/")[0].referer);
      if (way === "paymentsuccess") await screen(page, `payment result ${status}`);
    }
    for (const [name, status] of [["pending", "pending"], ["a status this site does not know", "a-later-status"]]) {
      booking.payment_status = status;
      await open("paymentsuccess");
      await arrived("/payments/status/", 1);
      await page.waitForTimeout(600);
      await see(`${name}: claims nothing`, "Your payment is being checked");
      check(`${name}: no result in words`, !/is paid|is not paid|refund was/i.test(await text()));
    }
    booking.payment_status = "pending";
    await open("paymentfailed");
    await see("still being checked", "Your payment is being checked");
    booking.payment_status = "success";
    await see("a result that comes later appears by itself", "This booking is paid");
    for (const [name, id, times] of [["an unknown booking", "f".repeat(24), 1], ["not an ID", "abc", 0], ["an ID with more behind it", booking._id + "0", 0], ["no ID", "", 0]]) {
      await open("paymentsuccess", id);
      await arrived("/payments/status/", times);
      await page.waitForTimeout(600);
      await see(`${name}: claims nothing`, "Your payment is being checked");
      check(`${name}: asked ${times} times`, asked() === times, asked());
    }
    mock.state.faults.push({ path: "/payments/status/", status: 500 });
    await open("paymentsuccess");
    await see("a server fault: asks again", "This booking is paid");
    check("a server fault: asked twice", asked() === 2, asked());
    booking.payment_status = "pending";
    await page.clock.install();
    await open("paymentsuccess");
    for (let i = 0; i < 120; i++) { await page.clock.runFor(1000); await page.waitForTimeout(8); }
    check("it stops asking after five times", asked() === 5, asked());
    await finish();
  },
  async "booking screens"() {
    const { page, see, finish } = await visitor("booking screens");
    const day = ahead(false);
    await page.goto(origin + "/book/");
    await page.getByRole("button", { name: "Continue", exact: true }).first().waitFor({ state: "attached" });
    await page.getByLabel("Visit date", { exact: true }).fill(day);
    await screen(page, "booking 1 date");
    await next(page);
    await see("tickets", "How many are coming?");
    await screen(page, "booking 2 tickets");
    await next(page);
    await page.getByText("Mock meals").click();
    await page.getByRole("button", { name: "One more Mock veg meal" }).click();
    await page.getByRole("button", { name: "One more Mock T-shirt, size M" }).click();
    await fill(page, { "Coupon code": "MOCKTEN" });
    await press(page, "Use coupon");
    await see("coupon", "MOCKTEN added");
    await screen(page, "booking 3 extras");
    await next(page);
    await fill(page, guest);
    await screen(page, "booking 4 details");
    await press(page, "Save booking");
    await see("saved", "Your booking is saved");
    await screen(page, paying ? "payment 1 ready to pay" : "booking 5 saved not paid");
    await finish();
  },
  async "booking notices"() {
    const { page, mock, see, finish } = await visitor("booking notices");
    const day = ahead(false);
    mock.state.fullDays.add(asServer(day));
    await page.goto(origin + "/book/");
    await toDetails(page, day);
    await next(page);
    await fill(page, guest);
    await press(page, "Save booking");
    await see("full day", "This day is full");
    await screen(page, "booking full day");
    await toDetails(page, ahead(true));
    await next(page);
    mock.state.faults.push({ path: "/ticket-booking/create", status: 500 });
    await press(page, "Save booking");
    await see("unclear answer", "may already be saved");
    await screen(page, "booking please check");
    await press(page, "Not saved, start again");
    // Two: the new form can still be asking when this is set.
    mock.state.faults.push({ path: "/settings", status: 503 }, { path: "/settings", status: 503 });
    await page.reload();
    await see("closed", "Online booking is closed right now");
    await screen(page, "booking closed");
    await finish();
  },
});

/** Saves a booking and returns its total, as the Pay button shows it. */
async function bookOne(page, see, coupon) {
  await toDetails(page, ahead(false));
  if (coupon) {
    await fill(page, { "Coupon code": coupon });
    await press(page, "Use coupon");
    await see(`coupon ${coupon}`, `${coupon} added`);
  }
  await next(page);
  await fill(page, guest);
  await press(page, "Save booking");
  await see("the booking is saved", "Your booking is saved");
}
const payButton = (page) => page.locator("main button", { hasText: /^Pay/ });

if (paying) Object.assign(parts, {
  async "payment"() {
    const { page, mock, see, sent, text, finish, paid } = await visitor("payment");
    await page.goto(origin + "/book/");
    await bookOne(page, see);
    const booking = mock.state.bookings.at(-1);
    check("the Pay button shows the server's total", (await payButton(page).innerText()).trim() === "Pay ₹1,622", await payButton(page).innerText());
    check("the Pay button is as high as the others", await page.locator("main").getByRole("link", { name: "Call the park" }).evaluate((a) => Math.abs(a.offsetHeight - a.previousElementSibling.offsetHeight) <= 1));
    check("the booking's ID is not shown", !(await text()).includes(booking._id) && !page.url().includes(booking._id));
    mock.state.faults.push({ path: "/payments/create-link", delay: 500 });
    await payButton(page).evaluate((b) => { for (let i = 0; i < 6; i++) b.click(); });
    await page.keyboard.press("Enter");
    await page.waitForURL(`https://${PAY_HOST}/**`);
    const asked = sent("/payments/create-link");
    check("six clicks and Enter ask for one payment page", asked.length === 1 && mock.state.linksMade === 1, asked.length);
    check("the request uses the agreed fields", JSON.stringify(asked[0]?.body) === JSON.stringify({ orderId: booking._id, channel: "web" }), JSON.stringify(asked[0]?.body));
    check("the payment page opens once", paid.length === 1 && paid[0].url === mock.state.payments[0].payment_link, JSON.stringify(paid));
    check("the payment page learns only the website's name", paid.every((p) => ["", origin + "/"].includes(p.referer)), JSON.stringify(paid));
    await page.goBack();
    await see("coming back warns against paying twice", "If you have paid, do not pay again.");
    check("there is no Pay button any more", !(await payButton(page).count()));
    await page.reload();
    await see("the warning stays after a reload", "If you have paid, do not pay again.");
    await seen(page, "Not paid, open it again").first().dblclick();
    await page.waitForURL(`https://${PAY_HOST}/**`);
    check("opening it again uses the same payment page", paid.length >= 2 && new Set(paid.map((p) => p.url)).size === 1, JSON.stringify(paid));
    check("and asks the server for nothing", sent("/payments/create-link").length === 1);
    for (const way of ["paymentsuccess", "paymentfailed"]) {
      await page.goto(`${origin}/${way}/${booking._id}`);
      await see(`${way} says it is being checked`, "Your payment is being checked");
      check(`${way} claims no result`, !/successful|succeeded|confirmed!|payment failed/i.test(await text()));
    }
    await page.goto(origin + "/book/");
    await see("booking page after returning", "If you have paid, do not pay again.");
    check("still one payment page was made", mock.state.linksMade === 1);
    for (const [status, words] of [["success", "This booking is paid"], ["failure", "This booking is not paid"]]) {
      mock.state.bookings.at(-1).payment_status = status;
      await page.reload();
      await see(`the stored result "${status}" is shown`, words);
      check(`${status}: the payment page is not offered again`, !(await payButton(page).count()) && !(await seen(page, "Not paid, open it again").count()));
    }
    await finish({ payments: 1 });
  },
  async "payment links"() {
    const { page, mock, see, sent, finish, paid } = await visitor("payment links");
    await page.goto(origin + "/book/");
    let asked = 0;
    // The first two are the server's two ways to give the same good link.
    for (const [name, link, opens] of [
      ["a new link", undefined, true], ["a link the server made before", "cached", true],
      ["another host", "https://pay.other.test/v3/x"], ["a host inside the approved one", `https://a.${PAY_HOST}/v3/x`], ["the approved name inside another", `https://${PAY_HOST}.other.test/x`],
      ["no https", `http://${PAY_HOST}/v3/x`], ["a port", `https://${PAY_HOST}:8443/v3/x`], ["a user name", `https://x@${PAY_HOST}/v3/x`], ["a script", "javascript:alert(1)"], ["no link", ""],
    ]) {
      await bookOne(page, see);
      const booking = mock.state.bookings.at(-1), before = paid.length;
      mock.state.nextLink = link === "cached" ? undefined : link;
      if (link === "cached") mock.state.payments.push({ _id: booking._id, bookingId: booking._id, amount: booking.amount, payment_status: "pending", payment_link: `https://${PAY_HOST}/v3/cached`, paymentLinkUpdatedAt: Date.now() });
      await payButton(page).click();
      asked++;
      if (opens) {
        await page.waitForURL(`https://${PAY_HOST}/**`);
        await page.goto(origin + "/book/");
        await see(`${name}: opened`, "If you have paid, do not pay again.");
      } else {
        await see(`${name}: not opened`, "We could not open the payment page.");
        check(`${name}: the visitor stays on the website`, page.url().startsWith(origin + "/book/") && paid.length === before, page.url());
        check(`${name}: it cannot be asked for again`, !(await payButton(page).count()) && !(await seen(page, "Not paid, open it again").count()));
      }
      check(`${name}: asked once`, sent("/payments/create-link").length === asked);
      await press(page, "Make another booking");
    }
    await finish({ payments: asked });
  },
  async "payment faults"() {
    const { page, context, mock, see, sent, arrived, finish, paid } = await visitor("payment faults");
    await page.goto(origin + "/book/");
    let asked = 0;
    for (const [name, fault] of [["503", { status: 503 }], ["409", { status: 409 }], ["400", { status: 400 }], ["429", { status: 429 }], ["a made link, then an error", { status: 503, afterSaving: true }], ["no answer in time", { delay: 5000 }], ["a page that is not the backend", { html: true }]]) {
      await bookOne(page, see);
      mock.state.faults.push({ path: "/payments/create-link", ...fault });
      await payButton(page).dblclick();
      asked++;
      await see(`${name}: explained`, "We could not open the payment page.");
      await page.reload();
      await see(`${name}: stays after a reload`, "We could not open the payment page.");
      check(`${name}: asked once, and no Pay button`, sent("/payments/create-link").length === asked && !(await payButton(page).count()), sent("/payments/create-link").length);
      await press(page, "Make another booking");
    }
    await bookOne(page, see);
    mock.state.faults.push({ path: "/payments/create-link", delay: 2000 });
    await payButton(page).click();
    asked++;
    await arrived("/payments/create-link", asked);
    await page.reload();
    await see("leaving while it is asked", "We could not open the payment page.");
    check("leaving while it is asked: no Pay button", !(await payButton(page).count()));
    await press(page, "Make another booking");
    await bookOne(page, see);
    await context.setOffline(true);
    await payButton(page).click();
    await see("offline is explained", "You are offline");
    check("offline sends nothing", sent("/payments/create-link").length === asked);
    await context.setOffline(false);
    await payButton(page).click();
    asked++;
    await page.waitForURL(`https://${PAY_HOST}/**`);
    check("after going online it opens one payment page", paid.length === 1);
    await page.goto(origin + "/book/");
    await press(page, "Make another booking");
    mock.state.coupons.push({ ...mock.state.coupons[0], couponCode: "MOCKFREE", percentage: 100 });
    await bookOne(page, see, "MOCKFREE");
    await see("nothing to pay", "There is nothing to pay for this booking.");
    check("nothing to pay: no Pay button", !(await payButton(page).count()));
    await finish({ payments: asked });
  },
  async "payment reasons"() {
    const { page, context, mock, see, sent, text, finish, paid } = await visitor("payment reasons");
    const s = mock.state;
    const requested = "A payment link was already requested for this booking. Please check the email and SMS for it, or try again in a minute.";
    const expired = "The payment link for this booking has expired and cannot be renewed. If nothing was paid, please make a new booking.";
    const tooMany = "Too many requests for this payment link. Please wait 15 minutes.";
    const again = () => seen(page, "Try again");
    let asked = 0;
    const press_ = async (button) => {
      await button.dblclick();
      asked++;
      for (let t = 0; t < 60 && sent("/payments/create-link").length < asked; t++) await page.waitForTimeout(50);
    };
    const back = async () => { await page.waitForURL(`https://${PAY_HOST}/**`); await page.goto(origin + "/book/"); await see("the page was opened", "If you have paid, do not pay again."); };
    const newBooking = async () => { await bookOne(page, see); return s.bookings.at(-1); };
    const markAsked = (booking, at) => { const row = { bookingId: booking._id, payment_status: "pending", payment_link: null, paymentLinkUpdatedAt: at }; s.payments.push(row); return row; };
    await page.goto(origin + "/book/");

    // Asked for before, and the answer was lost.
    let row = markAsked(await newBooking(), Date.now());
    await press_(payButton(page));
    await see("already requested", requested);
    check("payment reasons: it can be asked again, and there is no Pay button", (await again().count()) === 1 && !(await payButton(page).count()));
    check("payment reasons: it does not say what is not known", !/not paid yet|If a payment link reaches you/.test(await text()), await text());
    await screen(page, "payment 4 reason");
    await page.reload();
    await see("the reason stays after a reload", requested);
    await press_(again());
    await see("asked again too early", requested);
    row.payment_link = `https://${PAY_HOST}/v3/found`;
    await press_(again());
    await back();
    check("payment reasons: the server's one link is opened", paid.at(-1).url === row.payment_link && !(await again().count()), paid.at(-1)?.url);
    check("payment reasons: each press asked once, and no link was made", sent("/payments/create-link").length === asked && !s.linksMade, sent("/payments/create-link").length);
    await press(page, "Make another booking");

    // Paid with the link from the SMS.
    let booking = await newBooking();
    markAsked(booking, Date.now());
    await press_(payButton(page));
    await see("already requested, second booking", requested);
    booking.payment_status = "success";
    await page.reload();
    await see("a payment made with the SMS link is found", "This booking is paid");
    check("payment reasons: a paid booking cannot be asked for", !(await again().count()) && !(await payButton(page).count()));
    await press(page, "Make another booking");

    // Too many requests.
    booking = await newBooking();
    s.linkTries = { ...s.linkTries, [booking._id]: 10 };
    await press_(payButton(page));
    await see("too many requests", tooMany);
    await context.setOffline(true);
    await again().click();
    await see("trying again while offline", "You are offline");
    check("payment reasons: offline sends nothing and keeps the button", sent("/payments/create-link").length === asked && (await again().count()) === 1);
    await context.setOffline(false);
    s.linkTries = {};
    await press_(again());
    await back();
    check("payment reasons: one link was made after the wait", s.linksMade === 1);
    await press(page, "Make another booking");

    // Expired: final.
    markAsked(await newBooking(), Date.now() - 16 * 60_000);
    await press_(payButton(page));
    await see("expired", expired);
    check("payment reasons: an expired link cannot be asked for again", !(await again().count()) && !(await payButton(page).count()) && (await seen(page, "Make another booking").count()) === 1);
    await press(page, "Make another booking");

    // The page was left open until the visit day had passed: final too. The visit day itself can still be paid.
    const past = "The visit date of this booking has passed, so it can no longer be paid. Please make a new booking.", daysBack = (n) => new Date(Date.now() + 330 * 60_000 - n * 86_400_000).toISOString().slice(2, 10).split("-").reverse().join("/");
    booking = await newBooking();
    booking.bookingDate = daysBack(1);
    await press_(payButton(page));
    await see("the visit day has passed", past);
    check("payment reasons: a past visit cannot be asked for again", !(await again().count()) && !(await payButton(page).count()) && (await seen(page, "Make another booking").count()) === 1);
    check("payment reasons: no link was made for a past visit", s.linksMade === 1);
    await page.reload();
    await see("the reason for a past visit stays after a reload", past);
    await press(page, "Make another booking");
    booking = await newBooking();
    booking.bookingDate = daysBack(0);
    await press_(payButton(page));
    await back();
    check("payment reasons: a visit today can be paid", s.linksMade === 2);
    await press(page, "Make another booking");

    // Words of a program, first and after a reason.
    for (const [status, message] of [[409, "Payment requires reconciliation"], [400, "Invalid payment link request"], [503, "Payment verification unavailable"], [500, "Payment provider unavailable"]]) {
      booking = await newBooking();
      s.faults.push({ path: "/payments/create-link", status, message });
      await press_(payButton(page));
      await see(`"${message}" is replaced`, "We could not open the payment page.");
      check(`payment reasons: "${message}" is not shown and not asked again`, !(await text()).includes(message) && !(await again().count()) && !(await payButton(page).count()));
      await press(page, "Make another booking");
    }
    markAsked(await newBooking(), Date.now());
    await press_(payButton(page));
    await see("already requested, last booking", requested);
    s.faults.push({ path: "/payments/create-link", status: 503, message: "Payment verification unavailable" });
    await press_(again());
    await see("a lost answer after a reason", "If a payment link reaches you, ask them before you use it.");
    check("payment reasons: after a lost answer it is not asked again", !(await again().count()) && !(await payButton(page).count()));
    await finish({ payments: asked });
  },
  async "paying from My bookings"() {
    const { page, context, mock, see, sent, text, finish, paid } = await visitor("paying from My bookings");
    const s = mock.state, minutes = 60_000;
    const day = ahead(false).slice(2).split("-").reverse().join("/");
    let made = 0;
    /** An unpaid booking of Asha that was saved some minutes ago. */
    const add = (bookingId, age, more = {}) => {
      const booking = { _id: (0xa00 + made++).toString(16).padStart(24, "0"), bookingId, bookingDate: day, email: asha.Email, fullName: "Asha Mock", phoneNumber: "9000000001", status: 1, payment_status: "pending", amount: { $numberDecimal: "1622.50" }, totalAmount: "1622.50",
        ticketMeta: { totalTicketCount: 2 }, isLinkSharable: false, createdBy: null, createdAt: new Date(Date.now() - age * minutes).toISOString(), ...more };
      s.bookings.push(booking);
      return booking;
    };
    const card = (booking) => page.locator("main li", { hasText: booking.bookingId });
    const pay = (booking) => card(booking).locator("button", { hasText: /^Pay/ });
    const status = (booking) => card(booking).locator("span").first().innerText();
    const asked = () => sent("/payments/create-link").length;
    const back = async () => { await page.waitForURL(`https://${PAY_HOST}/**`); await page.goto(origin + "/account/"); await see("the list after a visit to the payment page", "JOYNFRSH"); };

    const fresh = add("JOYNFRSH", 5), second = add("JOYNSCND", 10);
    const staff = add("JOYNDESK", 3 * 24 * 60, { createdBy: "b".repeat(24), isLinkSharable: true });
    const never = [
      add("JOYNLATE", 31), add("JOYNNOTM", 5, { createdAt: undefined }), add("JOYNDIFF", 5, { totalAmount: "1700.00" }), add("JOYNNULL", 5, { amount: { $numberDecimal: "0.00" }, totalAmount: "0.00" }),
      add("JOYNGONE", 5, { bookingDate: "01/01/26" }), add("JOYNPAID", 5, { payment_status: "success" }), add("JOYNFAIL", 5, { payment_status: "failure" }), add("JOYNBACK", 5, { payment_status: "refund-initiated" }),
    ];
    await page.goto(origin + "/login/");
    await fill(page, asha);
    await press(page, "Log in");
    await see("the unpaid booking is listed", "JOYNFRSH");
    check("paying from My bookings: the button names the server's total", (await pay(fresh).innerText()).trim().startsWith("Pay ₹1,622.50"), await pay(fresh).innerText());
    check("paying from My bookings: offered while the place is kept, and for a booking by the park", (await pay(second).count()) === 1 && (await pay(staff).count()) === 1);
    const until = new Date(Date.parse(fresh.createdAt) + 30 * minutes).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
    check("paying from My bookings: it says until when the place is kept", (await card(fresh).innerText()).includes(`until ${until}`) && !(await card(staff).innerText()).includes("keep your place"), await card(fresh).innerText());
    for (const b of never) check(`paying from My bookings: ${b.bookingId} cannot be paid`, (await card(b).count()) === 1 && !(await pay(b).count()), await card(b).innerText());
    check("paying from My bookings: a booking that lost its place says what to do", /cannot be paid online now/.test(await card(never[0]).innerText()));
    check("paying from My bookings: a day that has passed gets no advice to book", !/paid online/.test(await card(never[4]).innerText()), await card(never[4]).innerText());
    check("paying from My bookings: the long ID is not shown", !(await page.locator("main").innerHTML()).includes(fresh._id) && !page.url().includes(fresh._id));
    await screen(page, "account 3 pay");

    // Clicked wildly, on two bookings at once: one question, one payment page.
    s.faults.push({ path: "/payments/status", delay: 400 }, { path: "/payments/create-link", delay: 400 });
    await page.evaluate(() => { const all = [...document.querySelectorAll("main li button")].filter((b) => /^Pay/.test(b.textContent) && /JOYNFRSH|JOYNSCND/.test(b.closest("li").textContent)); for (let i = 0; i < 5; i++) all.forEach((b) => b.click()); });
    await page.waitForURL(`https://${PAY_HOST}/**`);
    check("paying from My bookings: many clicks ask once", asked() === 1 && s.linksMade === 1 && sent("/payments/status/").length === 1, `${asked()} links, ${sent("/payments/status/").length} questions`);
    const opened_ = s.bookings.find((b) => b._id === sent("/payments/create-link")[0].body.orderId);
    check("paying from My bookings: the request uses the agreed fields", JSON.stringify(sent("/payments/create-link")[0].body) === JSON.stringify({ orderId: opened_._id, channel: "web" }));
    await back();
    check("paying from My bookings: coming back warns against paying twice", /If you have paid, do not pay again/.test(await card(opened_).innerText()) && !(await pay(opened_).count()), await card(opened_).innerText());
    const other = opened_ === fresh ? second : fresh;
    check("paying from My bookings: the other booking can still be paid", (await pay(other).count()) === 1);
    await screen(page, "account 4 opened");
    await card(opened_).getByRole("button", { name: "Not paid, open it again" }).click();
    await back();
    check("paying from My bookings: opening it again uses the same page and asks for nothing", asked() === 1 && new Set(paid.map((p) => p.url)).size === 1);
    opened_.payment_status = "success";
    await page.reload();
    await see("a confirmed payment shows as confirmed", "JOYNFRSH");
    check("paying from My bookings: a paid booking has no button", (await status(opened_)) === "Confirmed" && !(await card(opened_).locator("button").count()), await card(opened_).innerText());

    // Paid somewhere else after this list was loaded.
    other.payment_status = "success";
    await pay(other).click();
    await see("a payment made elsewhere is found first", "We have received your payment.");
    check("paying from My bookings: nothing was asked for a paid booking", asked() === 1 && (await status(other)) === "Confirmed" && !(await card(other).locator("button").count()));

    // The check itself fails: nothing is asked for, and the button stays.
    s.faults.push({ path: "/payments/status", status: 503 });
    await pay(staff).click();
    await see("a check that fails is explained", "not available right now");
    await context.setOffline(true);
    await pay(staff).click();
    await see("offline is explained", "You are offline");
    await context.setOffline(false);
    check("paying from My bookings: then nothing was asked", asked() === 1 && (await pay(staff).count()) === 1);
    s.payments.push({ bookingId: staff._id, payment_status: "pending", payment_link: `https://${PAY_HOST}/v3/old`, paymentLinkUpdatedAt: Date.now() - 16 * minutes });
    await pay(staff).click();
    await see("the server's reason is shown", "has expired and cannot be renewed");
    check("paying from My bookings: an ended link cannot be asked for again", asked() === 2 && !(await card(staff).locator("button").count()));

    // The booking page and My bookings know the same.
    await page.goto(origin + "/book/");
    await bookOne(page, see);
    const last = s.bookings.at(-1);
    Object.assign(last, { email: asha.Email, phoneNumber: "9000000001" });
    await page.goto(origin + "/account/");
    await see("the new booking is listed", last.bookingId);
    await pay(last).click();
    await back();
    await page.goto(origin + "/book/");
    await see("the booking page knows that the page was opened", "If you have paid, do not pay again.");
    check("paying from My bookings: the booking page does not offer to pay again", !(await payButton(page).count()) && asked() === 3);
    await press(page, "Make another booking");
    await page.goto(origin + "/account/");
    await see("the list still knows it", "If you have paid, do not pay again.");

    // The 30 minutes end while the list is open.
    const ending = add("JOYNENDS", 30 - 0.15);
    await page.reload();
    await see("a booking near its end", "JOYNENDS");
    check("paying from My bookings: it can be paid until its time ends", (await pay(ending).count()) === 1);
    check("paying from My bookings: then the button goes away", await pay(ending).waitFor({ state: "detached", timeout: 40_000 }).then(() => true, () => false));
    check("paying from My bookings: no token or long ID in the page's text", !(await text()).includes(last._id));
    await finish({ payments: 3 });
  },
  async "payment screens"() {
    const { page, mock, see, finish } = await visitor("payment screens");
    await page.goto(origin + "/book/");
    await bookOne(page, see);
    await payButton(page).click();
    await page.waitForURL(`https://${PAY_HOST}/**`);
    await page.goto(origin + "/book/");
    await see("opened", "If you have paid, do not pay again.");
    await screen(page, "payment 2 opened");
    await press(page, "Make another booking");
    await bookOne(page, see);
    mock.state.faults.push({ path: "/payments/create-link", status: 503 });
    await payButton(page).click();
    await see("not opened", "We could not open the payment page.");
    await screen(page, "payment 3 not opened");
    await finish({ payments: 2 });
  },
});

const wanted = process.argv.slice(2);
try {
  // A few parts at a time. With all of them at once a busy computer answers too late for the short waiting limits.
  const waiting = Object.entries(parts).filter(([name]) => !wanted.length || wanted.some((w) => name.startsWith(w)));
  await Promise.all(Array.from({ length: Number(process.env.QA_TOGETHER) || 6 }, async () => {
    for (let next = waiting.shift(); next; next = waiting.shift()) {
      const [name, run] = next;
      try { await run(); } catch (e) {
        const shown = await opened.get(name)?.locator("main").innerText({ timeout: 2000 }).catch(() => "nothing");
        check(`${name}: finished`, false, `${e.message.slice(0, 200)} The page showed: ${shown?.replace(/\s+/g, " ")}`);
      }
    }
  }));
} finally {
  await browser.close();
  site.kill();
}
console.log(`${checks} checks, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0); // a part that stopped early leaves its mock server open
