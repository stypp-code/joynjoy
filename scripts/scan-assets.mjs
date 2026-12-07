// Scans public/assets for files named by slot ID, and lists every picture under public/images
// (the homepage photo pack), then writes content/asset-manifest.json.
// Runs before `dev` and `build`, so dropping a correctly named file in is all it takes.
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative, sep } from "node:path";

const root = process.cwd();
const assets = join(root, "public", "assets");
const imageExt = [".svg", ".webp", ".png", ".jpg", ".jpeg"];
const videoExt = [".mp4", ".webm"];

const images = {};
const videos = {};

for (const folder of ["icons", "art", "photos", "video"]) {
  const dir = join(assets, folder);
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir).sort()) {
    const ext = extname(file).toLowerCase();
    const id = basename(file, extname(file));
    const url = `/assets/${folder}/${encodeURIComponent(file)}`;
    if (imageExt.includes(ext)) {
      const current = images[id];
      const rank = (u) => imageExt.indexOf(extname(decodeURIComponent(u)).toLowerCase());
      if (!current || rank(url) < rank(current)) images[id] = url;
    } else if (videoExt.includes(ext)) {
      videos[id] = { ...(videos[id] ?? {}), [ext.slice(1)]: url };
    }
  }
}

// public/images/**: paths relative to public/images with forward slashes, e.g. "photos/14-wave-pool.jpg"
const photoPack = join(root, "public", "images");
const files = [];
function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (imageExt.includes(extname(name).toLowerCase())) files.push(relative(photoPack, p).split(sep).join("/"));
  }
}
if (existsSync(photoPack)) walk(photoPack);

writeFileSync(
  join(root, "content", "asset-manifest.json"),
  JSON.stringify({ images, videos, files }, null, 2) + "\n",
);

console.log(
  `assets: ${Object.keys(images).length} image slot(s) and ${Object.keys(videos).length} video slot(s) filled, ${files.length} file(s) in public/images`,
);
