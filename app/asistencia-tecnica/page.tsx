import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, MessageSquareText, Phone } from 'lucide-react'
import PageHero from '@/components/PageHero'
import PrintButton from '@/components/PrintButton'
import { pages, site } from '@/lib/data'

const content = pages.asistenciaTecnica

export const metadata: Metadata = {
  title: 'Asistencia Técnica',
  description: `${content.text} ${site.email}`,
  alternates: { canonical: '/asistencia-tecnica/' },
}

export default function AsistenciaTecnicaPage() {
  return (
    <>
      <PageHero title={content.title} image="/img/headers/asistencia-tecnica.jpg" crumbs={[{ label: 'Asistencia Técnica' }]} />

      <div className="container-page mt-12 lg:mt-16">
        <div className="max-w-3xl">
          <p className="text-2xl leading-snug font-bold text-slate-900 md:text-3xl">
            {content.text}{' '}
            <a href={`mailto:${site.email}`} className="text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-600">
              {site.email}
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent('Consulta de asistencia técnica')}`}
            className="group rounded-3xl border border-slate-200 p-7 transition hover:border-brand-300 hover:shadow-lg"
          >
            <Mail className="size-7 text-brand-600" aria-hidden />
            <p className="mt-4 font-bold text-slate-900">Enviar por email</p>
            <p className="mt-1 text-sm text-slate-500">{site.email}</p>
          </a>
          <Link
            href={`/contacto/?motivo=${encodeURIComponent('Asistencia técnica')}`}
            className="group rounded-3xl border border-slate-200 p-7 transition hover:border-brand-300 hover:shadow-lg"
          >
            <MessageSquareText className="size-7 text-brand-600" aria-hidden />
            <p className="mt-4 font-bold text-slate-900">Formulario de contacto</p>
            <p className="mt-1 text-sm text-slate-500">Completá tus datos y la consulta</p>
          </Link>
          <a
            href={`tel:${site.phoneHref}`}
            className="group rounded-3xl border border-slate-200 p-7 transition hover:border-brand-300 hover:shadow-lg"
          >
            <Phone className="size-7 text-brand-600" aria-hidden />
            <p className="mt-4 font-bold text-slate-900">Teléfono</p>
            <p className="mt-1 text-sm text-slate-500">{site.phone}</p>
          </a>
        </div>

        <div className="no-print mt-8">
          <PrintButton className="text-sm font-semibold text-slate-500 hover:text-brand-700">Imprimir esta página</PrintButton>
        </div>
      </div>
    </>
  )
}
