import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export type ProductCardData = {
  slug: string
  name: string
  code: string
  brandName: string
  excerpt: string
  image?: string
}

export default function ProductCard({ product, compact = false }: { product: ProductCardData; compact?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5">
      <div className="relative aspect-square border-b border-slate-100 bg-white">
        {product.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-contain p-6 mix-blend-multiply transition duration-300 group-hover:scale-105"
          />
        )}
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-brand-700 uppercase shadow-sm">
          {product.brandName}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className={`font-bold leading-snug text-slate-900 ${compact ? 'line-clamp-2 text-sm' : 'text-base'}`}>
          <Link href={`/productos/${product.slug}/`} className="after:absolute after:inset-0 group-hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-xs text-slate-500">{product.code}</p>
        {!compact && <p className="mt-3 line-clamp-3 text-sm text-slate-600">{product.excerpt}</p>}
        {!compact && (
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-600">
            Ver detalle <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        )}
      </div>
    </article>
  )
}
