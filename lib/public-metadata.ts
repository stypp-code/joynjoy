import type { Metadata } from "next";

/** Account and booking-status pages stay out of search, also after the site-wide staging noindex is lifted. */
export const privateRobots: Metadata["robots"] = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };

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

/** Structured data for the breadcrumb trail that the page shows. */
export function breadcrumbData(items: { label: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href && i < items.length - 1 ? { item: new URL(c.href, publicOrigin).href } : {}),
    })),
  };
}
