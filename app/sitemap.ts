import type { MetadataRoute } from 'next'
import { getBrands, getNotas, getProducts, site, urls } from '@/lib/data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/quienes-somos/',
    '/asistencia-tecnica/',
    '/contacto/',
    urls.products(),
    urls.notas(),
    ...getBrands().flatMap((b) => [urls.brand(b.slug), ...b.categories.map((c) => urls.category(b.slug, c.slug))]),
    ...getProducts().map((p) => urls.product(p.slug)),
    ...getNotas().map((n) => urls.nota(n.slug)),
  ]
  return paths.map((p) => ({ url: `${site.url}${p}` }))
}
