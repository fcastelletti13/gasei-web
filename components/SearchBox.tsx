import Form from 'next/form'
import { Search } from 'lucide-react'

/** Buscador de productos: envía ?keyword= a /productos/ igual que el sitio original */
export default function SearchBox({
  id = 'keyword-search',
  className = '',
  defaultValue = '',
}: {
  id?: string
  className?: string
  defaultValue?: string
}) {
  return (
    <Form action="/productos/" role="search" className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        Buscar productos
      </label>
      <input
        id={id}
        type="search"
        name="keyword"
        defaultValue={defaultValue}
        placeholder="Buscar productos"
        className="h-10 w-full rounded-full border border-slate-300 bg-slate-50 pr-11 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100 focus:outline-none"
      />
      <button
        type="submit"
        className="absolute top-1 right-1 grid size-8 place-items-center rounded-full bg-brand-600 text-white transition hover:bg-brand-700"
        aria-label="Buscar"
      >
        <Search className="size-4" aria-hidden />
      </button>
    </Form>
  )
}
