'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react'

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID

type Status = { type: 'idle' | 'sending' | 'ok' | 'error'; message?: string }

type Props = { subjects: string[]; fallbackEmail: string }

/** Formulario precompletado con ?producto= y ?motivo= de la URL (usar dentro de <Suspense>) */
export function ContactFormFromUrl(props: Props) {
  const params = useSearchParams()
  return <ContactForm {...props} producto={params.get('producto') ?? ''} motivo={params.get('motivo') ?? ''} />
}

export default function ContactForm({
  subjects,
  fallbackEmail,
  producto = '',
  motivo: motivoParam = '',
}: Props & { producto?: string; motivo?: string }) {
  const initialSubject = subjects.includes(motivoParam) ? motivoParam : producto ? subjects[0] : ''
  const [status, setStatus] = useState<Status>({ type: 'idle' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return // bot

    const subject = `[Web] ${data.get('motivo') || 'Consulta'}${data.get('producto') ? ` - ${data.get('producto')}` : ''}`

    // Sin Formspree configurado: abre el cliente de correo con el mensaje armado
    if (!FORMSPREE_ID) {
      const field = (label: string, key: string) => (data.get(key) ? [`${label}: ${data.get(key)}`] : [])
      const body = [
        ...field('Nombre', 'nombre'),
        ...field('Email', 'email'),
        ...field('Teléfono', 'telefono'),
        ...field('Empresa', 'empresa'),
        ...field('Producto', 'producto'),
        '',
        String(data.get('mensaje') ?? ''),
      ].join('\n')
      window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'ok', message: 'Se abrió tu programa de correo con el mensaje listo para enviar.' })
      return
    }

    setStatus({ type: 'sending' })
    data.set('_subject', subject)
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus({ type: 'ok', message: '¡Gracias! Recibimos tu mensaje y te responderemos a la brevedad.' })
    } catch {
      setStatus({
        type: 'error',
        message: `No pudimos enviar el mensaje. Probá nuevamente o escribinos a ${fallbackEmail}.`,
      })
    }
  }

  const label = 'mb-1.5 block text-sm font-semibold text-slate-800'

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="nombre" className={label}>
          Nombre y apellido <span className="text-red-600">*</span>
        </label>
        <input id="nombre" name="nombre" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email <span className="text-red-600">*</span>
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="telefono" className={label}>
          Teléfono
        </label>
        <input id="telefono" name="telefono" type="tel" autoComplete="tel" className="field" />
      </div>
      <div>
        <label htmlFor="empresa" className={label}>
          Empresa
        </label>
        <input id="empresa" name="empresa" autoComplete="organization" className="field" />
      </div>
      <div>
        <label htmlFor="motivo" className={label}>
          Motivo <span className="text-red-600">*</span>
        </label>
        <select id="motivo" name="motivo" required defaultValue={initialSubject} className="field">
          <option value="" disabled>
            Seleccioná una opción
          </option>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="producto" className={label}>
          Producto
        </label>
        <input id="producto" name="producto" defaultValue={producto} className="field" placeholder="(opcional)" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="mensaje" className={label}>
          Mensaje <span className="text-red-600">*</span>
        </label>
        <textarea id="mensaje" name="mensaje" required rows={6} className="field resize-y" />
      </div>
      {/* Campo trampa para bots */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          <span className="text-red-600">*</span> Campos obligatorios
        </p>
        <button type="submit" disabled={status.type === 'sending'} className="btn-primary px-8 py-3 text-base">
          {status.type === 'sending' ? (
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
          ) : (
            <Send className="size-5" aria-hidden />
          )}
          Enviar mensaje
        </button>
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {status.type === 'ok' && (
          <p className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            <CircleCheck className="size-5 shrink-0" aria-hidden /> {status.message}
          </p>
        )}
        {status.type === 'error' && (
          <p className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">
            <CircleAlert className="size-5 shrink-0" aria-hidden /> {status.message}
          </p>
        )}
      </div>
    </form>
  )
}
