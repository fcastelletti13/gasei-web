/** Minúsculas y sin acentos, para comparar textos en la búsqueda */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}
