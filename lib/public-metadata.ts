import type { Metadata } from "next";

/** Account and booking-status pages stay out of search, also after the site-wide staging noindex is lifted. */
export const privateRobots: Metadata["robots"] = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };

export const publicOrigin = "https://joynjoyy.com";

/** The picture that chat apps and social sites show for a link. They want a wide one, and small ones are not shown. */
type ShareImage = { src: string; width: number; height: number; alt: string };
const castleGate: ShareImage = { src: "/images/share/castle-gate-wide.jpg", width: 758, height: 398, alt: "The castle entrance gate of Joy n Joyy Water Park" };

export function publicMetadata(path: string, page: { title: string | { absolute: string }; description: string }, { src, ...image } = castleGate): Metadata {
  const url = new URL(path, publicOrigin).href;
  // A shared link shows this title without the rest of the site around it, so it names the park.
  const title = typeof page.title === "string" ? `${page.title} | Joy n Joyy Water Park` : page.title.absolute;
  return {
    ...page,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_IN", siteName: "Joy n Joyy Water Park",
      url, title, description: page.description, images: [{ url: new URL(src, publicOrigin).href, ...image }],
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
