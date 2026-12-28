import { getImageProps } from "next/image";
import tall from "@/assets/hero-tall.webp";
import wide from "@/assets/hero.webp";

const shared = { alt: "", sizes: "100vw", quality: 82, loading: "eager", fetchPriority: "high" } as const;

/**
 * The first screen of the home page: one photo that fills the whole screen, with the words on top.
 * Phones and upright tablets get a tall photo with the people below the words, wider screens a wide
 * one with the people beside them. It reaches up under the header, which is see-through until the
 * visitor scrolls.
 */
export function HomeHero({ children }: { children: React.ReactNode }) {
  const { srcSet: wideSet } = getImageProps({ ...shared, src: wide }).props;
  const { props: photo } = getImageProps({ ...shared, src: tall });

  return (
    <section className="relative -mt-[calc(4.5rem+1px)] isolate flex min-h-svh overflow-hidden bg-spring text-ink lg:-mt-[calc(5rem+1px)] wide:items-center">
      <picture>
        <source media="(width >= 64rem) and (aspect-ratio >= 5/4)" srcSet={wideSet} sizes="100vw" />
        {/* oxlint-disable-next-line jsx-a11y/alt-text, nextjs/no-img-element -- both come from getImageProps */}
        <img {...photo} className="absolute inset-0 -z-20 size-full object-cover object-bottom wide:object-[75%_60%]" />
      </picture>
      {/* Soft light behind the menu and the words. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-spring/90 from-45% to-transparent" />
      <div className="absolute inset-x-0 top-0 bottom-[84vw] -z-10 bg-linear-to-b from-spring/70 from-60% to-transparent wide:bottom-0 wide:bg-linear-to-r wide:from-spring/80 wide:from-20% wide:to-60%" />
      <div className="wrap pt-22 pb-[92vw] sm:pt-28 wide:pb-16">
        <div className="max-w-lg wide:max-w-md wide:xl:max-w-xl">{children}</div>
      </div>
    </section>
  );
}
