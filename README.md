# Gasei S.A. — sitio web

Sitio institucional y catálogo de productos de **Gasei S.A.** ([www.gasei.com.ar](http://www.gasei.com.ar)), rehecho desde cero en **Next.js (React) con exportación estática**.

Mantiene la estructura y las URLs del sitio original, con los mismos datos (productos, marcas, notas, banners y textos). El resultado de la compilación es una carpeta `out/` con HTML, CSS, JS e imágenes, que se sube a cualquier hosting: no hace falta Node.js ni base de datos en el servidor.

## Páginas

| URL | Contenido |
| --- | --- |
| `/` | Inicio: carrusel de banners, marcas, últimas notas |
| `/quienes-somos/` | Quiénes somos, valores y visión |
| `/asistencia-tecnica/` | Asistencia técnica |
| `/productos/` | Catálogo completo (12 por página: `/productos/page2/`, …) y búsqueda (`/productos/?keyword=…`) |
| `/productos/<marca>/` | Productos de una marca (ej. `/productos/caselogic/`) |
| `/productos/<marca>/<categoría>/` | Productos de una categoría (ej. `/productos/honor/auriculares/`) |
| `/productos/<producto>/` | Ficha de producto (ej. `/productos/auricular-honor-x5/`) |
| `/notas/` y `/notas/<nota>/` | Blog / novedades |
| `/blog/` | Redirige a `/notas/` |
| `/contacto/` | Formulario de contacto, datos y mapa |

Las URLs de paginación del sitio viejo (6 productos por página, ej. `/productos/page8/`) siguen funcionando: redirigen a la página nueva equivalente.

## Requisitos

- Node.js 20.9 o superior

## Uso

```bash
npm install
```

```bash
npm run dev
```

Abre el sitio en modo desarrollo en http://localhost:3000.

```bash
npm run build
```

Valida los datos y genera el sitio estático en `out/`.

```bash
npm start
```

Sirve la carpeta `out/` localmente para revisarla antes de publicar.

Otros comandos:

- `npm run check:data` — valida los JSON de `data/` (marcas, categorías, imágenes, relacionados).
- `npm run check:links` — después de `build`, revisa que no haya links internos rotos en `out/`.
- `npm run typecheck` — chequeo de TypeScript.

## Configuración

Copiar `.env.example` a `.env.local` y completar:

- `NEXT_PUBLIC_FORMSPREE_ID` — ID del formulario de [Formspree](https://formspree.io) (la parte final de `https://formspree.io/f/XXXXXXXX`). Crear una cuenta gratuita, un formulario nuevo con el email de destino (ej. info@gasei.com.ar) y pegar el ID. **Sin este valor el formulario igual funciona**, pero abre el programa de correo del visitante con el mensaje armado en lugar de enviarlo directamente.
- `NEXT_PUBLIC_GA_ID` — (opcional) ID de Google Analytics 4 (`G-XXXXXXXXXX`). Si queda vacío no se carga Analytics.

Estas variables se leen al compilar: después de cambiarlas hay que volver a correr `npm run build`.

## Cómo editar el contenido

Todo el contenido está en archivos JSON dentro de `data/` y las imágenes en `public/img/`. Después de editar, correr `npm run build` y volver a subir `out/`.

| Archivo | Qué contiene |
| --- | --- |
| `data/site.json` | Nombre, dirección, teléfono, emails, textos del pie y del encabezado, título y descripción para Google |
| `data/pages.json` | Textos de Quiénes somos, Asistencia técnica y Contacto (incluye los motivos del formulario) |
| `data/brands.json` | Marcas y sus categorías, en el orden del menú |
| `data/products.json` | Productos |
| `data/notas.json` | Notas del blog (la primera es la más reciente) |
| `data/banners.json` | Banners del carrusel de inicio |

### Agregar un producto

1. Copiar las fotos a `public/img/productos/<slug-del-producto>/`.
2. Agregar una entrada en `data/products.json`:

```json
{
  "slug": "auricular-motorola-pace-105",
  "name": "Auricular EarBuds 105 (Pace 105) In-Ear Motorola",
  "code": "MTR032156/57/58",
  "brand": "motorola",
  "category": "auriculares",
  "description": "Texto corto que aparece junto a las fotos.",
  "images": ["/img/productos/auricular-motorola-pace-105/pace105---black-1.jpg"],
  "features": "<p>Pestaña «Características» (HTML).</p>",
  "specs": "<ul><li>Pestaña «Especificaciones» (HTML)</li></ul>",
  "related": ["auricular-motorola"]
}
```

- `slug` es la URL del producto (`/productos/<slug>/`): minúsculas, números y guiones, sin repetir.
- `brand` y `category` tienen que existir en `data/brands.json`.
- `related` es la lista de slugs de productos relacionados (puede quedar vacía: `[]`).
- La primera imagen es la principal (se usa en los listados).

### Agregar una marca o categoría

En `data/brands.json`: cada marca tiene `slug`, `name` y `categories` (`slug` + `name`). El menú de Productos, los filtros y las páginas se generan automáticamente.

### Agregar una nota

Copiar la imagen a `public/img/notas/<slug>/` y agregar al principio de `data/notas.json`:

```json
{
  "slug": "nueva-nota",
  "title": "Título de la nota",
  "summary": "Bajada corta (también se usa como descripción para Google).",
  "image": "/img/notas/nueva-nota/portada.jpg",
  "body": "<p>Contenido en HTML. Puede tener <a href=\"/productos/thule/\">links</a> e imágenes.</p>"
}
```

### Banners del inicio

En `data/banners.json`: `image` (recomendado 1140×555 px), `alt` (texto alternativo) y `href` (a dónde lleva el banner).

### Preparado para un CMS

Las páginas no leen los JSON directamente: usan las funciones de `lib/data.ts` (`getProducts`, `getBrand`, `getNotas`, …). Para pasar a un CMS más adelante alcanza con cambiar esas funciones para que lean del CMS; los componentes no cambian.

## Publicación

1. `npm run build`
2. Subir **el contenido** de la carpeta `out/` a la raíz del hosting (por FTP o el panel del hosting).

Incluye un `.htaccess` para Apache (página 404 propia, caché, compresión y redirección de `gasei.com.ar` a `www.gasei.com.ar`). Cuando el hosting tenga un certificado SSL activo, descomentar en `.htaccess` las líneas que fuerzan HTTPS y cambiar `url` en `data/site.json` a `https://www.gasei.com.ar`.

También funciona sin cambios en Netlify, Vercel, Cloudflare Pages o GitHub Pages (directorio de publicación: `out`, comando: `npm run build`).

## Estructura del proyecto

```
app/          Páginas (App Router de Next.js)
components/   Componentes de React (menú, tarjetas, galería, formulario, …)
data/         Contenido en JSON
lib/          Acceso a datos y utilidades
public/img/   Imágenes (logo, productos, notas, banners, encabezados)
scripts/      Validación de datos y links
```

Tecnologías: Next.js 16, React 19, TypeScript, Tailwind CSS 4, íconos Lucide.
