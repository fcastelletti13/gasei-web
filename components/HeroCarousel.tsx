'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { Banner } from '@/lib/data'

const INTERVAL = 6000

export default function HeroCarousel({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const touchX = useRef<number | null>(null)
  const count = banners.length

  const go = useCallback((i: number) => setIndex((i + count) % count), [count])

  useEffect(() => {
    if (!playing || hover || count < 2) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const t = setTimeout(() => go(index + 1), INTERVAL)
    return () => clearTimeout(t)
  }, [index, playing, hover, count, go])

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="group relative overflow-hidden rounded-2xl bg-slate-100 shadow-xl shadow-brand-900/10 sm:rounded-3xl"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      <div className="relative aspect-[1140/555]">
        {banners.map((b, i) => (
          <Link
            key={b.image}
            href={b.href}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.image}
              alt={b.alt}
              className="size-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
            />
          </Link>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Anterior"
            className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-slate-800 opacity-0 shadow-lg transition group-hover:opacity-100 hover:bg-white focus-visible:opacity-100 sm:grid"
          >
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Siguiente"
            className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-slate-800 opacity-0 shadow-lg transition group-hover:opacity-100 hover:bg-white focus-visible:opacity-100 sm:grid"
          >
            <ChevronRight className="size-6" aria-hidden />
          </button>

          <div className="flex items-center justify-center gap-2 bg-white py-2.5 sm:absolute sm:inset-x-0 sm:bottom-5 sm:bg-transparent sm:py-0">
            <div className="flex items-center gap-1.5 rounded-full bg-slate-900/45 px-3 py-2 backdrop-blur">
              {banners.map((b, i) => (
                <button
                  key={b.image}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ir a ${b.alt}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                />
              ))}
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pausar' : 'Reproducir'}
                className="ml-1 grid size-5 place-items-center text-white/80 hover:text-white"
              >
                {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
