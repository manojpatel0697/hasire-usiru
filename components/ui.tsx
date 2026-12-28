import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

/** Photo hero: picture above the text on phones, full-bleed behind it on larger screens. */
export function Hero({ image, children, below }: { image: StaticImageData; children: React.ReactNode; below?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-mist">
      <div className="relative h-[46vw] max-h-[26rem] min-h-52 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:max-h-none">
        <Image src={image} alt="" fill preload sizes="100vw" quality={82} placeholder="blur" className="object-cover object-right" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-paper from-25% via-paper/80 via-50% to-transparent to-75% lg:block" />
      </div>
      <div className="wrap pt-8 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-2xl">{children}</div>
        {below}
      </div>
    </section>
  );
}

export function Cta({ title, text, href = "/join", label = "Join the Green Gang", second }: {
  title: string; text: string; href?: string; label?: string; second?: { href: string; label: string };
}) {
  return (
    <section className="on-dark bg-forest text-on-forest">
      <div className="wrap section grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="h2 text-paper">{title}</h2>
          <p className="lead mt-5 max-w-xl">{text}</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Link href={href} className="btn btn-lime">{label}</Link>
          {second && <Link href={second.href} className="btn border-on-forest text-paper hover:bg-paper hover:text-forest">{second.label}</Link>}
        </div>
      </div>
    </section>
  );
}

/** A numbered or dated sequence: vertical on phones, a joined line on larger screens. */
export function Track({ items, numbered }: { items: { title: string; text: string; detail?: string }[]; numbered?: boolean }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      {items.map((it, i) => (
        <li key={it.title} className="relative pl-12 md:pt-14 md:pl-0">
          {i < items.length - 1 && <span aria-hidden className="absolute top-8 -bottom-8 left-[0.9rem] w-0.5 bg-leaf md:top-[0.9rem] md:right-[-1.5rem] md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />}
          <span aria-hidden className="absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 border-leaf bg-paper font-semibold text-leaf">
            {numbered ? i + 1 : <span className="size-3 rounded-full bg-leaf" />}
          </span>
          <h3 className="h3">{it.title}</h3>
          <p className="mt-1">{it.text}</p>
          {it.detail && <p className="mt-3 border-t border-hair pt-3 text-[0.95rem]">{it.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="wrap section prose-page">
      <h1 className="h1">{title}</h1>
      <p className="mt-4">Last updated: {updated}</p>
      {children}
    </article>
  );
}
