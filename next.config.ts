import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Genera un sitio 100% estático en /out (HTML por cada página) que se puede
  // subir a cualquier hosting (Apache, Nginx, Netlify, Vercel, S3, etc.).
  output: 'export',
  // Mantiene las URLs con barra final como el sitio original: /quienes-somos/
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
