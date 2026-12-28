import type { Metadata, Viewport } from "next";
import { Noto_Sans_Kannada, Playfair_Display, Poppins } from "next/font/google";
import { headers } from "next/headers";
import { Consent } from "@/components/consent";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-poppins" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], weight: "600", variable: "--font-kn", preload: false });

export const metadata: Metadata = { metadataBase: new URL(site.url), title: site.name, description: site.description };
export const viewport: Viewport = { themeColor: "#0f3d26" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the nonce makes every page render per request, which the strict CSP needs.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const whatsapp = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: [site.kannada, "The Green Gang"],
    url: site.url,
    logo: `${site.url}/icon.png`,
    email: site.email,
    description: site.description,
    areaServed: { "@type": "City", name: "Bengaluru" },
  };

  return (
    <html lang="en-IN" className={`${playfair.variable} ${poppins.variable} ${kannada.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-full bg-forest px-6 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer analytics={Boolean(process.env.GA_ID)} />
        {whatsapp && (
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary fixed right-4 bottom-4 z-30 shadow-lg">
            Chat on WhatsApp
          </a>
        )}
        {process.env.GA_ID && <Consent gaId={process.env.GA_ID} />}
        <script type="application/ld+json" nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
