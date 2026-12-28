import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { Consent } from "@/components/layout/consent";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/config/site";
import { organisation } from "@/lib/structured-data";
import { readEnv } from "@/server/env";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-poppins" });
// Noto Sans Kannada cut down to the letters of the name: 2 KB in place of 41 KB on every page.
const kannada = localFont({
  src: "../assets/fonts/noto-sans-kannada-logo.woff2",
  weight: "600",
  variable: "--font-kn",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(readEnv().siteUrl),
  title: site.name,
  description: site.description,
};
export const viewport: Viewport = { themeColor: "#0f3d26" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the nonce makes every page render per request, which the strict CSP needs.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const { gaId, whatsappNumber, siteUrl } = readEnv();

  return (
    <html lang="en-IN" className={`${playfair.variable} ${poppins.variable} ${kannada.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest px-6 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer analytics={Boolean(gaId)} />
        {whatsappNumber && <WhatsAppLink number={whatsappNumber} />}
        {gaId && <Consent gaId={gaId} />}
        <JsonLd data={organisation(siteUrl)} nonce={nonce} />
      </body>
    </html>
  );
}
