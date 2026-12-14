import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { getBrands, getNotas, site, urls } from '@/lib/data'

export default function Footer() {
  const notas = getNotas().slice(0, 3)
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 bg-brand-950 text-brand-100">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Empresa y contacto */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-gasei-blanco.svg" alt="Gasei" width={64} height={62} className="h-14 w-auto" />
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
              <span>
                {site.name}
                <br />
                {site.address.street}
                <br />
                {site.address.city} - {site.address.postalCode}
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
              <a href={`tel:${site.phoneHref}`} className="hover:text-white">
                Tel: {site.phone}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </address>
        </div>

        {/* Sobre nosotros */}
        <div>
          <h2 className="text-sm font-bold tracking-widest text-white uppercase">Sobre nosotros</h2>
          <p className="mt-4 text-sm leading-relaxed">{site.about}</p>
          <p className="mt-5 text-sm leading-relaxed">
            <strong className="text-white">{site.cv.title}</strong>
            <br />
            {site.cv.text}{' '}
            <a href={`mailto:${site.hrEmail}`} className="font-semibold text-accent-400 hover:text-white">
              {site.hrEmail}
            </a>
          </p>
        </div>

        {/* Marcas */}
        <div>
          <h2 className="text-sm font-bold tracking-widest text-white uppercase">Productos</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {getBrands().map((b) => (
              <li key={b.slug}>
                <Link href={urls.brand(b.slug)} className="hover:text-white">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Blog */}
        <div>
          <h2 className="text-sm font-bold tracking-widest text-white uppercase">Nuestro Blog</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {notas.map((n) => (
              <li key={n.slug}>
                <Link href={urls.nota(n.slug)} className="line-clamp-2 hover:text-white">
                  {n.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={urls.notas()}
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-400 hover:text-white"
          >
            Entrar al Blog de Gasei <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-brand-200/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {year} {site.name} Todos los derechos reservados.
          </p>
          <nav aria-label="Pie de página" className="flex gap-4">
            <Link href="/quienes-somos/" className="hover:text-white">
              Quienes Somos
            </Link>
            <Link href="/asistencia-tecnica/" className="hover:text-white">
              Asistencia Técnica
            </Link>
            <Link href="/contacto/" className="hover:text-white">
              Contacto
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
