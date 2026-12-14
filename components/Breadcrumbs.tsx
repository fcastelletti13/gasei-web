import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { site } from '@/lib/data'

export type Crumb = { label: string; href?: string }

export default function Breadcrumbs({ items, tone = 'dark' }: { items: Crumb[]; tone?: 'dark' | 'light' }) {
  const all: Crumb[] = [{ label: 'Home', href: '/' }, ...items]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
  }
  const base = tone === 'light' ? 'text-brand-200' : 'text-slate-500'
  const link = tone === 'light' ? 'hover:text-white' : 'hover:text-brand-600'
  const current = tone === 'light' ? 'text-white' : 'text-slate-800'

  return (
    <nav aria-label="Ruta de navegación" className={`text-sm ${base}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={link}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={`line-clamp-1 font-medium ${current}`}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  )
}
