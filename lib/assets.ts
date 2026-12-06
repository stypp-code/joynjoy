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
