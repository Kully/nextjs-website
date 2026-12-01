import Image from "next/image"

import { CommitsChart } from "@/components/site/commits-chart"
import { SectionHeading } from "@/components/site/section-heading"

const LINK_CLASS =
  "text-foreground underline underline-offset-4 hover:text-brand"

export function TeamSection() {
  return (
    <section id="team" aria-labelledby="team-title" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-4 md:grid-cols-[320px_minmax(0,1fr)] md:gap-14">
        <Image
          src="/images/adam.jpg"
          alt="Adam Kulidjian"
          width={320}
          height={320}
          className="aspect-square w-full max-w-80 rounded-xl object-cover"
        />
        <div>
          <SectionHeading id="team-title" eyebrow="CEO" title="Hi, I'm Adam" />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            I was the top contributor to the Plotly Python library during my
            years at{" "}
            <a
              className={LINK_CLASS}
              href="https://plotly.com/"
              target="_blank"
              rel="noopener"
            >
              Plotly
            </a>{" "}
            between 2016 and 2019. I created key charts such as Sploms and Gantt
            charts to help the library hit more than 3 million downloads, and to
            date I am the #4 lifetime contributor to the{" "}
            <a
              className={LINK_CLASS}
              href="https://github.com/plotly/plotly.py"
              target="_blank"
              rel="noopener"
            >
              Plotly Python library
            </a>
            .
          </p>
          <figure className="mt-8 rounded-xl bg-card p-5 ring-1 ring-foreground/10">
            <figcaption className="mb-5 flex items-center gap-3">
              <Image
                src="/images/adam.jpg"
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">Kully</p>
                <p className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
                  <span>634 commits</span>
                  <span className="text-green-500">696,923 ++</span>
                  <span className="text-red-500">292,766 --</span>
                </p>
              </div>
            </figcaption>
            <CommitsChart />
            <p className="mt-4 text-sm text-muted-foreground">
              This data displays commit history to the plotly.py library by Adam
              between Jan 2016 and Sept 2018. The data comes from{" "}
              <a
                className={LINK_CLASS}
                href="https://github.com/plotly/plotly.py/graphs/contributors?from=1%2F2%2F2016&to=9%2F28%2F2018"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
              .
            </p>
          </figure>
        </div>
      </div>
    </section>
  )
}
