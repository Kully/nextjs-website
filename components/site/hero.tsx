"use client"

import MuxVideo from "@mux/mux-video-react"
import { useEffect, useRef } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const CALENDLY_URL = "https://calendly.com/adam-zyphr/discovery"
const MUX_PLAYBACK_ID = "Y302004wExs00V3FT7RXVJmKoni9BEFTWKJXcxylKK00Hls"
const POSTER_URL = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.png?time=30`
const MAX_TILT_DEG = 8
const PERSPECTIVE_PX = 1200

function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches
    if (!element || !canTilt) return

    const setTilt = (rotateX: number, rotateY: number) => {
      element.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    }
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      setTilt(-y * 2 * MAX_TILT_DEG, x * 2 * MAX_TILT_DEG)
    }
    const onLeave = () => setTilt(0, 0)

    element.addEventListener("pointermove", onMove)
    element.addEventListener("pointerleave", onLeave)
    return () => {
      element.removeEventListener("pointermove", onMove)
      element.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return ref
}

function useReducedMotionPause<T extends HTMLVideoElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const video = ref.current
    if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause()
    }
  }, [])

  return ref
}

const WINDOW_DOTS = ["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"]

export function Hero() {
  const tiltRef = useTilt<HTMLElement>()
  const videoRef = useReducedMotionPause<HTMLVideoElement>()

  return (
    <section id="top" className="mx-auto max-w-[1360px] px-4 py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Creative Visual Data Boutique
          </p>
          <h1 className="font-serif text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Visualize your data for better insights
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            We build{" "}
            <u>interfaces, tools, dashboards, and beautiful diagrams</u> to help
            your team unlock insights and decisions from their most important
            data.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-brand px-6 text-white hover:bg-brand/85"
              )}
            >
              Book a discovery call
            </a>
            <a
              href="#case-studies"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full px-6"
              )}
            >
              See success stories
            </a>
          </div>
        </div>
        <figure
          ref={tiltRef}
          className="overflow-hidden rounded-[14px] bg-card ring-1 ring-foreground/15 transition-transform duration-200 ease-out will-change-transform"
        >
          <div className="flex h-9 items-center gap-2 border-b border-border bg-muted px-3.5">
            {WINDOW_DOTS.map((color) => (
              <span
                key={color}
                aria-hidden
                className={cn("size-3 rounded-full", color)}
              />
            ))}
          </div>
          <MuxVideo
            ref={videoRef}
            playbackId={MUX_PLAYBACK_ID}
            poster={POSTER_URL}
            autoPlay="muted"
            muted
            loop
            playsInline
            preload="auto"
            width={1280}
            height={720}
            className="block aspect-video w-full object-cover"
          />
        </figure>
      </div>
    </section>
  )
}
