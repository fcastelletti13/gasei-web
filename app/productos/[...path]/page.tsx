/**
 * Todas las URLs bajo /productos/ (mismo esquema que el sitio original):
 *
 *   /productos/<producto>/                    ficha de producto
 *   /productos/page2/                         listado general, página 2
 *   /productos/<marca>/                       productos de una marca
 *   /productos/<marca>/page2/                 ... página 2
 *   /productos/<marca>/<categoria>/           productos de una categoría
 *   /productos/<marca>/<categoria>/page2/     ... página 2
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import ProductCatalog from '@/components/ProductCatalog'
import ProductDetail from '@/components/ProductDetail'
import RedirectTo from '@/components/RedirectTo'
import {
  getBrand,
  getBrands,
  getCategory,
  getProduct,
  getProducts,
  LEGACY_PAGE_SIZE,
  legacyToPage,
  pageCount,
  parsePageSegment,
  type Brand,
  type Category,
  type Product,
  urls,
} from '@/lib/data'

type Resolved =
  | { kind: 'product'; product: Product }
  | { kind: 'all'; page: number }
  | { kind: 'brand'; brand: Brand; page: number }
  | { kind: 'category'; brand: Brand; category: Category; page: number }
  /** URL de paginación del sitio viejo que ya no existe: redirige a la página equivalente */
  | { kind: 'legacy'; to: string }

function validPage(page: number | null, total: number): page is number {
  return page !== null && page >= 2 && page <= pageCount(total)
}

function legacyPage(page: number | null, total: number, base: string): Resolved | null {
  if (page === null || page < 2 || page <= pageCount(total) || page > pageCount(total, LEGACY_PAGE_SIZE)) return null
  return { kind: 'legacy', to: urls.page(base, legacyToPage(page)) }
}

function resolve(path: string[]): Resolved | null {
  const [a, b, c] = path
  if (path.length === 1) {
    const product = getProduct(a)
    if (product) return { kind: 'product', product }
    const brand = getBrand(a)
    if (brand) return { kind: 'brand', brand, page: 1 }
    const page = parsePageSegment(a)
    if (validPage(page, getProducts().length)) return { kind: 'all', page }
    return legacyPage(page, getProducts().length, urls.products())
  }
  const brand = getBrand(a)
  if (!brand) return null
  if (path.length === 2) {
    const category = getCategory(a, b)
    if (category) return { kind: 'category', brand, category, page: 1 }
    const page = parsePageSegment(b)
    if (validPage(page, getProducts({ brand: a }).length)) return { kind: 'brand', brand, page }
    return legacyPage(page, getProducts({ brand: a }).length, urls.brand(a))
  }
  if (path.length === 3) {
    const category = getCategory(a, b)
    const page = parsePageSegment(c)
    if (category && validPage(page, getProducts({ brand: a, category: b }).length))
      return { kind: 'category', brand, category, page }
    if (category) return legacyPage(page, getProducts({ brand: a, category: b }).length, urls.category(a, b))
  }
  return null
}

export const dynamicParams = false

export function generateStaticParams(): { path: string[] }[] {
  const params: string[][] = []
  // Incluye las páginas del esquema viejo (de a 6) para que esas URLs sigan funcionando
  const pagesOf = (total: number) =>
    Array.from({ length: Math.max(pageCount(total), pageCount(total, LEGACY_PAGE_SIZE)) - 1 }, (_, i) => `page${i + 2}`)

  getProducts().forEach((p) => params.push([p.slug]))
  pagesOf(getProducts().length).forEach((pg) => params.push([pg]))
  getBrands().forEach((b) => {
    params.push([b.slug])
    pagesOf(getProducts({ brand: b.slug }).length).forEach((pg) => params.push([b.slug, pg]))
    b.categories.forEach((c) => {
      params.push([b.slug, c.slug])
      pagesOf(getProducts({ brand: b.slug, category: c.slug }).length).forEach((pg) => params.push([b.slug, c.slug, pg]))
    })
  })
  return params.map((path) => ({ path }))
}

export async function generateMetadata({ params }: PageProps<'/productos/[...path]'>): Promise<Metadata> {
  const r = resolve((await params).path)
  if (!r) return {}
  if (r.kind === 'legacy') return { robots: { index: false }, alternates: { canonical: r.to } }
  const pageSuffix = 'page' in r && r.page > 1 ? ` - Página ${r.page}` : ''
  switch (r.kind) {
    case 'product':
      return {
        title: r.product.name,
        description: r.product.description.slice(0, 160),
        alternates: { canonical: urls.product(r.product.slug) },
        openGraph: { title: r.product.name, description: r.product.description.slice(0, 160), images: r.product.images.slice(0, 1) },
      }
    case 'all':
      return { title: `Productos${pageSuffix}`, alternates: { canonical: urls.page(urls.products(), r.page) } }
    case 'brand':
      return {
        title: `${r.brand.name}${pageSuffix}`,
        description: `Productos ${r.brand.name}: ${r.brand.categories.map((c) => c.name).join(', ')}.`,
        alternates: { canonical: urls.page(urls.brand(r.brand.slug), r.page) },
      }
    case 'category':
      return {
        title: `${r.category.name} ${r.brand.name}${pageSuffix}`,
        description: `${r.category.name} ${r.brand.name} - Gasei, distribuidor oficial.`,
        alternates: { canonical: urls.page(urls.category(r.brand.slug, r.category.slug), r.page) },
      }
  }
}

export default async function ProductosPathPage({ params }: PageProps<'/productos/[...path]'>) {
  const r = resolve((await params).path)
  if (!r) notFound()
  if (r.kind === 'legacy') return <RedirectTo to={r.to} />

  if (r.kind === 'product') return <ProductDetail product={r.product} />

  if (r.kind === 'all') {
    return (
      <>
        <PageHero title="Productos" crumbs={[{ label: 'Productos' }]} />
        <ProductCatalog products={getProducts()} page={r.page} base={urls.products()} />
      </>
    )
  }

  if (r.kind === 'brand') {
    return (
      <>
        <PageHero
          title={r.brand.name}
          subtitle={r.brand.categories.map((c) => c.name).join(' · ')}
          crumbs={[{ label: 'Productos', href: urls.products() }, { label: r.brand.name }]}
        />
        <ProductCatalog
          products={getProducts({ brand: r.brand.slug })}
          page={r.page}
          base={urls.brand(r.brand.slug)}
          brand={r.brand}
        />
      </>
    )
  }

  return (
    <>
      <PageHero
        title={`${r.category.name} ${r.brand.name}`}
        crumbs={[
          { label: 'Productos', href: urls.products() },
          { label: r.brand.name, href: urls.brand(r.brand.slug) },
          { label: r.category.name },
        ]}
      />
      <ProductCatalog
        products={getProducts({ brand: r.brand.slug, category: r.category.slug })}
        page={r.page}
        base={urls.category(r.brand.slug, r.category.slug)}
        brand={r.brand}
        activeCategory={r.category.slug}
      />
    </>
  )
}
