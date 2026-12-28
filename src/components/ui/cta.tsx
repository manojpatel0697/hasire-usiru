import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import hands from "@/assets/join.webp";

type Action = { href: string; label: string };
type Props = { title: string; text: string; action?: Action; second?: Action };

const join: Action = { href: "/join", label: "Join the Green Gang" };

/** The closing call to action at the foot of a page. */
export function Cta({ title, text, action = join, second }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest text-on-forest">
      <div className="relative h-36 overflow-hidden rounded-bl-[5rem] sm:h-52 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%] lg:rounded-tl-[9rem] lg:rounded-bl-none">
        <Image
          src={hands}
          alt=""
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <div className="wrap py-9 lg:py-12">
        <div className="lg:w-1/2">
          <h2 className="h2 text-paper">
            {title.split(/(?<=\.) /).map((sentence, i) => (
              <Fragment key={sentence}>
                {i > 0 && " "}
                <span className="inline-block">{sentence}</span>
              </Fragment>
            ))}
          </h2>
          <p className="mt-3 max-w-xl text-lg">{text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={action.href} className="btn btn-lime">
              {action.label}
            </Link>
            {second && (
              <Link href={second.href} className="btn border-on-forest text-paper hover:bg-paper hover:text-forest">
                {second.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
