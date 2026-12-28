import Image from "next/image";
import Link from "next/link";
import campus from "@/assets/campus.webp";
import planting from "@/assets/planting.webp";
import { Cta, Hero } from "@/components/ui";
import { objectives } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/about", "About: the roots of Hasire Usiru",
  "Hasire Usiru means green is breath. Read the philosophy, vision, mission and objectives behind The Green Gang, a youth-led initiative by Curly Gurly.");

const beliefs = [
  { title: "Give more than you take", text: "The best waste is the waste that never happens. Composting and biogas are for what is left after we have cut down." },
  { title: "Learn beyond textbooks", text: "A child who has grown a tomato looks at a lunchbox differently. Lessons stay with us when our hands are involved." },
  { title: "Measure honestly", text: "We write down what happened, including what failed. We do not announce a target before we have a baseline." },
  { title: "Everyone counts", text: "A gardener's advice matters as much as a topper's project. Children, teachers, support staff, parents and farmers are equally valued." },
];

export default function About() {
  return (
    <>
      <Hero image={campus}>
        <h1 className="h1">The roots of Hasire Usiru</h1>
        <p className="mt-6 text-xl font-semibold text-ink">Change begins when people come together.</p>
        <p className="mt-4 max-w-xl text-ink">Hasire Usiru is the environmental philosophy behind The Green Gang, a youth-led initiative by Curly Gurly. It brings students, teachers, parents and school support staff together to protect the environment through small, consistent actions.</p>
        <blockquote className="mt-8 max-w-xl border-l-4 border-leaf pl-5 font-display text-2xl leading-snug text-ink">“Only when people come together can we bring about change.”</blockquote>
      </Hero>

      <section className="wrap section grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 className="h2">Environmental responsibility must become a way of life, rather than merely a subject taught in classrooms.</h2>
        <div className="space-y-5">
          <p className="lead">India needs another Green Revolution. This time, it must begin with the individual, take root in our schools and communities, and grow into a collective national movement.</p>
          <p>Only when people come together can we bring about change. When that change becomes a collective movement, we call it a revolution.</p>
          <p>Hasire Usiru is part of Curly Gurly&apos;s Learning Beyond Classrooms series. It was born from the vision of a proud Niketanite.</p>
        </div>
      </section>

      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2 text-paper">Our vision</h2>
            <p className="lead mt-5">To nurture a generation of environmentally responsible citizens who understand the value of food, natural resources and collective action, and lead India&apos;s transition towards a greener, more sustainable future.</p>
          </div>
          <div>
            <h2 className="h2 text-paper">Our mission</h2>
            <p className="lead mt-5">To transform schools into living laboratories of sustainability, where children learn through participation, experimentation and measurable results.</p>
            <p className="mt-4">We intend to make growing food, reducing waste, recovering resources and caring for nature part of everyday life.</p>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="h2">Our objectives</h2>
          <Image src={planting} alt="Concept picture of a farmer, a teacher and three children in Green Gang T-shirts planting seedlings" placeholder="blur" sizes="(min-width: 1024px) 36vw, 100vw" className="mt-8 rounded-card" />
        </div>
        <ul className="divide-y divide-hair border-y border-hair">
          {objectives.map((o) => <li key={o} className="py-4 text-lg text-ink">{o}</li>)}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p lang="kn" className="font-kannada text-5xl leading-tight text-forest lg:text-6xl">ಹಸಿರೇ ಉಸಿರು</p>
            <p className="mt-4 text-lg"><em>Hasire usiru</em>: green itself is breath.</p>
          </div>
          <div className="space-y-5">
            <h2 className="h2">Two Kannada words that say it all</h2>
            <p><em>Hasiru</em> is green. <em>Usiru</em> is breath. Put together, they say something every child in Karnataka can understand: without the green around us, we do not breathe.</p>
            <p>The Green Gang is how that belief turns into action. It is the youth-led group that does the planting, sorting and growing.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2 max-w-2xl">What guides our decisions</h2>
        <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {beliefs.map((b) => <div key={b.title}><dt className="h3 font-display text-ink">{b.title}</dt><dd className="mt-2">{b.text}</dd></div>)}
        </dl>
      </section>

      <section className="bg-sky">
        <div className="wrap section grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">Where Curly Gurly fits in</h2>
            <p className="mt-5">Curly Gurly is one name with two sides. The first is haircare, created for curly-haired girls. The second is green: Hasire Usiru, The Green Gang, the circular economy, food-waste recovery, growing your own food and environmental education.</p>
            <p className="mt-4">This website is only about the green side. Nothing is sold here.</p>
          </div>
          <div>
            <h2 className="h2">Who is proposing it</h2>
            <p className="mt-5">AB, Youth Ambassador of Vanaprastha Eco Village, started the idea and proposes to bring students, teachers, families and support staff together for the first pilot.</p>
            <p className="mt-4">The pilot is proposed under the mentorship of Mrs. Hansa Vithani, subject to her agreement and the school&apos;s approval.</p>
            <p className="mt-4"><Link href="/pilot" className="link">Read the pilot proposal</Link></p>
          </div>
        </div>
      </section>

      <Cta title="Add your hands to the work" text="You do not need experience. You need one habit you are ready to change." second={{ href: "/green-gang", label: "How the Gang works" }} />
    </>
  );
}
