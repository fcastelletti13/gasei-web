import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Handshake, Trophy, Users } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { pages } from '@/lib/data'

const content = pages.quienesSomos

export const metadata: Metadata = {
  title: 'Quienes Somos',
  description: content.lead[0],
  alternates: { canonical: '/quienes-somos/' },
}

const visionIcons = { lider: Trophy, comercializacion: Handshake, equipo: Users } as const

export default function QuienesSomosPage() {
  return (
    <>
      <PageHero
        title={content.title}
        image="/img/headers/quienes-somos.jpg"
        crumbs={[{ label: 'Quienes Somos' }]}
      />

      <div className="container-page mt-12 lg:mt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="text-2xl leading-snug font-bold text-slate-900 md:text-3xl">{content.lead[0]}</p>
            <p className="mt-5 text-lg text-slate-600">{content.lead[1]}</p>
            <div className="mt-8 space-y-4 border-l-4 border-accent-500 pl-6 text-lg">
              {content.body.map((p, i) => (
                <p key={i} className="[&_strong]:text-brand-700" dangerouslySetInnerHTML={{ __html: p }} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8">
            <h2 className="text-xl font-bold">{content.valuesTitle}</h2>
            <ul className="mt-6 space-y-3">
              {content.values.map((v) => (
                <li key={v} className="flex items-center gap-3 font-medium text-slate-800">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Check className="size-4" aria-hidden />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="mt-16 lg:mt-20" aria-labelledby="vision">
          <h2 id="vision" className="text-2xl font-extrabold tracking-tight md:text-3xl">
            {content.visionTitle}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {content.vision.map((v) => {
              const Icon = visionIcons[v.icon as keyof typeof visionIcons] ?? Trophy
              return (
                <li key={v.icon} className="rounded-3xl border border-slate-200 p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <p className="mt-5 text-lg leading-relaxed text-slate-700">{v.text}</p>
                </li>
              )
            })}
          </ul>
        </section>

        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/productos/" className="btn-primary px-6 py-3">
            Ver productos
          </Link>
          <Link href="/contacto/" className="btn-outline px-6 py-3">
            Contactanos
          </Link>
        </div>
      </div>
    </>
  )
}
