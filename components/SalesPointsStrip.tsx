import { ArrowUpRight, ShoppingCart, Store } from 'lucide-react'
import { site } from '@/lib/data'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'

const icons = { store: Store, cart: ShoppingCart, instagram: InstagramIcon }

/** Sección "Puntos de venta" de la home, arriba del carrusel. */
export default function SalesPointsStrip() {
  const items = [
    ...site.salesPoints.map((p) => ({ ...p, Icon: icons[p.icon as keyof typeof icons] ?? Store })),
    { name: site.whatsapp, detail: 'WhatsApp', href: site.whatsappHref, Icon: WhatsAppIcon },
  ]

  return (
    <section aria-labelledby="puntos-de-venta-titulo" id="puntos-de-venta" className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="puntos-de-venta-titulo" className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
          Puntos de venta
        </h2>
        <p className="text-sm text-slate-500">Comprá nuestros productos en:</p>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map(({ name, detail, href, Icon }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-brand-300 hover:shadow-md hover:shadow-brand-900/5 sm:p-4"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] leading-snug font-bold sm:text-sm text-slate-900 group-hover:text-brand-700">{name}</span>
                <span className="block text-xs text-slate-500">{detail}</span>
              </span>
              <ArrowUpRight className="hidden size-4 shrink-0 text-slate-400 group-hover:text-brand-600 sm:block" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
