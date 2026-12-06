// Works around a Windows-only quirk in `next build` with output: "export".
// Next names prefetch files like `__next.(group).page.__PAGE__.txt`, but on Windows the
// export step writes them into nested folders (`__next.(group)/page/__PAGE__.txt`), so the
// router's prefetch requests 404. This moves them to the flat names the router asks for.
// On Linux and macOS (including Vercel) nothing is nested and this script does nothing.
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(process.cwd(), "out");
let moved = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = `${name}.${relative(p, file).split(sep).join(".")}`;
        renameSync(file, join(dir, flat));
        moved++;
      }
      rmSync(p, { recursive: true, force: true });
    } else {
      walk(p);
    }
  }
}

if (existsSync(out)) walk(out);
console.log(`segments: ${moved} prefetch file(s) flattened`);
