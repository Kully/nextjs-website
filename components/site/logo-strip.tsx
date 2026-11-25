import Image from "next/image"

import { cn } from "@/lib/utils"

type ClientLogo = {
  name: string
  src: string
  className?: string
}

const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Deloitte", src: "/images/clients/deloitte-logo-black-alt.png" },
  { name: "Plotly", src: "/images/clients/logo-plotly.png", className: "scale-80" },
  { name: "TrendLine", src: "/images/clients/logo-trendline-white.png" },
  { name: "CarbonTracker", src: "/images/clients/logo-ct.png" },
  { name: "HIS", src: "/images/clients/logo-his.png" },
  { name: "HNTS", src: "/images/clients/logo-hnts.png" },
  { name: "General Metabolics", src: "/images/clients/logo-gmet.png" },
  {
    name: "Southern Company",
    src: "/images/clients/logo-southernco.png",
    className: "-translate-y-1",
  },
]

export function LogoStrip() {
  return (
    <section
      aria-labelledby="logos-title"
      className="border-y border-border py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4">
        <h2
          id="logos-title"
          className="mb-8 text-center text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase"
        >
          The Company We Keep
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {CLIENT_LOGOS.map(({ name, src, className }) => (
            <li
              key={name}
              className="flex h-18 w-[180px] items-center justify-center"
            >
              <Image
                src={src}
                alt={name}
                width={360}
                height={144}
                className={cn(
                  "max-h-full w-auto max-w-full object-contain brightness-0 invert",
                  className
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
