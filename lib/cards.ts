import { excerpt, getBrand, getCategory, type Product } from './data'
import type { ProductCardData } from '@/components/ProductCard'
import { normalize } from './normalize'

export function toCard(p: Product): ProductCardData {
  return {
    slug: p.slug,
    name: p.name,
    code: p.code,
    brandName: getBrand(p.brand)?.name ?? p.brand,
    excerpt: excerpt(p.description),
    image: p.images[0],
  }
}

/** Datos para la búsqueda en el navegador: tarjeta + texto donde buscar */
export function toSearchItem(p: Product): ProductCardData & { haystack: string } {
  return {
    ...toCard(p),
    haystack: normalize(
      [p.name, p.code, p.description, getBrand(p.brand)?.name, getCategory(p.brand, p.category)?.name].join(' '),
    ),
  }
}
