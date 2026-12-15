import type { Metadata } from 'next'
import { Suspense } from 'react'
import PageHero from '@/components/PageHero'
import ProductCatalog, { CatalogGrid } from '@/components/ProductCatalog'
import ProductSearch from '@/components/ProductSearch'
import { getProducts, urls } from '@/lib/data'
import { toSearchItem } from '@/lib/cards'

export const metadata: Metadata = {
  title: 'Productos',
  description: 'Catálogo de productos Gasei: Case Logic, EZVIZ, Honor, Lexar, Motorola, Pure Gear, Thule, Toshiba y Unnic.',
  alternates: { canonical: urls.products() },
}

export default function ProductosPage() {
  const products = getProducts()
  const grid = <CatalogGrid products={products} page={1} base={urls.products()} />

  return (
    <>
      <PageHero title="Productos" crumbs={[{ label: 'Productos' }]} />
      <ProductCatalog products={products} page={1} base={urls.products()}>
        {/* El listado se genera estático; si la URL trae ?keyword= se muestran los resultados de la búsqueda */}
        <Suspense fallback={grid}>
          <ProductSearch items={products.map(toSearchItem)}>{grid}</ProductSearch>
        </Suspense>
      </ProductCatalog>
    </>
  )
}
