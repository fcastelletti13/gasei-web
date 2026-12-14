'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { SearchX } from 'lucide-react'
import ProductCard, { type ProductCardData } from './ProductCard'
import { normalize } from '@/lib/normalize'

type Item = ProductCardData & { haystack: string }

/**
 * Si la URL trae ?keyword=..., muestra los resultados de la búsqueda (hecha en el
 * navegador, porque el sitio es estático). Si no, muestra el listado normal.
 */
export default function ProductSearch({ items, children }: { items: Item[]; children: React.ReactNode }) {
  const keyword = (useSearchParams().get('keyword') ?? '').trim()
  if (!keyword) return <>{children}</>

  const terms = normalize(keyword).split(/\s+/).filter(Boolean)
  const results = items.filter((it) => terms.every((t) => it.haystack.includes(t)))

  return (
    <section aria-live="polite">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm text-slate-500">
          {results.length} resultado{results.length === 1 ? '' : 's'} para{' '}
          <strong className="text-slate-900">“{keyword}”</strong>
        </p>
        <Link href="/productos/" className="text-sm font-semibold text-brand-600 hover:text-brand-800">
          Limpiar búsqueda
        </Link>
      </div>
      {results.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <SearchX className="mx-auto size-10 text-slate-400" aria-hidden />
          <p className="mt-4 font-semibold text-slate-900">No encontramos productos para tu búsqueda.</p>
          <p className="mt-1 text-sm text-slate-500">Probá con otras palabras o elegí una marca del listado.</p>
        </div>
      )}
    </section>
  )
}
