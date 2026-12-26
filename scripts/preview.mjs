/**
 * Previews on this computer. Nothing here reaches the live website, the real database, WhatsApp or PayU.
 *
 *   npm run preview:start   the website with login and online booking, joined to the backend's local test server
 *   npm run preview:phone   the website with both switches off, for a phone on the same Wi-Fi
 *   npm run preview:stop    stops what these two started, and nothing else
 *
 * Each preview has its own build in .next-preview, so the normal build in .next stays as it is. Only the phone preview
 * can be opened by other devices. The test server and the website that uses it accept connections from this computer only.
 */
import { spawn, spawnSync } from "node:child_process";
import dgram from "node:dgram";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const backend = process.env.BACKEND_FOLDER || path.join(root, "../joynjoy-original/joynjoyy-be");
const testServer = path.join(backend, "test/local-server");
const folder = path.join(root, ".next-preview");
const notesFile = path.join(folder, "running.json");
const next = path.join(root, "node_modules/next/dist/bin/next");
const container = "joynjoy-local-server";
const ports = { online: 4300, phone: 4310 };
const [action, ...options] = process.argv.slice(2);

class Stop extends Error {}
const say = (...lines) => console.log(lines.join("\n"));
const readNotes = () => { try { return JSON.parse(fs.readFileSync(notesFile, "utf8")); } catch { return {}; } };
const note = (changes) => { fs.mkdirSync(folder, { recursive: true }); fs.writeFileSync(notesFile, JSON.stringify({ ...readNotes(), ...changes }, null, 2)); };
const ask = (program, ...args) => { const r = spawnSync(program, args, { encoding: "utf8", windowsHide: true }); return { ok: r.status === 0, text: (r.stdout ?? "").trim() }; };
const powershell = (script, ...args) => ["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", path.join(testServer, script), ...args];

/** Runs a program to its end. Its words are shown only when it fails. */
function run([program, ...args], env = process.env) {
  return new Promise((done, fail) => {
    let words = "";
    const child = spawn(program, args, { cwd: root, env, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    for (const stream of [child.stdout, child.stderr]) stream.on("data", (part) => { words += part; });
    child.on("error", fail);
    child.on("close", (code) => (code === 0 ? done(words) : fail(new Stop(words.trim().split("\n").slice(-25).join("\n")))));
  });
}

/** The ID of the running test server, or nothing. Another session can use the same name, so only the ID says whose it is. */
const runningServer = () => ask("docker", "ps", "--no-trunc", "-q", "--filter", `name=^/${container}$`).text;
/** Whether the noted website still runs. Windows gives old process numbers to new programs, so its command is read too. */
function websiteRuns(kind) {
  const pid = readNotes()[kind]?.pid;
  if (!Number.isInteger(pid)) return false;
  const { text } = ask("powershell.exe", "-NoProfile", "-Command", `(Get-CimInstance Win32_Process -Filter 'ProcessId=${pid}').CommandLine`);
  return text.includes("next") && text.includes(`-p ${ports[kind]}`);
}
function stopWebsite(kind) {
  if (websiteRuns(kind)) ask("taskkill", "/PID", String(readNotes()[kind].pid), "/T", "/F");
  note({ [kind]: undefined });
}
async function stopServer() {
  const mine = readNotes().server, now = runningServer();
  if (mine && mine === now) await run(powershell("stop.ps1"));
  note({ server: undefined });
  return now && mine !== now;
}
const portIsFree = (port, host) => new Promise((done) => {
  const probe = net.createServer().once("error", () => done(false)).once("listening", () => probe.close(() => done(true)));
  probe.listen(port, host);
});

/** Builds the website into its own folder. The settings are given here, so none can come from an earlier window or file. */
async function build(kind) {
  const target = `.next-preview/${kind}`, types = path.join(root, "next-env.d.ts");
  const before = fs.existsSync(types) ? fs.readFileSync(types) : null;
  fs.mkdirSync(folder, { recursive: true });
  // It extends the normal one, so the build leaves both files as they are.
  fs.writeFileSync(path.join(folder, "tsconfig.json"), JSON.stringify({ extends: "../tsconfig.json", include: ["../next-env.d.ts", "../**/*.ts", "../**/*.tsx"], exclude: ["../node_modules"] }));
  const env = {
    ...process.env, PREVIEW_FOLDER: target, NEXT_TELEMETRY_DISABLED: "1", SEARCH_ENGINES: "",
    NEXT_PUBLIC_ONLINE_BOOKING: kind === "online" ? "on" : "", NEXT_PUBLIC_BACKEND_URL: kind === "online" ? "http://127.0.0.1:4600" : "",
    NEXT_PUBLIC_ONLINE_PAYMENT: "", NEXT_PUBLIC_PAYMENT_HOSTS: "", NEXT_PUBLIC_PHOTO_ORIGIN: kind === "online" ? "http://127.0.0.1:4601" : "", NEXT_PUBLIC_GOOGLE_CLIENT_ID: "",
  };
  try {
    await run([process.execPath, "scripts/scan-assets.mjs"], env);
    await run([process.execPath, next, "build"], env);
  } finally {
    // The build points this file to its own folder. Put it back for the normal build and the type check.
    if (before) fs.writeFileSync(types, before); else fs.rmSync(types, { force: true });
  }
  const hasLogin = fs.existsSync(path.join(root, target, "server/app/login.html"));
  if (hasLogin !== (kind === "online")) throw new Stop("The build does not have the expected switches. Nothing was started.");
  return env;
}

async function needPort(kind, host) {
  if (!(await portIsFree(ports[kind], host))) throw new Stop(`Another program uses port ${ports[kind]}. Nothing was started. Close that program, or restart the computer, and try again.`);
}

async function serve(kind, host, env) {
  const log = fs.openSync(path.join(folder, `${kind}.log`), "w");
  const child = spawn(process.execPath, [next, "start", "-H", host, "-p", String(ports[kind])], { cwd: root, env, detached: true, windowsHide: true, stdio: ["ignore", log, log] });
  child.unref();
  note({ [kind]: { pid: child.pid, host } });
  for (let i = 0; i < 150; i++) {
    if (await fetch(`http://${host}:${ports[kind]}/robots.txt`, { signal: AbortSignal.timeout(2000) }).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Stop(`The website did not start. Its messages are in .next-preview/${kind}.log.`);
}

async function start() {
  if (!fs.existsSync(path.join(testServer, "start.ps1"))) throw new Stop(`The backend's local test server was not found in ${testServer}.`);
  if (!ask("docker", "version", "--format", "{{.Server.Version}}").ok) throw new Stop("Docker does not answer. Open Docker Desktop, wait until it says that it is running, and try again.");
  const now = runningServer(), mine = readNotes().server;
  // The start script of the test server stops one that is already running, so never call it then.
  if (now && now !== mine) throw new Stop("The test server is in use by another session or by the admin preview. Nothing was changed.\nTry again in a few minutes. If you started the admin preview yourself, stop it first.");
  if (now && websiteRuns("online")) say("The preview is already running.");
  else {
    stopWebsite("online");
    await needPort("online", "127.0.0.1");
    say("Starting. This takes about half a minute, the first time up to two minutes.");
    const server = now ? Promise.resolve() : run(powershell("start.ps1", "-Website", `http://localhost:${ports.online}`)).then(() => note({ server: runningServer() }));
    const [started, built] = await Promise.allSettled([server, build("online")]);
    const problem = [started, built].find((r) => r.status === "rejected")?.reason;
    try {
      if (problem) throw problem;
      await serve("online", "127.0.0.1", built.value);
    } catch (error) {
      stopWebsite("online");
      await stopServer();
      throw error;
    }
  }
  say("", "Ready. Everything is made up, and only this computer can open it.", "",
    `  Website       http://localhost:${ports.online}`,
    "  Helper page   http://127.0.0.1:4601   (logins, WhatsApp codes, messages)", "",
    "  Login         asha@example.invalid   password Local-Customer-Test-1",
    "  Stop          npm run preview:stop", "",
    "  What to try   C:\\workspace\\joynjoy-project-context\\MY-PREVIEW-GUIDE.md");
  if (!options.includes("--no-open")) spawnSync("cmd", ["/c", "start", "", `http://localhost:${ports.online}`], { windowsHide: true });
}

/** This computer's address on the Wi-Fi. Asking for a route sends nothing: the address is reserved for documents. */
const wifiAddress = () => new Promise((done) => {
  const socket = dgram.createSocket("udp4").once("error", () => done(""));
  socket.connect(9, "192.0.2.1", () => { const { address } = socket.address(); socket.close(); done(address); });
});

async function phone() {
  const host = await wifiAddress();
  if (!/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) throw new Stop("This computer is not on a home or office Wi-Fi. Connect it to the same Wi-Fi as the phone and try again.");
  if (websiteRuns("phone") && readNotes().phone.host === host) say("The phone preview is already running.");
  else {
    stopWebsite("phone");
    await needPort("phone", host);
    say("Starting. This takes about half a minute.");
    try { await serve("phone", host, await build("phone")); } catch (error) { stopWebsite("phone"); throw error; }
  }
  say("", "Ready. On your phone, use the same Wi-Fi as this computer and type this address:", "",
    `  http://${host}:${ports.phone}`, "",
    "It has no login and no online booking. Bookings go through WhatsApp: do not send the message at the end.",
    "Everyone on this Wi-Fi can open it. Stop it when you are done:  npm run preview:stop");
}

async function stop() {
  const { server, online, phone: mobile } = readNotes();
  if (!server && !online && !mobile) say("No preview was started from here.");
  stopWebsite("online");
  stopWebsite("phone");
  const others = await stopServer();
  if (server || online || mobile) say(server ? "Stopped. The made-up bookings of the preview are forgotten." : "Stopped.");
  if (others) say("The test server that is running now belongs to another session, so it was left alone.");
}

const actions = { start, phone, stop };
try {
  if (process.platform !== "win32") throw new Stop("These previews are written for Windows.");
  if (!actions[action]) throw new Stop("Use npm run preview:start, preview:phone or preview:stop.");
  await actions[action]();
} catch (error) {
  console.error(error instanceof Stop ? error.message : error);
  process.exitCode = 1;
}
