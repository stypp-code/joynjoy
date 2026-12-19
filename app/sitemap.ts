import type { MetadataRoute } from "next";
import { destinations } from "@/content/destinations";
import { policies } from "@/content/policies";
import { rides } from "@/content/rides";
import { publicOrigin } from "@/lib/public-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/about/", "/book/", "/contact/", "/dry-games/", "/faq/", "/food-and-shop/",
    "/guest-services/", "/nearby/", "/offers/", "/packages/", "/park-map/",
    "/plan-your-visit/", "/policies/", "/resort/", "/rides/", "/stories/", "/tickets/",
    ...destinations.map(({ id }) => `/nearby/${id}/`),
    ...policies.map(({ slug }) => `/policies/${slug}/`),
    ...rides.map(({ slug }) => `/rides/${slug}/`),
  ].map(path => ({ url: new URL(path, publicOrigin).href }));
}
