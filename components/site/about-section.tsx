import { SectionHeading } from "@/components/site/section-heading"

const STATEMENTS = [
  {
    title: "Finding insights you didn't even know existed",
    body: "Data is everywhere, and on it's own doesn't have meaning. It requires interpretation and context for it to become more meaningful. One of the most impactful approaches to discover meaning from data is to play with visualization. Companies and individuals who can transform their data — and even their thoughts and ideas — into meaninful visual artifacts can improve their own decision-making, bring clarity to underlying problems, and develop an edge against their competitors who can't do this as efficiently.",
  },
  {
    title: "Visualization, with a human touch",
    body: "In our new world with AI and LLM tools, it's possible to go faster than ever in fully realizing and creating an idea. However, it is still insight and taste from human minds that turns any output into something truly meaningful and beautiful. Finding the right people to work with while leveraging new techniques, methodologies, and technology, while remaining open to learning can lead to a truly strong combination.",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading id="about-title" eyebrow="Our Story" />
        <p className="mt-4 font-serif text-2xl leading-snug text-balance sm:text-3xl">
          We are a boutique <u>design &amp; visualization</u> shop with
          expertise in turning data into visual artifacts to support reasoning
          through complex systems and relationships. Our main keyword to
          remember us by is &quot;data visualization&quot;, we do far more than
          that.
        </p>
        {STATEMENTS.map(({ title, body }) => (
          <div key={title} className="mt-12">
            <p className="font-serif text-xl font-semibold">{title}</p>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
