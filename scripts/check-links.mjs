// Verifica que todos los links internos y recursos de /out existan.
// Uso: npm run build && node scripts/check-links.mjs
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { globSync } from 'node:fs'

const OUT = 'out'
const files = globSync('**/*.html', { cwd: OUT })
const broken = new Map()
let checked = 0

function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0])
  if (clean === '' ) return true
  const p = join(OUT, clean)
  if (existsSync(p) && statSync(p).isFile()) return true
  if (existsSync(join(p, 'index.html'))) return true
  if (existsSync(p + '.html')) return true
  return false
}

for (const f of files) {
  const html = readFileSync(join(OUT, f), 'utf8')
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1].replace(/&amp;/g, '&')
    if (url.startsWith('//')) continue
    checked++
    if (!exists(url)) {
      if (!broken.has(url)) broken.set(url, new Set())
      broken.get(url).add(f)
    }
  }
}
console.log(`${files.length} páginas, ${checked} referencias internas revisadas`)
if (broken.size) {
  console.log(`ROTOS (${broken.size}):`)
  for (const [u, fs] of broken) console.log(' ', u, '<-', [...fs].slice(0, 3).join(', '))
  process.exit(1)
}
console.log('Sin links rotos ✔')
