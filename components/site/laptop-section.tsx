"use client"

import { useEffect, useRef, useState } from "react"

import { startLaptopScene } from "@/lib/laptop-scene"

function LaptopCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let stop: (() => void) | undefined

    startLaptopScene(canvas, () => cancelled)
      .then((dispose) => {
        if (cancelled) dispose()
        else stop = dispose
      })
      .catch((error: unknown) => {
        if (cancelled) return
        console.error("Laptop scene failed to start", error)
        setFailed(true)
      })

    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A laptop showing a data dashboard"
      hidden={failed}
      className="block size-full"
    />
  )
}

export function LaptopSection() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="py-16 md:py-24">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-10 px-4 min-[900px]:flex-row min-[900px]:gap-14">
        <div className="flex flex-col gap-4 min-[900px]:flex-[2]">
          <h2
            id="insights-title"
            className="font-serif text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl"
          >
            Same data, different insights
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Looking at the same data in different ways can unlock insights that
            you never saw before. The power of data visualization is in
            harnessing the human&apos;s visual processing power to see trends,
            patterns, anomalies, and deviations.
          </p>
        </div>
        <div className="aspect-square w-full min-[900px]:aspect-[4/3] min-[900px]:flex-[3]">
          <LaptopCanvas />
        </div>
      </div>
    </section>
  )
}
