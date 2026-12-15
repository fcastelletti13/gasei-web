import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { countProducts, getBrands, site } from '@/lib/data'
import MainNav, { type NavBrand } from './MainNav'
import { WhatsAppIcon } from './SocialIcons'

export default function Header() {
  const brands: NavBrand[] = getBrands().map((b) => ({
    slug: b.slug,
    name: b.name,
    categories: b.categories.map((c) => ({ ...c, count: countProducts(b.slug, c.slug) })),
  }))

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white">
      {/* Barra superior de contacto */}
      <div className="hidden bg-brand-900 text-brand-100 md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p className="hidden truncate lg:block">{site.about.split(' distribuyendo')[0]}</p>
          <div className="ml-auto flex items-center gap-5 whitespace-nowrap">
            <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" aria-hidden /> {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <WhatsAppIcon className="size-3.5" aria-hidden /> {site.whatsapp}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5" aria-hidden /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page flex h-16 items-center gap-6 lg:h-20">
        <Link href="/" className="shrink-0" aria-label="Gasei - Inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-gasei.svg" alt="Gasei" width={64} height={62} className="h-10 w-auto lg:h-12" />
        </Link>
        <MainNav brands={brands} />
      </div>
    </header>
  )
}
