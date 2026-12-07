import manifest from "@/content/asset-manifest.json";

const images = manifest.images as Record<string, string>;
const videos = manifest.videos as Record<string, { mp4?: string; webm?: string }>;

/** URL of the file that fills an image slot, or undefined while the slot is empty. */
export function imageFor(id: string): string | undefined {
  return images[id];
}

export function videoFor(id: string): { mp4?: string; webm?: string } | undefined {
  return videos[id];
}

const packFiles = ((manifest as { files?: string[] }).files ?? []) as string[];

/**
 * Homepage photo pack (public/images). Returns "/images/<path>" when that exact file is there,
 * otherwise undefined so the caller can show a labelled placeholder.
 */
export function packImage(path: string): string | undefined {
  return packFiles.includes(path) ? `/images/${path}` : undefined;
}

/**
 * First file in the photo pack whose path matches one of the patterns, in pattern order.
 * Used where the brief names a folder but not the exact file name.
 */
export function packFind(...patterns: RegExp[]): string | undefined {
  for (const re of patterns) {
    const hit = packFiles.find((f) => re.test(f));
    if (hit) return `/images/${hit}`;
  }
  return undefined;
}

/** Every file in the photo pack whose path matches the pattern, sorted by name. */
export function packAll(pattern: RegExp): string[] {
  return packFiles.filter((f) => pattern.test(f)).map((f) => `/images/${f}`);
}
