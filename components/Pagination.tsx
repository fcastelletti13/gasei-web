import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { urls } from '@/lib/data'

export default function Pagination({ base, page, total }: { base: string; page: number; total: number }) {
  if (total <= 1) return null
  const pages = Array.from({ length: total }, (_, i) => i + 1)
  const item = 'grid size-10 place-items-center rounded-full text-sm font-semibold transition'

  return (
    <nav aria-label="Paginación" className="mt-12 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={urls.page(base, page - 1)} className={`${item} text-slate-600 hover:bg-slate-100`} aria-label="Página anterior">
          <ChevronLeft className="size-5" aria-hidden />
        </Link>
      ) : (
        <span className={`${item} text-slate-300`} aria-hidden>
          <ChevronLeft className="size-5" />
        </span>
      )}
      {pages.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${item} bg-brand-600 text-white`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={urls.page(base, n)} className={`${item} text-slate-700 hover:bg-slate-100`}>
            {n}
          </Link>
        ),
      )}
      {page < total ? (
        <Link href={urls.page(base, page + 1)} className={`${item} text-slate-600 hover:bg-slate-100`} aria-label="Página siguiente">
          <ChevronRight className="size-5" aria-hidden />
        </Link>
      ) : (
        <span className={`${item} text-slate-300`} aria-hidden>
          <ChevronRight className="size-5" />
        </span>
      )}
    </nav>
  )
}
