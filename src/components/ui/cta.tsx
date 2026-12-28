import Link from "next/link";
import { Section } from "./section";

type Action = { href: string; label: string };
type Props = { title: string; text: string; action?: Action; second?: Action };

const join: Action = { href: "/join", label: "Join the Green Gang" };

/** The closing call to action at the foot of a page. */
export function Cta({ title, text, action = join, second }: Props) {
  return (
    <Section tone="forest" className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 className="h2 text-paper">{title}</h2>
        <p className="lead mt-5 max-w-xl">{text}</p>
      </div>
      <div className="flex flex-wrap gap-4 lg:justify-end">
        <Link href={action.href} className="btn btn-lime">
          {action.label}
        </Link>
        {second && (
          <Link href={second.href} className="btn border-on-forest text-paper hover:bg-paper hover:text-forest">
            {second.label}
          </Link>
        )}
      </div>
    </Section>
  );
}
