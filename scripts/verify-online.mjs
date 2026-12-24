/**
 * Browser checks of login and online booking, with the switch on, against scripts/online-mock.mjs only.
 * Build first: NEXT_PUBLIC_ONLINE_BOOKING=on NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:4010 npm run build
 * Then: node scripts/verify-online.mjs [part ...]   Every other host is blocked. No real server is ever called.
 */
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { CODE, RESET_CODE, startMock } from "./online-mock.mjs";

const load = createRequire(import.meta.url);
const npx = path.join(process.env.USERPROFILE || "", "AppData/Local/npm-cache/_npx");
const installed = (name) => {
  for (const c of [name, ...(fs.existsSync(npx) ? fs.readdirSync(npx).map((d) => path.join(npx, d, "node_modules", name)) : [])]) {
    try { return load.resolve(c); } catch {}
  }
  throw Error(`Install ${name} first.`);
};
const { chromium } = load(process.env.PLAYWRIGHT_MODULE || installed("playwright-core"));
const axePath = installed("axe-core/axe.min.js");
const backend = "http://127.0.0.1:4010";
const shots = process.env.QA_OUTPUT;
if (shots) fs.mkdirSync(shots, { recursive: true });
const widths = [320, 360, 375, 390, 414, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560];

let checks = 0;
const failures = [];
const check = (name, good, detail = "") => { checks++; if (!good) { failures.push(name); console.log("FAIL", name, String(detail).slice(0, 400)); } };

const port = await new Promise((r) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => r(p)); }); });
const origin = `http://127.0.0.1:${port}`;
const site = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "ignore", windowsHide: true });
for (let i = 0; i < 100; i++) { try { if ((await fetch(origin + "/robots.txt")).ok) break; } catch {} await new Promise((r) => setTimeout(r, 100)); }
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });

/** A visitor with a browser and a backend of their own. */
async function visitor(part, { width = 390, direct = false } = {}) {
  const mock = await startMock(direct ? 4010 : 0);
  const context = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: "reduce", locale: "en-IN", timezoneId: "Asia/Kolkata" });
  const outside = [], console_ = [];
  await context.route("**/*", (r) => {
    const url = r.request().url();
    if (url.startsWith(origin + "/")) return r.continue();
    if (url.startsWith(backend + "/")) return direct ? r.continue() : r.continue({ url: mock.url + url.slice(backend.length) });
    outside.push(url);
    return r.abort();
  });
  // Waiting limits run 20 times faster, so that a slow reply can be tested.
  await context.addInitScript(() => { const real = AbortSignal.timeout.bind(AbortSignal); AbortSignal.timeout = (ms) => real(window.qaPatient ? ms : ms / 20); });
  const page = await context.newPage();
  page.on("console", (m) => console_.push(m.text()));
  page.on("pageerror", (e) => check(`${part}: no page error`, false, e.message));
  const sent = (path_) => mock.state.requests.filter((q) => q.url.startsWith(path_));
  const text = () => page.locator("main").innerText();
  const see = async (name, words) => check(`${part}: ${name}`, await page.getByText(words).filter({ visible: true }).first().waitFor({ timeout: 6000 }).then(() => true, () => false), await text());
  const finish = async () => {
    check(`${part}: no other host is contacted`, !outside.length, outside.join());
    check(`${part}: no payment route is called`, !mock.state.requests.some((q) => /payment/.test(q.url)));
    const tokens = [...new Set(mock.state.requests.map((q) => q.token).filter(Boolean))];
    const leaks = [page.url(), ...console_, ...mock.state.requests.flatMap((q) => [q.url, JSON.stringify(q.body), q.referer ?? ""])].filter((x) => tokens.some((t) => x.includes(t)));
    check(`${part}: the token is never in an address, a body or a log`, !leaks.length, leaks.join());
    check(`${part}: nothing is kept in long-term storage`, await page.evaluate(() => !JSON.stringify(localStorage).includes("mock-session")).catch(() => true));
    await context.close();
    await mock.close();
  };
  return { page, context, mock, sent, see, text, finish };
}

/** Every width, plus accessibility and pictures at phone and desktop size. */
async function screen(page, name) {
  const size = page.viewportSize();
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: w < 700 ? 844 : 900 });
    await page.waitForTimeout(90);
    const issues = await page.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push("page wider than the screen");
      for (const e of document.querySelectorAll("main :is(h1,h2,h3,p,dd,dt,button,a,input,select,summary)")) {
        const r = e.getBoundingClientRect(), css = getComputedStyle(e);
        if (r.width < 3 || !r.height || css.visibility === "hidden" || e.closest(".sr-only")) continue;
        if (r.left < -1 || r.right > innerWidth + 1) out.push("outside: " + e.textContent.trim().slice(0, 40));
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
    const found = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] })).violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 120)}`));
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
const press = (page, name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first().click();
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
    for (let i = 0; i < 61; i++) await page.clock.runFor(1000);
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

    await page.goto(origin + "/forgot-password/");
    await fill(page, { Email: "nobody@example.test" });
    await press(page, "Send code");
    await see("an unknown email gets the same answer", "If this email has an account");
    await press(page, "Ask for a new code");
    await fill(page, { Email: asha.Email });
    await press(page, "Send code");
    await see("a known email gets the same answer", "If this email has an account");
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
    for (const [fault, words] of [[{ status: 500 }, "not available right now"], [{ html: true }, "not available right now"], [{ drop: true }, "could not reach"], [{ delay: 1500 }, "taking too long"], [{ status: 429 }, "did not accept"]]) {
      // Chrome repeats a request by itself when a kept-open connection is cut, so cut the repeat as well.
      for (let n = fault.drop ? 2 : 1; n > 0; n--) mock.state.faults.push({ path: "/customer/login", ...fault });
      await attempt();
      await see(`login with ${JSON.stringify(fault)}`, words);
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

const wanted = process.argv.slice(2);
try {
  await Promise.all(Object.entries(parts).filter(([name]) => !wanted.length || wanted.some((w) => name.startsWith(w))).map(async ([name, run]) => {
    try { await run(); } catch (e) { check(`${name}: finished`, false, e.message); }
  }));
} finally {
  await browser.close();
  site.kill();
}
console.log(`${checks} checks, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0); // a part that stopped early leaves its mock server open
