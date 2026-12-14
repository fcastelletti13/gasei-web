import Link from 'next/link'
import ClientRedirect from './ClientRedirect'

/**
 * Redirección compatible con el sitio estático: meta refresh (funciona sin JavaScript
 * y para buscadores) + redirección inmediata en el navegador.
 */
export default function RedirectTo({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <ClientRedirect to={to} />
      <div className="container-page py-24 text-center text-slate-600">
        Esta página se movió.{' '}
        <Link href={to} className="font-semibold text-brand-600 underline">
          Continuar
        </Link>
      </div>
    </>
  )
}
