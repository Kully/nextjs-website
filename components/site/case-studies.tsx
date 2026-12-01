"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { caseStudies, type CaseStudy } from "@/lib/case-studies"
import { cn } from "@/lib/utils"

function useHoverVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const activeRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlaying = () => {
      if (activeRef.current) setPlaying(true)
    }
    video.addEventListener("playing", onPlaying)
    return () => video.removeEventListener("playing", onPlaying)
  }, [])

  const start = () => {
    const video = videoRef.current
    if (
      !video ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }
    activeRef.current = true
    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return
      console.error("Case study preview failed", error)
    })
  }

  const stop = () => {
    const video = videoRef.current
    activeRef.current = false
    setPlaying(false)
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  return {
    videoRef,
    playing,
    handlers: {
      onMouseEnter: start,
      onMouseLeave: stop,
      onFocus: start,
      onBlur: stop,
    },
  }
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const { videoRef, playing, handlers } = useHoverVideo()

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none"
      {...handlers}
    >
      <Card className="h-full pt-0 transition-shadow group-hover:ring-brand group-focus-visible:ring-2 group-focus-visible:ring-brand">
        <div className="relative aspect-[7/3] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_35%,transparent)]">
          <Image
            src={study.image}
            alt=""
            fill
            sizes="(min-width: 1360px) 660px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
          <video
            ref={videoRef}
            src={study.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
            className={cn(
              "absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-200",
              playing && "opacity-100"
            )}
          />
        </div>
        <CardHeader className="-mt-8 gap-2">
          <CardTitle className="font-serif text-xl">{study.title}</CardTitle>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {study.company}, {study.industry} ({study.year})
          </p>
          <CardDescription className="pt-1 leading-relaxed">
            {study.preview}
          </CardDescription>
          <span className="pt-2 text-sm font-medium text-foreground group-hover:text-brand">
            Read the full story <span aria-hidden>&rarr;</span>
          </span>
        </CardHeader>
      </Card>
    </Link>
  )
}

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4">
        <h2
          id="case-studies-title"
          className="mb-10 font-serif text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Case Studies
        </h2>
        <Carousel opts={{ align: "start" }} className="mx-12 md:mx-14">
          <CarouselContent>
            {caseStudies.map((study) => (
              <CarouselItem key={study.slug} className="md:basis-1/2">
                <CaseStudyCard study={study} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}
