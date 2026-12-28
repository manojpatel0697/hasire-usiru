import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/sections/home-hero";
import { Loop } from "@/components/sections/loop";
import { TeamPicture } from "@/components/sections/team-picture";
import { Cta } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { Track } from "@/components/ui/track";
import { features } from "@/content/green-school";
import { milestones, people } from "@/content/home";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/",
  "Hasire Usiru | Green is our breath. Green is our life.",
  "A youth-led movement by Curly Gurly to help schools grow food, recover waste and save water. One school first, then Bengaluru by 2030 and India by 2035.",
);

const campus = features.find((f) => f.id === "zero-discharge")!;
const picks = ["growboxes", "hydroponics", "water"].map((id) => features.find((f) => f.id === id)!);

export default function Home() {
  return (
    <>
      <HomeHero>
        <p className="font-semibold text-forest">An initiative by Curly Gurly</p>
        <p className="mt-1 text-lg font-semibold text-ink">
          <span lang="kn" className="font-kannada">
            ಹಸಿರೇ ಉಸಿರು
          </span>{" "}
          | The Earth that breathes
        </p>
        <h1 className="h1 mt-4 max-sm:text-[9.2vw] wide:text-[2.75rem] wide:xl:text-[3.5rem]">
          Green is our breath. <br />
          Green is our life.
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink wide:max-w-xs wide:xl:max-w-md">
          The philosophy behind the Green Gang: one school, one city, one country, led by young people.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/join" className="btn btn-primary">
            Join the Green Gang
          </Link>
          <Link href="/green-school" className="btn btn-outline">
            Explore the Green School
          </Link>
        </div>
      </HomeHero>

      <section className="bg-mist">
        <div className="wrap py-10 lg:py-14">
          <div className="rounded-card border border-hair bg-paper p-6 sm:p-9">
            <h2 className="sr-only">Our road map</h2>
            <Track items={milestones.map((m) => ({ title: m.when, text: m.what }))} />
          </div>
        </div>
      </section>

      <Section className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Image
          src={campus.image}
          alt={campus.alt}
          placeholder="blur"
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="leaf aspect-3/2 w-full object-cover lg:aspect-4/5"
        />
        <div className="space-y-5">
          <h2 className="h2">India needs another Green Revolution. This time it begins with our everyday habits.</h2>
          <p className="lead">
            It is about how we grow, consume, conserve and recover. One child, one school, one community at a time.
            First our city, then our state, then our nation.
          </p>
          <p>
            Caring for the environment should be a way of life, not only a chapter in a textbook. A school is the right
            place to start, because it has everything in one spot: a kitchen, a roof, a garden, and hundreds of people
            who take what they learn home every afternoon.
          </p>
          <p>
            When people come together, change follows. When that change becomes a collective movement, we call it a
            revolution.
          </p>
          <p>
            <Link href="/about" className="link">
              Read how Hasire Usiru began
            </Link>
          </p>
        </div>
      </Section>

      <Section tone="mist">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h2">From lunchbox to soil, and back to the plate</h2>
          <p className="lead mt-5">
            This is the circular school economy. Prevent waste first, then recover what remains. Each step feeds the
            next.
          </p>
        </div>
        <div className="mt-12 lg:mt-20">
          <Loop />
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <h2 className="h2">If schools cannot come to the farm, let us take the farm to the school</h2>
          <p className="lead mt-5">
            Compound walls, sunny corridors and rooftops are often left empty. The Green School plan puts them to work
            without taking away a metre of playground.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:grid-rows-2">
          {picks.map((f, i) => (
            <li key={f.id} className={i === 0 ? "lg:row-span-2" : ""}>
              <Link
                href={`/green-school#${f.id}`}
                className="group relative block h-72 overflow-hidden rounded-card rounded-tr-[4.5rem] rounded-bl-none lg:h-full lg:min-h-80"
              >
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-104"
                />
                <span className="absolute bottom-0 left-0 rounded-tr-[2rem] bg-paper py-4 pr-10 pl-6 font-display text-xl text-ink underline-offset-4 sm:text-[1.375rem] group-hover:underline">
                  {f.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/green-school" className="link">
            See all nine parts of the Green School
          </Link>
        </p>
      </Section>

      <Section tone="sky">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <TeamPicture className="lg:order-2" />
          <div>
            <h2 className="h2">Everyone in a school has a part to play</h2>
            <p className="lead mt-5">
              One team, one purpose. The Green Gang brings people together irrespective of their backgrounds.
            </p>
          </div>
        </div>
        <dl className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {people.map((p) => (
            <div key={p.who} className="tile">
              <dt className="font-display text-[1.375rem] text-ocean">{p.who}</dt>
              <dd className="mt-2">{p.what}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10">
          <Link href="/green-gang" className="link">
            Meet the Green Gang
          </Link>
        </p>
      </Section>

      <Cta
        title="One Nation. One Community. One Green Revolution."
        text="One school first, Bengaluru by 2030, all of India by 2035. Care for a tree, grow food or save one resource at a time. Small actions add up when many people take them."
        second={{ href: "/pilot", label: "See the proposed pilot" }}
      />
    </>
  );
}
