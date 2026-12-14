// Valida los archivos JSON de /data antes de compilar.
// Uso: npm run check:data
// Revisa slugs duplicados, marcas y categorías inexistentes, imágenes que no
// están en /public y productos relacionados que no existen.
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => JSON.parse(readFileSync(join(root, 'data', f), 'utf8'))
const errors = []
const err = (msg) => errors.push(msg)
const SLUG = /^[a-z0-9]+(?:[-.][a-z0-9]+)*$/

const checkImage = (src, where) => {
  if (typeof src !== 'string' || !src.startsWith('/')) return err(`${where}: imagen inválida "${src}" (debe empezar con /img/...)`)
  if (!existsSync(join(root, 'public', decodeURIComponent(src)))) err(`${where}: no existe public${src}`)
}
const unique = (items, label) => {
  const seen = new Set()
  for (const i of items) {
    if (!SLUG.test(i.slug)) err(`${label} "${i.slug}": el slug solo puede tener minúsculas, números, guiones y puntos`)
    if (seen.has(i.slug)) err(`${label} "${i.slug}" está repetido`)
    seen.add(i.slug)
  }
  return seen
}

const brands = read('brands.json')
const products = read('products.json')
const notas = read('notas.json')
const banners = read('banners.json')
const site = read('site.json')
read('pages.json')

const brandSlugs = unique(brands, 'Marca')
for (const b of brands) {
  if (!b.name) err(`Marca "${b.slug}": falta "name"`)
  unique(b.categories ?? [], `Categoría de ${b.slug}`)
}

const productSlugs = unique(products, 'Producto')
const reserved = new Set([...brandSlugs, ...[...Array(50)].map((_, i) => `page${i + 1}`)])
for (const p of products) {
  const where = `Producto "${p.slug}"`
  if (reserved.has(p.slug)) err(`${where}: el slug choca con una marca o paginación`)
  for (const f of ['name', 'brand', 'category']) if (!p[f]) err(`${where}: falta "${f}"`)
  const brand = brands.find((b) => b.slug === p.brand)
  if (!brand) err(`${where}: la marca "${p.brand}" no está en brands.json`)
  else if (!brand.categories.some((c) => c.slug === p.category))
    err(`${where}: la categoría "${p.category}" no existe en la marca "${p.brand}"`)
  if (!Array.isArray(p.images) || p.images.length === 0) err(`${where}: no tiene imágenes`)
  else p.images.forEach((src) => checkImage(src, where))
  for (const r of p.related ?? []) if (!productSlugs.has(r)) err(`${where}: el relacionado "${r}" no existe`)
}

for (const b of brands) {
  for (const c of b.categories) {
    if (!products.some((p) => p.brand === b.slug && p.category === c.slug))
      console.warn(`Aviso: la categoría ${b.slug}/${c.slug} no tiene productos (se mostrará vacía)`)
  }
}

unique(notas, 'Nota')
for (const n of notas) {
  const where = `Nota "${n.slug}"`
  for (const f of ['title', 'summary', 'body']) if (!n[f]) err(`${where}: falta "${f}"`)
  if (n.image) checkImage(n.image, where)
  for (const [, src] of (n.body ?? '').matchAll(/src="(\/[^"]+)"/g)) checkImage(src, where)
}

banners.forEach((b, i) => {
  const where = `Banner ${i + 1}`
  checkImage(b.image, where)
  if (!b.href) err(`${where}: falta "href"`)
  const m = /^\/productos\/([^/]+)\/$/.exec(b.href ?? '')
  if (m && !productSlugs.has(m[1]) && !brandSlugs.has(m[1])) err(`${where}: el link ${b.href} no existe`)
})

for (const f of ['name', 'url', 'email', 'phone']) if (!site[f]) err(`site.json: falta "${f}"`)

if (errors.length) {
  console.error(`\n${errors.length} problema(s) en /data:\n- ${errors.join('\n- ')}\n`)
  process.exit(1)
}
console.log(`Datos OK ✔  ${brands.length} marcas, ${products.length} productos, ${notas.length} notas, ${banners.length} banners`)
