import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ShareButtons from '@/components/ShareButtons'
import { getNota, getNotas, urls } from '@/lib/data'

export const dynamicParams = false

export function generateStaticParams() {
  return getNotas().map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: PageProps<'/notas/[slug]'>): Promise<Metadata> {
  const nota = getNota((await params).slug)
  if (!nota) return {}
  return {
    title: nota.title,
    description: nota.summary,
    alternates: { canonical: urls.nota(nota.slug) },
    openGraph: { type: 'article', title: nota.title, description: nota.summary, images: [nota.image] },
  }
}

export default async function NotaPage({ params }: PageProps<'/notas/[slug]'>) {
  const nota = getNota((await params).slug)
  if (!nota) notFound()
  const others = getNotas().filter((n) => n.slug !== nota.slug)

  return (
    <>
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container-page py-4">
          <Breadcrumbs items={[{ label: 'Blog', href: urls.notas() }, { label: nota.title }]} />
        </div>
      </div>

      <div className="container-page mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_320px]">
        <article>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{nota.title}</h1>
          {nota.summary && <p className="mt-4 text-lg text-slate-600">{nota.summary}</p>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={nota.image} alt={nota.title} className="mt-8 w-full rounded-3xl border border-slate-200" />
          <div className="rich mt-8 text-lg" dangerouslySetInnerHTML={{ __html: nota.body }} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <ShareButtons title={nota.title} path={urls.nota(nota.slug)} />
            <Link href={urls.notas()} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800">
              <ArrowLeft className="size-4" aria-hidden /> Volver al blog
            </Link>
          </div>
        </article>

        <aside className="no-print lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white">
            <h2 className="border-b border-slate-200 px-5 py-4 text-sm font-bold tracking-widest text-slate-500 uppercase">
              Otras notas
            </h2>
            <ul className="divide-y divide-slate-100">
              {others.map((n) => (
                <li key={n.slug}>
                  <Link href={urls.nota(n.slug)} className="group flex items-center gap-3 px-5 py-3 hover:bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={n.image} alt="" loading="lazy" className="size-14 shrink-0 rounded-lg object-cover" />
                    <span className="line-clamp-2 text-sm font-medium text-slate-700 group-hover:text-brand-700">{n.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
