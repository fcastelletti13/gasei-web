'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const count = images.length

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count])

  useEffect(() => {
    if (!zoom) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoom, go])

  if (count === 0) return <div className="aspect-square rounded-3xl bg-slate-100" />

  const arrows = (light = false) =>
    count > 1 && (
      <>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Imagen anterior"
          className={`absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full shadow transition ${
            light ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Imagen siguiente"
          className={`absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full shadow transition ${
            light ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </>
    )

  return (
    <div>
      <div className="group relative aspect-square overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={images[index]}
          src={images[index]}
          alt={`${name} - imagen ${index + 1} de ${count}`}
          className="absolute inset-0 size-full cursor-zoom-in object-contain p-8 mix-blend-multiply"
          onClick={() => setZoom(true)}
        />
        <button
          type="button"
          onClick={() => setZoom(true)}
          aria-label="Ver imagen ampliada"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white"
        >
          <Expand className="size-4" aria-hidden />
        </button>
        {arrows()}
      </div>

      {count > 1 && (
        <ul className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver imagen ${i + 1}`}
                aria-current={i === index}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 bg-white transition ${
                  i === index ? 'border-brand-600' : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-contain p-1.5 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-4"
          onClick={(e) => e.target === e.currentTarget && setZoom(false)}
        >
          <div className="flex items-center justify-between text-white">
            <p className="text-sm font-medium">
              {name} · {index + 1}/{count}
            </p>
            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label="Cerrar"
              className="grid size-11 place-items-center rounded-full hover:bg-white/10"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && setZoom(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[index]}
              alt={`${name} - imagen ${index + 1}`}
              className="absolute inset-0 m-auto max-h-full max-w-full rounded-xl bg-white object-contain"
            />
            {arrows(true)}
          </div>
        </div>
      )}
    </div>
  )
}
