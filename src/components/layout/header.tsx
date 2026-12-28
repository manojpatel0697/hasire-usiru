"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.webp";
import { joinLink, moreNav, primaryNav } from "@/config/navigation";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  // On the home page the header lies on the photo and has no background until the visitor scrolls.
  const seeThrough = path === "/" && !scrolled && !open;

  // Close the menu whenever the page changes, including through Back and Forward.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    close();
  }

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <header
      className={`sticky top-0 z-40 border-b text-ink transition-colors duration-200 ${seeThrough ? "border-transparent" : "border-hair bg-paper"}`}
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label="Hasire Usiru, home">
          <Image src={logo} alt="" sizes="56px" className="size-12 lg:size-14" loading="eager" />
          <span className="font-display text-lg tracking-[0.12em] uppercase lg:text-xl">Hasire Usiru</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-base lg:flex">
          {primaryNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current(l.href)}
              className="border-b-3 border-transparent py-2 font-semibold hover:border-line aria-[current=page]:border-leaf"
            >
              {l.label}
            </Link>
          ))}
          <Link href={joinLink.href} aria-current={current(joinLink.href)} className="btn btn-primary ml-2">
            {joinLink.label}
          </Link>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="btn btn-outline min-h-11 px-5 py-1.5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-hair bg-paper lg:hidden"
      >
        <ul className="wrap py-3">
          {[...primaryNav, ...moreNav].map((l) => (
            <li key={l.href} className="border-b border-hair">
              <Link
                href={l.href}
                aria-current={current(l.href)}
                onClick={close}
                className="block py-3.5 text-lg font-semibold text-ink aria-[current=page]:text-leaf"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="py-5">
            <Link href={joinLink.href} onClick={close} className="btn btn-primary w-full">
              {joinLink.label}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
