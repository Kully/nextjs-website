import { AboutSection } from "@/components/site/about-section"
import { CaseStudies } from "@/components/site/case-studies"
import { ContactSection } from "@/components/site/contact-section"
import { Hero } from "@/components/site/hero"
import { LaptopSection } from "@/components/site/laptop-section"
import { LogoStrip } from "@/components/site/logo-strip"
import { ServicesSection } from "@/components/site/services-section"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TeamSection } from "@/components/site/team-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <LogoStrip />
        <AboutSection />
        <LaptopSection />
        <ServicesSection />
        <TestimonialsSection />
        <CaseStudies />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
