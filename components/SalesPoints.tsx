import { ShoppingCart, Store } from 'lucide-react'
import { site } from '@/lib/data'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'

const icons = { store: Store, cart: ShoppingCart, instagram: InstagramIcon }

/** Lista de puntos de venta online + WhatsApp, usada en el pie y en Contacto. */
export default function SalesPoints({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const dark = variant === 'dark'
  const link = dark ? 'group flex items-center gap-3 hover:text-white' : 'group flex items-center gap-3 text-slate-700 hover:text-brand-700'
  const icon = dark ? 'size-5 shrink-0 text-accent-400' : 'size-5 shrink-0 text-brand-600'
  const detail = dark ? 'block text-xs text-brand-200/70' : 'block text-xs text-slate-500'

  return (
    <ul className="space-y-4 text-sm">
      {site.salesPoints.map((p) => {
        const Icon = icons[p.icon as keyof typeof icons] ?? Store
        return (
          <li key={p.href}>
            <a href={p.href} target="_blank" rel="noopener noreferrer" className={link}>
              <Icon className={icon} aria-hidden />
              <span>
                <span className="font-semibold">{p.name}</span>
                <span className={detail}>{p.detail}</span>
              </span>
            </a>
          </li>
        )
      })}
      <li>
        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
          <WhatsAppIcon className={icon} aria-hidden />
          <span>
            <span className="font-semibold">{site.whatsapp}</span>
            <span className={detail}>WhatsApp</span>
          </span>
        </a>
      </li>
    </ul>
  )
}
