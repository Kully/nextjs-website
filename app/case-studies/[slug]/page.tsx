import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { caseStudies } from "@/lib/case-studies"
import { getCaseStudyHtml } from "@/lib/case-study-content"

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

function findStudy(slug: string) {
  const study = caseStudies.find((candidate) => candidate.slug === slug)
  if (!study) notFound()
  return study
}

export async function generateMetadata(
  props: PageProps<"/case-studies/[slug]">
): Promise<Metadata> {
  const study = findStudy((await props.params).slug)
  return {
    title: `${study.title} | Zyphr`,
    description: study.preview,
    openGraph: { images: [study.image] },
  }
}

export default async function CaseStudyPage(
  props: PageProps<"/case-studies/[slug]">
) {
  const study = findStudy((await props.params).slug)
  const html = await getCaseStudyHtml(study.slug)

  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-3xl px-4 py-16 md:py-24">
          <Link
            href="/#case-studies"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            &larr; Back to case studies
          </Link>
          <h1 className="mt-6 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            {study.title}
          </h1>
          <p className="mt-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {study.company}, {study.industry} ({study.year})
          </p>
          <div className="relative mt-8 aspect-[7/3] overflow-hidden rounded-xl ring-1 ring-foreground/10">
            <Image
              src={study.image}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 736px, 100vw"
              className="object-cover object-top"
            />
          </div>
          {/* Trusted, repo-authored markdown; no user input reaches this. */}
          <div
            className="case-study-body mt-10"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
