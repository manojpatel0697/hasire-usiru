import Image from "next/image";
import Link from "next/link";
import corridor from "@/assets/hydroponic.webp";
import growbox from "@/assets/growbox.webp";
import weighing from "@/assets/weighing.webp";
import { Cta } from "@/components/ui/cta";
import { Steps } from "@/components/ui/steps";
import { Section } from "@/components/ui/section";
import { audit, invite, roles, safety, steps, streams } from "@/content/pilot";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/pilot",
  "The proposed pilot: school to be announced soon",
  "We are in talks with a school in Bengaluru for the first Green School pilot and will announce it soon. See what is planned, who does what, how it stays safe and what needs approval.",
);

export default function Pilot() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1">Where we begin</h1>
            <p className="mt-5 font-display text-xl text-ink sm:text-2xl">Our first school will be announced soon</p>
            <p className="mt-6 border-l-4 border-terra pl-5 text-ink">
              <strong className="font-semibold text-terra">Proposed pilot.</strong> We are in talks with a school in
              Bengaluru and will announce it soon. Nothing on this page has been agreed or built yet.
            </p>
            <p className="mt-6">
              The pilot starts only with the school&apos;s approval. AB, Youth Ambassador of Vanaprastha Eco Village,
              proposes to bring students, teachers, families and support staff together.
            </p>
          </div>
          <Image
            src={growbox}
            alt="Concept picture of a Hasire Usiru GrowBox: a long green shipping container with vegetables growing inside and solar panels on top, beside a school compound wall"
            placeholder="blur"
            sizes="(min-width: 1024px) 46vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="leaf"
          />
        </div>
      </section>

      <Section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Image
          src={corridor}
          alt="Concept picture of troughs of lettuce and herbs along a sunny school corridor"
          placeholder="blur"
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="leaf leaf-flip aspect-3/2 w-full object-cover lg:order-2 lg:aspect-square"
        />
        <div className="space-y-5">
          <h2 className="h2">The whole school becomes a living laboratory</h2>
          <p>
            The plan uses places a school already has. Solar-powered GrowBoxes stand along compound walls and playground
            boundaries. Each is a portable shipping container, 40 feet long and 10 feet wide, with vegetables growing
            inside. Sunny corridors and balconies hold hydroponic troughs, set so they never block movement. Unused
            corners become vertical gardens.
          </p>
          <p>
            Fruit-bearing trees go in open spaces and timber trees along the perimeter. School food waste becomes biogas
            and compost, which nourish the gardens. Students take part in growing, harvesting and monitoring their own
            food.
          </p>
        </div>
      </Section>

      <Section id="method" tone="mist" className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-32">
          <h2 className="h2">Seven steps for a greener school</h2>
          <p className="lead mt-5">
            Any school can adapt the same method once its leadership approves. The school stays in control throughout.
          </p>
        </div>
        <Steps items={steps} />
      </Section>

      <Section id="audit">
        <div className="max-w-3xl">
          <h2 className="h2">The first request: a waste audit over 12 to 15 school days</h2>
          <p className="lead mt-5">
            The idea is to turn the ordinary lunch break into a circular-economy experience, without taking time away
            from lessons. We are asking for permission to measure, not to install a biogas plant.
          </p>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {audit.map((a) => (
            <li key={a.title} className="tile">
              <h3 className="h3">{a.title}</h3>
              <p className="mt-2">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="forest">
        <h2 className="h2 text-paper">The tiffin waste station</h2>
        <p className="lead mt-4 max-w-2xl">
          Waste is not waste until we mix it. The best leftovers are the ones that never happen, so we start by
          encouraging children not to waste food they can eat.
        </p>
        <dl className="mt-12 grid gap-5 md:grid-cols-3">
          {streams.map((w) => (
            <div key={w.title} className="tile border-on-forest/30 bg-transparent">
              <dt className="h3 font-display text-lime">{w.title}</dt>
              <dd className="mt-2">{w.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 border-t border-on-forest/30 pt-10 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h3 className="h3 text-paper">From waste to energy, one stage at a time</h3>
          <div className="mt-4 space-y-4 lg:mt-0">
            <p>
              We start with a manageable group of classes. Sorted leftovers go to an authorised biogas operator, and we
              record the quantity and what is actually recovered.
            </p>
            <p>
              If the school has enough steady waste, we look into a small, professionally installed biogas plant in a
              zone for adults only. The gas could replace some cooking fuel or support a demonstration of energy
              generation.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="h2">Who does what, and what stays off limits</h2>
        <div className="mt-10 grid gap-4 md:block">
          <table className="block w-full text-left md:table">
            <thead className="hidden md:table-header-group">
              <tr className="border-b-2 border-forest text-ink">
                <th scope="col" className="py-3 pr-6">
                  Who
                </th>
                <th scope="col" className="py-3 pr-6">
                  What they do
                </th>
                <th scope="col" className="py-3">
                  What is off limits
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {roles.map(([who, does, not]) => (
                <tr key={who} className="block border-b border-hair py-4 md:table-row md:py-0">
                  <th
                    scope="row"
                    className="block font-display text-xl whitespace-nowrap text-ink md:table-cell md:py-5 md:pr-6"
                  >
                    {who}
                  </th>
                  <td className="block md:table-cell md:py-5 md:pr-6">{does}</td>
                  <td className="block md:table-cell md:py-5">
                    <span className="font-semibold md:hidden">Off limits: </span>
                    {not}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="sky" className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Image
          src={weighing}
          alt="Concept picture of a caretaker in gloves holding a bucket of food scraps beside a teacher with a clipboard, both in Green Gang T-shirts"
          placeholder="blur"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="leaf"
        />
        <div>
          <h2 className="h2">Safety comes before ambition</h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-ocean">
            {safety.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-6">
            Have a question about the pilot?{" "}
            <Link href="/contact" className="link">
              Ask us directly
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="h2">Let us begin together</h2>
        <p className="lead mt-4 max-w-3xl">
          Dear school leadership, the first step is modest: a supervised waste audit and a student team with a teacher
          coordinator. Together we can look at the results, then decide what a practical plan looks like for your
          campus. No fee is proposed for the first school.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {invite.map((v) => (
            <div key={v.title} className="tile">
              <h3 className="h3">{v.title}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-leaf">
                {v.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Cta
        title="Is your school next?"
        text="If you run or work in a school and want to follow the pilot closely, tell us about your campus."
        action={{ href: "/contact", label: "Send an enquiry" }}
        second={{ href: "/green-school", label: "Explore the Green School" }}
      />
    </>
  );
}
