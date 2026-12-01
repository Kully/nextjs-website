import { SectionHeading } from "@/components/site/section-heading"

const TESTIMONIALS = [
  {
    quote:
      "With the clever algorithm and component Zyphr delivered, I feel like I finally have all the tools at my disposal to build exactly the app I need for the project at hand. I am still amazed at everything that has been done in such a short time.",
    name: "Laurier Demers",
    role: "Engineer, Hydro-Québec",
  },
  {
    quote:
      "Zyphr worked with us to understand the kernel of the needed application, and aided in the brainstorming process to deliver a product which smartly used system constraints",
    name: "Niall O'Dowd Ph.D",
    role: "CEO, Additive Monitoring Systems",
  },
  {
    quote:
      "It's not hyperbole to say that we would not be where we are as a company without Zyphr's support. Their thorough understanding of the platform is a key asset, but it's their obsessive attention to detail that sets them apart.",
    name: "Kyle Owens",
    role: "CEO, TrendLine",
  },
  {
    quote:
      "Zyphr team has incredibly talented Python developers that can guide you and help you realize your product vision. It was their structured thinking that enabled us to develop scalable solutions much faster. In essense, Zyphr is a great find.",
    name: "Nagarajan Sankrithi Ph.D",
    role: "CTO, Healthcare Integrative Solutions",
  },
]

export function TestimonialsSection() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4">
        <SectionHeading
          id="stories-title"
          eyebrow="Testimonials"
          title="What our clients think"
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map(({ quote, name, role }) => (
            <li key={name}>
              <figure className="flex h-full flex-col justify-between gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
                <blockquote className="font-serif text-lg leading-relaxed">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm text-muted-foreground">
                  <strong className="block font-semibold text-foreground">
                    {name}
                  </strong>
                  {role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
