import { Mail, MessageCircle, Printer } from 'lucide-react'
import { site } from '@/lib/data'
import PrintButton from './PrintButton'

/** Compartir sin scripts de terceros (reemplaza los widgets de Google+/Twitter/Facebook del sitio original) */
export default function ShareButtons({ title, path }: { title: string; path: string }) {
  const url = `${site.url}${path}`
  const text = encodeURIComponent(`${title} - ${url}`)
  const btn =
    'inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-700'

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">Compartir</span>
      <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" className={btn}>
        <MessageCircle className="size-3.5" aria-hidden /> WhatsApp
      </a>
      <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${text}`} className={btn}>
        <Mail className="size-3.5" aria-hidden /> Email
      </a>
      <PrintButton className={btn}>
        <Printer className="size-3.5" aria-hidden /> Imprimir
      </PrintButton>
    </div>
  )
}
