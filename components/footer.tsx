import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";
import { legalNav, moreNav, primaryNav, site } from "@/lib/site";
import { ConsentButton } from "./consent";

export function Footer({ analytics }: { analytics: boolean }) {
  const list = "space-y-1";
  const item = "inline-block py-1.5 text-on-forest hover:text-paper hover:underline underline-offset-4";
  return (
    <footer className="on-dark bg-ink text-on-forest">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr] lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Hasire Usiru, home">
            <Image src={logo} alt="" sizes="64px" className="size-16" />
            <span className="font-display text-xl tracking-[0.12em] text-paper uppercase">Hasire Usiru</span>
          </Link>
          <p lang="kn" className="mt-5 font-kannada text-lg text-paper">{site.kannada}</p>
          <p className="mt-2 max-w-xs">Green is our breath. Green is our life. An initiative by Curly Gurly.</p>
        </div>
        <nav aria-label="Pages"><ul className={list}>{primaryNav.map((l) => <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>)}</ul></nav>
        <nav aria-label="More pages">
          <ul className={list}>
            <li><Link className={item} href="/join">Join us</Link></li>
            {moreNav.map((l) => <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-paper">Write to us</p>
          <a className="mt-1 inline-block py-1.5 font-semibold text-lime underline underline-offset-4 hover:text-paper" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="mt-4 text-sm">Pictures and films on this site are AI-generated concepts, not photographs of a real school.</p>
        </div>
      </div>
      <div className="border-t border-on-forest/25">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-sm">
          <p>© {new Date().getFullYear()} Hasire Usiru</p>
          <ul className="flex flex-wrap gap-x-6">
            {legalNav.map((l) => <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>)}
            {analytics && <li><ConsentButton className={item} /></li>}
          </ul>
        </div>
      </div>
    </footer>
  );
}
