/**
 * Capa de acceso a datos.
 *
 * Todo el contenido del sitio vive en /data/*.json. Las páginas nunca leen los
 * JSON directamente: siempre pasan por estas funciones. Si más adelante se
 * conecta un CMS o una API, solo hay que reemplazar la implementación de este
 * archivo y el resto del sitio sigue funcionando igual.
 */
import brandsJson from '@/data/brands.json'
import productsJson from '@/data/products.json'
import notasJson from '@/data/notas.json'
import bannersJson from '@/data/banners.json'
import siteJson from '@/data/site.json'
import pagesJson from '@/data/pages.json'

export type Category = { slug: string; name: string }
export type Brand = { slug: string; name: string; categories: Category[] }

export type Product = {
  slug: string
  name: string
  /** Código / modelo interno (ej. MTR032156/57/58) */
  code: string
  /** slug de la marca (brands.json) */
  brand: string
  /** slug de la categoría dentro de la marca */
  category: string
  /** Descripción corta (texto plano) */
  description: string
  /** Rutas de imágenes dentro de /public */
  images: string[]
  /** HTML de la pestaña "Características" */
  features: string
  /** HTML de la pestaña "Especificaciones" */
  specs: string
  /** slugs de productos relacionados */
  related: string[]
}

export type Nota = {
  slug: string
  title: string
  summary: string
  image: string
  /** HTML del cuerpo de la nota */
  body: string
}

export type Banner = { image: string; alt: string; href: string }

export const site = siteJson
export const pages = pagesJson

/** Cantidad de productos por página en los listados */
export const PAGE_SIZE = 12
/** El sitio original paginaba de a 6: sus URLs viejas (/productos/page8) redirigen a la página equivalente */
export const LEGACY_PAGE_SIZE = 6

const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true })

const brands: Brand[] = brandsJson
const products: Product[] = [...(productsJson as Product[])].sort((a, b) => collator.compare(a.name, b.name))
const notas: Nota[] = notasJson
const banners: Banner[] = bannersJson

export function getBrands(): Brand[] {
  return brands
}

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}

export function getCategory(brandSlug: string, categorySlug: string): Category | undefined {
  return getBrand(brandSlug)?.categories.find((c) => c.slug === categorySlug)
}

/** Productos ordenados alfabéticamente (como el sitio original) */
export function getProducts(filter?: { brand?: string; category?: string }): Product[] {
  return products.filter(
    (p) => (!filter?.brand || p.brand === filter.brand) && (!filter?.category || p.category === filter.category),
  )
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product): Product[] {
  return product.related.map(getProduct).filter((p): p is Product => Boolean(p))
}

/** Producto anterior y siguiente dentro de la misma categoría */
export function getAdjacentProducts(product: Product): { prev?: Product; next?: Product } {
  const list = getProducts({ brand: product.brand, category: product.category })
  const i = list.findIndex((p) => p.slug === product.slug)
  return { prev: i > 0 ? list[i - 1] : undefined, next: i < list.length - 1 ? list[i + 1] : undefined }
}

export function countProducts(brand: string, category?: string): number {
  return getProducts({ brand, category }).length
}

/** Notas ordenadas de la más nueva a la más vieja */
export function getNotas(): Nota[] {
  return notas
}

export function getNota(slug: string): Nota | undefined {
  return notas.find((n) => n.slug === slug)
}

export function getBanners(): Banner[] {
  return banners
}

/* ---------------------------- URLs ---------------------------- */

export const urls = {
  products: () => '/productos/',
  brand: (brand: string) => `/productos/${brand}/`,
  category: (brand: string, category: string) => `/productos/${brand}/${category}/`,
  product: (slug: string) => `/productos/${slug}/`,
  notas: () => '/notas/',
  nota: (slug: string) => `/notas/${slug}/`,
  /** Paginación con el mismo formato del sitio original: /productos/page2/ */
  page: (base: string, page: number) => (page <= 1 ? base : `${base}page${page}/`),
}

export function pageCount(total: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size))
}

/** Página actual que contiene los productos de una página vieja (de a 6) */
export function legacyToPage(legacyPage: number): number {
  return Math.ceil(((legacyPage - 1) * LEGACY_PAGE_SIZE + 1) / PAGE_SIZE)
}

export function paginate<T>(items: T[], page: number): T[] {
  return items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
}

/** "page3" -> 3 ; cualquier otra cosa -> null */
export function parsePageSegment(segment: string | undefined): number | null {
  const m = segment?.match(/^page(\d+)$/)
  return m ? Number(m[1]) : null
}

/** Recorta un texto en el límite de palabra más cercano, como los listados originales */
export function excerpt(text: string, max = 130): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '') + '…'
}
