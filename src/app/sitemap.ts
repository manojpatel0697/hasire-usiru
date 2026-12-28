import type { MetadataRoute } from "next";
import { allPages } from "@/config/navigation";
import { readEnv } from "@/server/env";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = readEnv();
  return allPages.map(({ href }) => ({ url: siteUrl + (href === "/" ? "" : href) }));
}
