import Breadcrumbs, { type Crumb } from './Breadcrumbs'

/** Banda de título de cada sección (equivalente al "jumbotron azul" del sitio original) */
export default function PageHero({
  title,
  subtitle,
  image,
  crumbs,
  children,
}: {
  title: string
  subtitle?: string
  image?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-800 text-white">
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover object-right" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 via-brand-900/85 to-brand-900/30" />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-500),transparent_60%),linear-gradient(135deg,var(--color-brand-800),var(--color-brand-950))]"
        />
      )}
      <div className="container-page py-10 md:py-14">
        {crumbs && <Breadcrumbs items={crumbs} tone="light" />}
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-brand-100 md:text-lg">{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}
