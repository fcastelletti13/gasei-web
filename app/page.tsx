import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroCarousel from '@/components/HeroCarousel'
import NotaCard from '@/components/NotaCard'
import { countProducts, getBanners, getBrands, getNotas, pages, site, urls } from '@/lib/data'

export default function HomePage() {
  const notas = getNotas().slice(0, 3)
  const brands = getBrands()

  return (
    <>
      <div className="container-page pt-6 sm:pt-8">
        <HeroCarousel banners={getBanners()} />
      </div>

      {/* Marcas */}
      <section className="container-page mt-16 sm:mt-20" aria-labelledby="marcas">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-accent-600 uppercase">Distribuidor oficial</p>
            <h2 id="marcas" className="mt-2 text-3xl font-extrabold tracking-tight">
              Nuestras marcas
            </h2>
          </div>
          <Link href={urls.products()} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-800">
            Ver todos los productos <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link
                href={urls.brand(b.slug)}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5 sm:p-6"
              >
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-brand-700 sm:text-2xl">
                  {b.name}
                </span>
                <span className="mt-2 line-clamp-2 text-sm text-slate-500">{b.categories.map((c) => c.name).join(' · ')}</span>
                <span className="mt-auto flex items-center justify-between pt-5 text-sm font-semibold text-brand-600">
                  {countProducts(b.slug)} productos
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Novedades */}
      <section className="container-page mt-20 sm:mt-24" aria-labelledby="novedades">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-accent-600 uppercase">Blog</p>
            <h2 id="novedades" className="mt-2 text-3xl font-extrabold tracking-tight">
              Novedades
            </h2>
          </div>
          <Link href={urls.notas()} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-800">
            Ver todas las novedades <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {notas.map((n) => (
            <li key={n.slug}>
              <NotaCard nota={n} />
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre nosotros */}
      <section className="container-page mt-20 sm:mt-24">
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-700 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,var(--color-brand-400),transparent_45%),linear-gradient(120deg,var(--color-brand-800),var(--color-brand-600))]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo-gasei-blanco.svg"
            alt=""
            aria-hidden
            className="absolute -right-10 -bottom-16 -z-10 hidden h-80 w-auto opacity-10 md:block"
          />
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-accent-400 uppercase">Quienes somos</p>
            <p className="mt-4 text-2xl leading-snug font-bold text-white sm:text-3xl">{site.about}</p>
            <p className="mt-4 text-brand-100">{pages.quienesSomos.lead[1]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quienes-somos/" className="btn-light px-6 py-3">
                Conocé más
              </Link>
              <Link href="/contacto/" className="btn border border-white/30 px-6 py-3 text-white hover:bg-white/10">
                Contactanos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
