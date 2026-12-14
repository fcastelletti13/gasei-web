import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Nota } from '@/lib/data'

export default function NotaCard({ nota, featured = false }: { nota: Nota; featured?: boolean }) {
  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div className={`relative overflow-hidden bg-slate-100 ${featured ? 'aspect-[16/10] md:aspect-auto md:w-3/5' : 'aspect-[360/264]'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={nota.image}
          alt={nota.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-6 md:p-10' : 'p-6'}`}>
        <h3 className={`font-bold leading-snug text-slate-900 ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          <Link href={`/notas/${nota.slug}/`} className="after:absolute after:inset-0 group-hover:text-brand-700">
            {nota.title}
          </Link>
        </h3>
        {nota.summary && <p className="mt-3 line-clamp-3 text-slate-600">{nota.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-600">
          Ver más <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </article>
  )
}
