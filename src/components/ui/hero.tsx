import Image, { type StaticImageData } from "next/image";

type Props = {
  image: StaticImageData;
  children: React.ReactNode;
  below?: React.ReactNode;
  /** The picture shows people: keep them clear of the fade and of the text. */
  people?: boolean;
};

const layouts = {
  scenery: {
    frame: "lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:max-h-none",
    picture: "object-right",
    fade: "via-paper/80 via-50% to-75% lg:block",
  },
  people: {
    frame: "xl:absolute xl:inset-0 xl:-z-10 xl:h-auto xl:max-h-none",
    picture: "object-[100%_15%]",
    fade: "via-paper/75 via-42% to-56% xl:block",
  },
};

/** Photo hero: picture above the text on phones, full-bleed behind it on larger screens. */
export function Hero({ image, children, below, people = false }: Props) {
  const layout = people ? layouts.people : layouts.scenery;
  return (
    <section className="relative isolate overflow-hidden bg-mist">
      <div className={`relative h-[46vw] max-h-[26rem] min-h-52 ${layout.frame}`}>
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          quality={82}
          placeholder="blur"
          className={`object-cover ${layout.picture}`}
        />
        <div className={`absolute inset-0 hidden bg-linear-to-r from-paper from-25% to-transparent ${layout.fade}`} />
      </div>
      <div className="wrap pt-8 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-2xl">{children}</div>
        {below}
      </div>
    </section>
  );
}
