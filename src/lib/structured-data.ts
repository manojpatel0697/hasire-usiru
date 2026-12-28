import { site } from "@/config/site";

export function organisation(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: [site.kannada, "The Green Gang"],
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    email: site.email,
    description: site.description,
    areaServed: { "@type": "City", name: "Bengaluru" },
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
