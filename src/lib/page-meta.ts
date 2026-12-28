import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta(path: string, title: string, description: string): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [
        { url: "/og.jpg", width: 1200, height: 630, alt: "Hasire Usiru. Green is our breath. Green is our life." },
      ],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
