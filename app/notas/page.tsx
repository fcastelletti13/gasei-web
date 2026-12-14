import type { Metadata } from 'next'
import NotaCard from '@/components/NotaCard'
import PageHero from '@/components/PageHero'
import { getNotas, urls } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Blog - Notas',
  description: 'Novedades, lanzamientos y notas sobre las marcas que distribuye Gasei.',
  alternates: { canonical: urls.notas() },
}

export default function NotasPage() {
  const [featured, ...rest] = getNotas()

  return (
    <>
      <PageHero title="Notas" subtitle="Novedades y lanzamientos de nuestras marcas." crumbs={[{ label: 'Blog' }]} />
      <div className="container-page mt-10 lg:mt-14">
        {featured && <NotaCard nota={featured} featured />}
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((n) => (
            <li key={n.slug}>
              <NotaCard nota={n} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
