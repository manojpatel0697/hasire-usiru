import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";
import { MailLink } from "@/components/ui/mail-link";
import { joinLink, legalNav, moreNav, primaryNav, type NavLink } from "@/config/navigation";
import { site } from "@/config/site";
import { ConsentButton } from "./consent";

const item = "inline-block py-1.5 text-on-forest hover:text-paper hover:underline underline-offset-4";

function Links({ links }: { links: NavLink[] }) {
  return links.map((l) => (
    <li key={l.href}>
      <Link className={item} href={l.href}>
        {l.label}
      </Link>
    </li>
  ));
}

export function Footer({ analytics }: { analytics: boolean }) {
  // oxlint-disable-next-line react/purity -- rendered on the server once per request
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink text-base text-on-forest">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-9 py-12 lg:grid-cols-[2fr_1fr_1fr_1.4fr] lg:gap-10 lg:py-16">
        <div className="max-lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Hasire Usiru, home">
            <Image src={logo} alt="" sizes="56px" className="size-14" />
            <span className="font-display text-xl tracking-[0.12em] text-paper uppercase">Hasire Usiru</span>
          </Link>
          <p lang="kn" className="mt-5 font-kannada text-3xl text-paper">
            {site.kannada}
          </p>
          <p className="mt-2 max-w-xs">Green is our breath. Green is our life. An initiative by Curly Gurly.</p>
        </div>
        <nav aria-label="Pages">
          <ul className="space-y-1">
            <Links links={primaryNav} />
          </ul>
        </nav>
        <nav aria-label="More pages">
          <ul className="space-y-1">
            <Links links={[joinLink, ...moreNav]} />
          </ul>
        </nav>
        <div className="max-lg:col-span-2">
          <p className="font-semibold text-paper">Write to us</p>
          <MailLink className="mt-1 inline-block py-1.5 font-semibold text-lime underline underline-offset-4 hover:text-paper" />
          <p className="mt-4 text-sm">
            Pictures and films on this site are AI-generated concepts, not photographs of a real school.
          </p>
        </div>
      </div>
      <div className="border-t border-on-forest/25">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm">
          <p>© {year} Hasire Usiru</p>
          <ul className="flex flex-wrap gap-x-6">
            <Links links={legalNav} />
            {analytics && (
              <li>
                <ConsentButton className={item} />
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
