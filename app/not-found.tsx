import Link from 'next/link'
import SearchBox from '@/components/SearchBox'

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Página no encontrada</h1>
      <p className="mt-3 max-w-md text-slate-600">
        La página que buscás no existe o fue movida. Podés buscar un producto o volver al inicio.
      </p>
      <SearchBox id="keyword-404" className="mt-8 w-full max-w-md" />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary px-6 py-3">
          Ir al inicio
        </Link>
        <Link href="/productos/" className="btn-outline px-6 py-3">
          Ver productos
        </Link>
      </div>
    </div>
  )
}
