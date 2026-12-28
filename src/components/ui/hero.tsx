import Image, { type StaticImageData } from "next/image";

/** Photo hero: picture above the text on phones, full-bleed behind it on larger screens. */
export function Hero({ image, children }: { image: StaticImageData; children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-mist">
      <div className="relative h-[46vw] max-h-[26rem] min-h-52 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:max-h-none">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          quality={82}
          placeholder="blur"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-paper from-25% via-paper/90 via-64% to-transparent to-90% lg:block xl:via-paper/80 xl:via-50% xl:to-75%" />
      </div>
      <div className="wrap pt-8 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-2xl">{children}</div>
      </div>
    </section>
  );
}
