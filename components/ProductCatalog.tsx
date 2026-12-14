import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { countProducts, getBrands, PAGE_SIZE, type Brand, type Product, paginate, pageCount, urls } from '@/lib/data'
import { toCard } from '@/lib/cards'
import ProductCard from './ProductCard'
import Pagination from './Pagination'
import SearchBox from './SearchBox'

type Props = {
  products: Product[]
  page: number
  /** URL base del listado para armar la paginación */
  base: string
  brand?: Brand
  activeCategory?: string
  /** Contenido alternativo para la grilla (ej. resultados de búsqueda) */
  children?: React.ReactNode
}

/** Grilla paginada de productos */
export function CatalogGrid({ products, page, base }: { products: Product[]; page: number; base: string }) {
  const total = pageCount(products.length)
  const items = paginate(products, page)
  const from = (page - 1) * PAGE_SIZE + 1
  const to = from + items.length - 1
  return (
    <>
      <p className="mb-5 text-sm text-slate-500">
        {products.length === 0
          ? 'No hay productos en esta sección.'
          : `Mostrando ${from}–${to} de ${products.length} producto${products.length === 1 ? '' : 's'}`}
      </p>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}>
            <ProductCard product={toCard(p)} />
          </li>
        ))}
      </ul>
      <Pagination base={base} page={page} total={total} />
    </>
  )
}

/** Listado de productos con barra lateral de marcas / categorías */
export default function ProductCatalog({ products, page, base, brand, activeCategory, children }: Props) {
  const nav = brand
    ? {
        title: brand.name,
        links: [
          { href: urls.brand(brand.slug), label: 'Todos', count: countProducts(brand.slug), active: !activeCategory },
          ...brand.categories.map((c) => ({
            href: urls.category(brand.slug, c.slug),
            label: c.name,
            count: countProducts(brand.slug, c.slug),
            active: c.slug === activeCategory,
          })),
        ],
      }
    : {
        title: 'Seleccione una marca',
        links: getBrands().map((b) => ({ href: urls.brand(b.slug), label: b.name, count: countProducts(b.slug), active: false })),
      }

  return (
    <div className="container-page mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      <aside className="min-w-0 lg:sticky lg:top-32 lg:self-start">
        <SearchBox id="keyword-sidebar" className="hidden lg:block" />
        <h2 className="mt-0 text-xs font-bold tracking-widest text-slate-500 uppercase lg:mt-8">{nav.title}</h2>
        <ul className="scrollbar-none -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
          {nav.links.map((l) => (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={l.active ? 'page' : undefined}
                className={`flex items-center justify-between gap-3 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition lg:rounded-xl lg:border-transparent ${
                  l.active
                    ? 'border-brand-600 bg-brand-600 text-white lg:bg-brand-50 lg:text-brand-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-brand-700'
                }`}
              >
                {l.label}
                <span className={`text-xs ${l.active ? 'opacity-80' : 'text-slate-400'}`}>{l.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        {brand && (
          <Link
            href={urls.products()}
            className="mt-4 hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800 lg:inline-flex"
          >
            <ArrowLeft className="size-4" aria-hidden /> Todas las marcas
          </Link>
        )}
      </aside>

      <div className="min-w-0">{children ?? <CatalogGrid products={products} page={page} base={base} />}</div>
    </div>
  )
}
