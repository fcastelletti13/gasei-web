'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import SearchBox from './SearchBox'

export type NavBrand = {
  slug: string
  name: string
  categories: { slug: string; name: string; count: number }[]
}

const links = [
  { href: '/quienes-somos/', label: 'Quienes Somos' },
  { href: '/asistencia-tecnica/', label: 'Asistencia Técnica' },
  { href: '/productos/', label: 'Productos', mega: true },
  { href: '/notas/', label: 'Blog', match: ['/notas/', '/blog/'] },
  { href: '/contacto/', label: 'Contacto' },
]

export default function MainNav({ brands }: { brands: NavBrand[] }) {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openBrand, setOpenBrand] = useState<string | null>(null)
  const megaRef = useRef<HTMLLIElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Cerrar menús al navegar
  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Escape y click afuera
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  // Bloquear el scroll del body con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isActive = (l: (typeof links)[number]) =>
    (l.match ?? [l.href]).some((m) => pathname === m || pathname.startsWith(m))

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150)
  }

  return (
    <>
      {/* -------- Escritorio -------- */}
      <nav aria-label="Principal" className="hidden flex-1 items-center justify-between gap-6 lg:flex">
        <ul className="flex items-center gap-1">
          {links.map((l) =>
            l.mega ? (
              <li key={l.href} ref={megaRef} onMouseEnter={openMega} onMouseLeave={scheduleClose} className="static">
                <button
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="mega-productos"
                  onClick={() => setMegaOpen((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                    isActive(l) || megaOpen ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:text-brand-700'
                  }`}
                >
                  {l.label}
                  <ChevronDown className={`size-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <div
                  id="mega-productos"
                  hidden={!megaOpen}
                  className="absolute inset-x-0 top-full border-t border-slate-200 bg-white shadow-2xl shadow-slate-900/10"
                >
                  <div className="container-page grid grid-cols-4 gap-x-8 gap-y-6 py-8">
                    {brands.map((b) => (
                      <div key={b.slug}>
                        <Link
                          href={`/productos/${b.slug}/`}
                          className="text-sm font-bold tracking-wide text-slate-900 uppercase hover:text-brand-600"
                        >
                          {b.name}
                        </Link>
                        <ul className="mt-2 space-y-1">
                          {b.categories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/productos/${b.slug}/${c.slug}/`}
                                className="flex items-center justify-between rounded-md py-1 text-sm text-slate-600 hover:text-brand-600"
                              >
                                {c.name}
                                <span className="text-xs text-slate-400">{c.count}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 bg-slate-50">
                    <div className="container-page flex items-center justify-between py-3 text-sm">
                      <span className="text-slate-500">Distribuidor oficial de {brands.length} marcas</span>
                      <Link href="/productos/" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-800">
                        Ver todos los productos <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l) ? 'page' : undefined}
                  className={`inline-flex rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                    isActive(l) ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:text-brand-700'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <SearchBox id="keyword-desktop" className="w-64 xl:w-72" />
      </nav>

      {/* -------- Móvil -------- */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="ml-auto grid size-11 place-items-center rounded-full text-slate-800 hover:bg-slate-100 lg:hidden"
        aria-label="Abrir menú"
        aria-expanded={mobileOpen}
        aria-controls="menu-movil"
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <div
        id="menu-movil"
        className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 lg:hidden ${
          mobileOpen ? 'visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-slate-950/40 transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className={`absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <span className="text-sm font-semibold tracking-wide text-slate-500 uppercase">Menú</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="grid size-10 place-items-center rounded-full hover:bg-slate-100"
              aria-label="Cerrar menú"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <SearchBox id="keyword-mobile" />
            <ul className="mt-5 divide-y divide-slate-100">
              {links.map((l) =>
                l.mega ? (
                  <li key={l.href} className="py-1">
                    <Link href="/productos/" className="block py-3 text-base font-semibold text-slate-900">
                      Productos
                    </Link>
                    <ul className="mb-2 space-y-1 border-l-2 border-brand-100 pl-3">
                      {brands.map((b) => (
                        <li key={b.slug}>
                          <button
                            type="button"
                            onClick={() => setOpenBrand(openBrand === b.slug ? null : b.slug)}
                            aria-expanded={openBrand === b.slug}
                            className="flex w-full items-center justify-between py-2 text-left text-[15px] font-medium text-slate-700"
                          >
                            {b.name}
                            <ChevronDown
                              className={`size-4 text-slate-400 transition-transform ${openBrand === b.slug ? 'rotate-180' : ''}`}
                              aria-hidden
                            />
                          </button>
                          {openBrand === b.slug && (
                            <ul className="mb-2 space-y-1 pl-3">
                              <li>
                                <Link href={`/productos/${b.slug}/`} className="block py-1.5 text-sm font-semibold text-brand-600">
                                  Todos los productos {b.name}
                                </Link>
                              </li>
                              {b.categories.map((c) => (
                                <li key={c.slug}>
                                  <Link href={`/productos/${b.slug}/${c.slug}/`} className="block py-1.5 text-sm text-slate-600">
                                    {c.name} <span className="text-slate-400">({c.count})</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`block py-3 text-base font-semibold ${isActive(l) ? 'text-brand-600' : 'text-slate-900'}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
