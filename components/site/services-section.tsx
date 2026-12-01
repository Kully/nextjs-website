import { SectionHeading } from "@/components/site/section-heading"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"

const SERVICES = [
  "Data Visualization Apps",
  "Websites (UI/UX)",
  "Infographics",
  "Interactive Pitchdecks",
  "Report Templates",
  "3D Graphics & Simulations",
]

const INDUSTRIES = [
  "Healthcare",
  "NGO",
  "Fintech",
  "Renewables",
  "Electric Utilities",
  "TechBio",
  "Architecture",
]

const TOOLS = [
  "Python",
  "Dash",
  "Plotly",
  "Claude Code",
  "Blender",
  "Figma",
  "Final Cut Pro",
  "Adobe Illustrator",
  "Jupyter Notebooks",
  "React",
  "Javascript",
  "Vim",
  "Bash",
]

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <ul aria-label={label} className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full px-3 py-1 text-sm text-muted-foreground ring-1 ring-foreground/15"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function ServicesSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-muted/40 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4">
        <SectionHeading
          id="work-title"
          eyebrow="Our Services"
          title="How could we work together"
        />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Here are the main services we offer. If you don&apos;t see the exact
          thing you are looking for in here, don&apos;t hesitate to contact us
          and explain your precisely what you are looking for.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">
                    {service}
                  </CardTitle>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-lg text-muted-foreground">
          We work across a range of industries...
        </p>
        <TagList label="Industries" items={INDUSTRIES} />
        <p className="mt-8 text-lg text-muted-foreground">
          ...and we know how to use a range of tools depending on the project
        </p>
        <TagList label="Tools" items={TOOLS} />
      </div>
    </section>
  )
}
