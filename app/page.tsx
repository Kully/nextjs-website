import { CaseStudies } from "@/components/site/case-studies"
import { Hero } from "@/components/site/hero"
import { LaptopSection } from "@/components/site/laptop-section"
import { LogoStrip } from "@/components/site/logo-strip"
import { SiteHeader } from "@/components/site/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <LogoStrip />
        <LaptopSection />
        <CaseStudies />
      </main>
    </>
  )
}
