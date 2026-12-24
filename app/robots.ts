import type { MetadataRoute } from "next";
import { publicOrigin } from "@/lib/public-metadata";
import { openToSearch } from "@/lib/search";

/** Served at /robots.txt. The staff panel mock-up is never public, so /admin/ stays closed after launch too. */
export default function robots(): MetadataRoute.Robots {
  return openToSearch
    ? { rules: { userAgent: "*", allow: "/", disallow: "/admin/" }, sitemap: new URL("/sitemap.xml", publicOrigin).href }
    : { rules: { userAgent: "*", disallow: ["/", "/admin/"] } };
}
