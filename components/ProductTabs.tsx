'use client'

import { useId, useState } from 'react'

export type Tab = { id: string; label: string; html: string }

export default function ProductTabs({ tabs }: { tabs: Tab[] }) {
  const available = tabs.filter((t) => t.html.trim())
  const [active, setActive] = useState(available[0]?.id)
  const uid = useId()
  if (available.length === 0) return null

  return (
    <div>
      <div role="tablist" aria-label="Información del producto" className="flex gap-1 border-b border-slate-200">
        {available.map((t) => (
          <button
            key={t.id}
            id={`${uid}-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={active === t.id}
            aria-controls={`${uid}-panel-${t.id}`}
            onClick={() => setActive(t.id)}
            className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition sm:px-6 sm:text-base ${
              active === t.id
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {available.map((t) => (
        <div
          key={t.id}
          id={`${uid}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={active !== t.id}
          className="rich pt-6"
          dangerouslySetInnerHTML={{ __html: t.html }}
        />
      ))}
    </div>
  )
}
