import type { Metadata } from 'next'
import RedirectTo from '@/components/RedirectTo'

export const metadata: Metadata = {
  title: 'Blog',
  robots: { index: false },
  alternates: { canonical: '/notas/' },
}

/** El "Blog" del menú original es la sección de Notas */
export default function BlogPage() {
  return <RedirectTo to="/notas/" />
}
