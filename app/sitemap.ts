import type { MetadataRoute } from "next";
import { legalNav, moreNav, primaryNav, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...primaryNav, ...moreNav, { href: "/join" }, ...legalNav].map((l) => ({ url: site.url + (l.href === "/" ? "" : l.href) }));
}
