import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/hero.webp";
import team from "@/assets/team.webp";
import { Loop } from "@/components/loop";
import { Cta, Hero, Track } from "@/components/ui";
import { features, milestones } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/", "Hasire Usiru | Green is our breath. Green is our life.",
  "A youth-led movement by Curly Gurly to help schools grow food, recover waste and save water. One school first, then Bengaluru by 2030 and India by 2035.");

const picks = ["growboxes", "hydroponics", "water"].map((id) => features.find((f) => f.id === id)!);

const people = [
  { who: "Students", what: "Lead the group, sort their leftovers, grow the food and share the results." },
  { who: "Teachers", what: "Turn the garden and the data into lessons, and keep the work safe." },
  { who: "Parents", what: "Carry the habits home, from lunchboxes to balcony pots." },
  { who: "Support staff", what: "Bring the know-how that keeps kitchens, gardens and machines running." },
  { who: "Local farmers", what: "Teach growing, harvesting and crop care from their own experience." },
  { who: "Communities", what: "Take the habit from my school to my street, my neighbourhood and my city." },
];

export default function Home() {
  return (
    <>
      <Hero image={hero} people below={
        <div className="mt-12 rounded-card border border-hair bg-paper p-6 sm:p-9 lg:mt-20">
          <h2 className="sr-only">Our road map</h2>
          <Track items={milestones.map((m) => ({ title: m.when, text: m.what }))} />
        </div>
      }>
        <p className="font-semibold text-ink">An initiative by Curly Gurly</p>
        <p className="mt-1 text-lg font-semibold text-ink sm:text-xl"><span lang="kn" className="font-kannada">ಹಸಿರೇ ಉಸಿರು</span> | The Earth that breathes</p>
        <h1 className="h1 mt-5 max-sm:text-[9.2vw]">Green is our breath. <br />Green is our life.</h1>
        <p className="lead mt-6 max-w-lg text-ink">The philosophy behind The Green Gang: one school, one city, one country, led by young people.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/join" className="btn btn-primary">Join the Green Gang</Link>
          <Link href="/green-school" className="btn btn-outline">Explore the Green School</Link>
        </div>
      </Hero>

      <section className="wrap section grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 className="h2">India needs another Green Revolution. This time it begins with our everyday habits.</h2>
        <div className="space-y-5">
          <p className="lead">It is about how we grow, consume, conserve and recover. One child, one school, one community at a time.</p>
          <p>Caring for the environment should be a way of life, not only a chapter in a textbook. A school is the right place to start, because it has everything in one spot: a kitchen, a roof, a garden, and hundreds of people who take what they learn home every afternoon.</p>
          <p>When people come together, change follows. When that change becomes a collective movement, we call it a revolution.</p>
          <p><Link href="/about" className="link">Read how Hasire Usiru began</Link></p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="h2">From lunchbox to soil, and back to the plate</h2>
            <p className="lead mt-5">This is the circular school economy. Prevent waste first, then recover what remains. Each step feeds the next.</p>
          </div>
          <div className="mt-12 lg:mt-20"><Loop /></div>
        </div>
      </section>

      <section className="wrap section">
        <div className="max-w-3xl">
          <h2 className="h2">If schools cannot come to the farm, let us take the farm to the school</h2>
          <p className="lead mt-5">Compound walls, sunny corridors and rooftops are often left empty. The Green School plan puts them to work without taking away a metre of playground.</p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:grid-rows-2">
          {picks.map((f, i) => (
            <li key={f.id} className={i === 0 ? "lg:row-span-2" : ""}>
              <Link href={`/green-school#${f.id}`} className="group relative block h-72 overflow-hidden rounded-card lg:h-full lg:min-h-72">
                <Image src={f.image} alt={f.alt} fill sizes={i === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"} placeholder="blur" className="object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-forest px-6 py-4 font-display text-xl text-paper underline-offset-4 group-hover:underline">{f.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href="/green-school" className="link">See all nine parts of the Green School</Link></p>
      </section>

      <section className="bg-sky">
        <div className="wrap section">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Image src={team} alt="Concept picture of students, teachers, a gardener and a school helper in green T-shirts with The Green Gang logo, each holding a seedling" placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" className="rounded-card lg:order-2" />
            <div>
              <h2 className="h2">Everyone in a school has a part to play</h2>
              <p className="lead mt-5">One team, one purpose. The Green Gang brings people together irrespective of their backgrounds.</p>
            </div>
          </div>
          <dl className="mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {people.map((p) => (
              <div key={p.who} className="border-t-2 border-ocean pt-5">
                <dt className="font-display text-2xl text-ocean">{p.who}</dt>
                <dd className="mt-2">{p.what}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10"><Link href="/green-gang" className="link">Meet the Green Gang</Link></p>
        </div>
      </section>

      <Cta title="One Nation. One Community. One Green Revolution." text="One school today, Bengaluru by 2030, across India by 2035. Care for a tree, grow food or save one resource at a time. Small actions add up when many people take them." second={{ href: "/pilot", label: "See the first pilot" }} />
    </>
  );
}
