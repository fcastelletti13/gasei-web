import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Briefcase, Mail, MapPin, Phone } from 'lucide-react'
import ContactForm, { ContactFormFromUrl } from '@/components/ContactForm'
import PageHero from '@/components/PageHero'
import SalesPoints from '@/components/SalesPoints'
import { WhatsAppIcon } from '@/components/SocialIcons'
import { pages, site } from '@/lib/data'

const content = pages.contacto

export const metadata: Metadata = {
  title: 'Contacto',
  description: `${site.name} - ${site.address.street}, ${site.address.city}. Tel: ${site.phone}. ${site.email}`,
  alternates: { canonical: '/contacto/' },
}

export default function ContactoPage() {

  return (
    <>
      <PageHero title={content.title} subtitle={content.lead} image="/img/headers/contacto.jpg" crumbs={[{ label: 'Contacto' }]} />

      <div className="container-page mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_380px] lg:gap-16">
        <section aria-labelledby="form-title" className="rounded-3xl border border-slate-200 p-6 sm:p-10">
          <h2 id="form-title" className="text-2xl font-bold">
            Envianos tu consulta
          </h2>
          <div className="mt-8">
            {/* Lee ?producto= y ?motivo= de la URL para precompletar el formulario */}
            <Suspense fallback={<ContactForm subjects={content.subjects} fallbackEmail={site.email} />}>
              <ContactFormFromUrl subjects={content.subjects} fallbackEmail={site.email} />
            </Suspense>
          </div>
        </section>

        <aside className="space-y-6">
          <ul className="space-y-5 rounded-3xl bg-slate-50 p-8">
            <li className="flex gap-4">
              <MapPin className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-bold text-slate-900">{site.name}</p>
                <p className="text-slate-600">
                  {site.address.street}
                  <br />
                  {site.address.city} - {site.address.postalCode}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-bold text-slate-900">Teléfono</p>
                <a href={`tel:${site.phoneHref}`} className="text-slate-600 hover:text-brand-700">
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <WhatsAppIcon className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-bold text-slate-900">WhatsApp</p>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-brand-700"
                >
                  {site.whatsapp}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-bold text-slate-900">E-mail</p>
                <a href={`mailto:${site.email}`} className="text-slate-600 hover:text-brand-700">
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Briefcase className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-bold text-slate-900">{site.cv.title}</p>
                <p className="text-slate-600">
                  {site.cv.text}{' '}
                  <a href={`mailto:${site.hrEmail}`} className="font-semibold text-brand-600 hover:text-brand-800">
                    {site.hrEmail}
                  </a>
                </p>
              </div>
            </li>
          </ul>
          <div className="rounded-3xl bg-slate-50 p-8">
            <h2 className="mb-5 font-bold text-slate-900">Puntos de venta</h2>
            <SalesPoints variant="light" />
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200">
            <iframe
              title={`Mapa: ${site.address.street}, ${site.address.city}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full"
            />
          </div>
        </aside>
      </div>
    </>
  )
}
