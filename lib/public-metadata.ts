import type { Metadata } from "next";

export const publicOrigin = "https://joynjoyy.com";

export function publicMetadata(path: string, page: { title: string | { absolute: string }; description: string }, image = "/images/photos/01-castle-entrance-gate.jpg"): Metadata {
  const url = new URL(path, publicOrigin).href;
  const title = typeof page.title === "string" ? page.title : page.title.absolute;
  return {
    ...page,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_IN", siteName: "Joy n Joyy Water Park",
      url, title, description: page.description, images: [new URL(image, publicOrigin).href],
    },
  };
}
