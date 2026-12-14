import Link from 'next/link'
import { ArrowLeft, ArrowRight, MessageSquareText } from 'lucide-react'
import {
  getAdjacentProducts,
  getBrand,
  getCategory,
  getRelatedProducts,
  type Product,
  urls,
} from '@/lib/data'
import { toCard } from '@/lib/cards'
import Breadcrumbs from './Breadcrumbs'
import ProductCard from './ProductCard'
import ProductGallery from './ProductGallery'
import ProductTabs from './ProductTabs'
import ShareButtons from './ShareButtons'

export default function ProductDetail({ product }: { product: Product }) {
  const brand = getBrand(product.brand)!
  const category = getCategory(product.brand, product.category)!
  const related = getRelatedProducts(product)
  const { prev, next } = getAdjacentProducts(product)
  const path = urls.product(product.slug)

  return (
    <>
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4">
          <Breadcrumbs
            items={[
              { label: 'Productos', href: urls.products() },
              { label: brand.name, href: urls.brand(brand.slug) },
              { label: category.name, href: urls.category(brand.slug, category.slug) },
              { label: product.name },
            ]}
          />
          <nav aria-label="Productos de la misma categoría" className="flex gap-2 text-sm font-semibold">
            {prev && (
              <Link
                href={urls.product(prev.slug)}
                title={prev.name}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-slate-600 hover:bg-white hover:text-brand-700"
              >
                <ArrowLeft className="size-4" aria-hidden /> Anterior
              </Link>
            )}
            {next && (
              <Link
                href={urls.product(next.slug)}
                title={next.name}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-slate-600 hover:bg-white hover:text-brand-700"
              >
                Siguiente <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </nav>
        </div>
      </div>

      <article className="container-page mt-8 lg:mt-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />

          <div className="lg:pt-4">
            <div className="flex flex-wrap gap-2">
              <Link
                href={urls.brand(brand.slug)}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase hover:bg-brand-100"
              >
                {brand.name}
              </Link>
              <Link
                href={urls.category(brand.slug, category.slug)}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                {category.name}
              </Link>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">{product.name}</h1>
            <p className="mt-3 text-sm text-slate-500">
              Código: <span className="font-mono font-semibold text-slate-700">{product.code}</span>
            </p>
            <p className="mt-6 text-lg leading-relaxed whitespace-pre-line text-slate-700">{product.description}</p>

            <div className="no-print mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contacto/?producto=${encodeURIComponent(`${product.name} (${product.code})`)}`}
                className="btn-primary px-6 py-3 text-base"
              >
                <MessageSquareText className="size-5" aria-hidden /> Consultar por este producto
              </Link>
              <Link href={urls.category(brand.slug, category.slug)} className="btn-outline px-6 py-3 text-base">
                Ver más {category.name.toLowerCase()}
              </Link>
            </div>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <ShareButtons title={product.name} path={path} />
            </div>
          </div>
        </div>

        <div className="mt-14 max-w-4xl">
          <ProductTabs
            tabs={[
              { id: 'caracteristicas', label: 'Características', html: product.features },
              { id: 'especificaciones', label: 'Especificaciones', html: product.specs },
            ]}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-page mt-20 no-print" aria-labelledby="relacionados">
          <h2 id="relacionados" className="text-2xl font-bold tracking-tight">
            Otros productos relacionados
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={toCard(p)} compact />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
