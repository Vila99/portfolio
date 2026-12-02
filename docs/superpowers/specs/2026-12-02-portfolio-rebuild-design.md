# Reconstrucción del portfolio — Especificación técnica

- **Fecha:** 2026-12-02
- **Estado:** pendiente de revisión
- **Diseño de referencia:** [lienzo "Portfolio Guillem Vila — Propuesta de diseño"](https://claude.ai/artifact/Qdf55rri1N8GjqvVGUhFy9) (escritorio + móvil, con anotaciones)
- **Origen:** auditoría del portfolio 2024 (Next 14 + Bootstrap + MUI + PrimeReact)

## 1. Objetivo

Reconstruir el portfolio desde cero en el mismo repositorio para:

1. Presentar a Guillem como **Frontend Developer en OKTICS** (desde feb 2025), con perfil de diseño + código.
2. Mantener la línea visual minimalista original, con los complementos aprobados en el lienzo.
3. Corregir todos los fallos de la auditoría (menú móvil roto, overflow horizontal, iconos vacíos, tema invertido, accesibilidad, SEO).
4. Servirlo en **castellano e inglés**.
5. Hacer que actualizarlo sea editar un archivo de datos, no componentes.

### Fuera de alcance

- Rehacer el CV tradicional (entregable aparte, con su propia especificación; hasta entonces se enlaza el PDF actual).
- Blog, CMS, formulario de contacto con backend, analítica.
- Diseño detallado del tema claro más allá de sus tokens (§5.2).

## 2. Stack

| Pieza | Elección | Motivo |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19 | Última estable; SSG de todas las páginas |
| Lenguaje | TypeScript (estricto) | Tipado del contenido; coherente con sus proyectos recientes |
| Estilos | Tailwind CSS 4, tokens como variables CSS | Un único sistema; sustituye Bootstrap, MUI, Emotion y PrimeReact |
| Tipografía | `next/font`: Poppins (300/400/500) + JetBrains Mono (400/500) | Sin `<link>` externos ni bloqueo de render |
| Iconos | `react-icons` (`si` para marcas, trazo fino para UI) | Ya conocido; tree-shaking por icono |
| Tema | `next-themes` (`attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`) | Recordar preferencia sin parpadeo |
| i18n | Sin librería: segmento `[locale]` + diccionarios tipados + `proxy`/middleware de detección | Dos idiomas, contenido estático: una librería no compensa |
| Calidad | ESLint (config de Next), `tsc --noEmit`, Playwright para smoke tests | — |
| Despliegue | Vercel (proyecto existente) | Sin cambios de infraestructura |

**Dependencias que desaparecen:** bootstrap, react-bootstrap, bootstrap-icons, react-bootstrap-icons, @mui/*, @emotion/*, primereact, primeicons, typewriter-effect, three/@react-three/*, @react-spring/three, axios, formik, yup, json-server, react-pdf, react-modal, vaul, @radix-ui/react-dialog, glob, @popperjs/core, @next/env, rimraf.

Las versiones exactas se fijan al instalar (`npm view` el 2026-12-02: next 16.4.6, react 19.3.1, tailwindcss 4.3.5).

## 3. Estructura

```
app/
  [locale]/
    layout.tsx          # <html lang>, fuentes, ThemeProvider, Header, Footer, skip link
    page.tsx            # Home: Hero, Experiencia, Proyectos, Sobre mí, Contacto
    not-found.tsx       # 404 estilo terminal
    opengraph-image.tsx # OG por idioma
  globals.css           # Tailwind + tokens + keyframes
  sitemap.ts
  robots.ts
  icon.svg              # favicon "./"
proxy.ts                # / → /es o /en según Accept-Language (cookie si eligió idioma)
components/
  layout/   Header.tsx, MobileMenu.tsx, LanguageSwitch.tsx, ThemeToggle.tsx, Footer.tsx
  sections/ Hero.tsx, Experience.tsx, Projects.tsx, About.tsx, Contact.tsx
  ui/       SectionHeading.tsx, Typewriter.tsx, ProjectCard.tsx, StackList.tsx,
            Chip.tsx, CertificatesDialog.tsx, ExternalLink.tsx
content/
  types.ts              # tipos de todo el contenido
  site.ts               # nombre, email, redes, rutas de CV
  experience.ts
  education.ts
  certificates.ts
  projects.ts
  skills.ts
i18n/
  config.ts             # locales = ['es','en'], defaultLocale = 'es'
  dictionaries/es.ts, en.ts   # textos de interfaz
  get-dictionary.ts
public/
  projects/*.webp       # capturas (pendientes)
  certificates/*.webp
  cv/guillem-vila-cv-es.pdf, guillem-vila-cv-en.pdf
tests/
  smoke.spec.ts
```

Regla: los componentes no contienen textos ni datos; todo sale de `content/` o del diccionario.

## 4. Modelo de contenido

Los textos traducibles usan `type Localized = { es: string; en: string }`. Los datos que no cambian entre idiomas (URLs, fechas, stack) se escriben una vez.

```ts
type StackItem = 'html' | 'css' | 'javascript' | 'typescript' | 'react' | 'nextjs'
  | 'tailwind' | 'csharp' | 'dotnet' | 'nodejs' | 'python' | 'sql' | 'claude' | 'vercel' | 'visualstudio';

type Experience = {
  company: string; role: Localized;
  start: string /* 'YYYY-MM' */; end: string | null;  // null = actualidad
  highlights: Localized[]; stack: StackItem[];
};

type Education = {
  title: Localized; center: string; start: number; end: number | null;
  note?: Localized; highlight?: boolean;     // Multimedia = true (acento)
};

type Project = {
  slug: string; name: string; description: Localized;
  stack: StackItem[]; url?: string; repo?: string;
  image?: { src: string; alt: Localized };
  status?: 'in-progress'; featured?: boolean; client?: Localized;
  variant?: 'featured' | 'card' | 'compact';
};

type Certificate = { title: string; issuer: string; year: number; image: string };
```

Un registro `STACK: Record<StackItem, { label: string; icon: IconType }>` en `StackList.tsx` relaciona cada tecnología con su icono y su nombre visible.

**Contenido inicial:**

- **Experiencia:** OKTICS, Frontend Developer, 2025-02 → actualidad. Puntos: ideación y creación de diseños de interfaz y su implementación en código; rediseño de la plataforma desde su llegada; frontend y backend sobre .NET; `[LOGRO MEDIBLE]` pendiente. Stack: C#, .NET, JavaScript, HTML, CSS, Visual Studio.
- **Formación:** Grado en Multimedia, UOC, 2022 → actualidad (resaltado); Formación complementaria, Mastermind, 2024 (5 certificados en modal); Grado en ADE, UB, 2017–2021; Bachillerato, Col·legi Sant Miquel, 2015–2017. Se elimina Trading.
- **Proyectos** (en este orden):
  1. Espai Lila — ICS, destacado — HTML, CSS, JS — https://wsm.ics.gencat.cat/elila/
  2. TAINA — en desarrollo — Next.js — https://taina.es
  3. MTG Analyzer — Python, Claude API, Vercel — demo + repo
  4. PESCII — TypeScript, compacto — demo + repo
- **Skills:** Frontend (HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind) · Backend (C#, .NET, Node.js, Python, SQL) · Herramientas (Diseño UI/UX, Git, Visual Studio, VS Code).
- **Contacto:** guillemvilapamies@gmail.com, GitHub Vila99, LinkedIn actual.

## 5. Sistema visual

### 5.1 Tokens (tema oscuro, por defecto)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#000000` | Fondo |
| `--fg` | `#EDEDED` | Texto principal, bordes activos |
| `--fg-muted` | `rgb(237 237 237 / .75)` | Texto secundario (contraste ≥ 4.5:1 sobre negro) |
| `--line` | `rgb(237 237 237 / .12)` | Separadores de sección |
| `--border` | `rgb(237 237 237 / .2)` | Borde de tarjeta en reposo; `--fg` al hover |
| `--accent` | `#C4A7E7` (lila) | Numeración, cursor, estados, subrayados |
| `--ok` | `#6FD08C` | Punto de `status: 200 OK` |

- **Tipografía:** Poppins 300 para texto y 500 para títulos. Títulos de sección en MAYÚSCULAS con punto final (`EXPERIENCIA.`). JetBrains Mono para etiquetas, fechas, numeración y chips. Los tamaños son fluidos con `clamp()`: hero de 56 a 136 px, H2 de 32 a 44 px. No hay tamaños fijos de 100 px.
- **Formas:** borde de 2 px en tarjetas (radio 12 px). Botones píldora (radio completo) con borde de 2 px; el principal sólido al hover, el secundario con borde al 30 %. Contenedor de 1200 px como máximo, con 40 px de margen lateral (20 px en móvil).

### 5.2 Tema claro

Mismos componentes con los tokens invertidos: `--bg #EDEDED`, `--fg #0A0A0A`, acento `#6B4FA0` (lila oscuro, ≥ 4.5:1 sobre `#EDEDED`). Corrige el tema "dark" que antes era claro y el gradiente CSS inválido.

## 6. Comportamiento por sección

### Header
- Fijo, con fondo `--bg` al 85 % y una línea inferior. Logo `./GV2027` en mono, que enlaza a `#top`.
- **Escritorio (≥ 1024 px):** enlaces EXPERIENCIA · PROYECTOS · SOBRE MÍ · CONTACTO con subrayado animado desde el centro, como en la versión 2024. El enlace activo se calcula con un único `IntersectionObserver` y lleva `aria-current="true"`. A la derecha, el selector ES/EN (enlaces a la misma página en el otro idioma) y el botón de tema (`aria-label` dinámico).
- **Móvil:** logo, botón EN y botón de menú (`aria-expanded`, `aria-controls`). El menú es un `<dialog>` nativo o un panel con foco atrapado; se cierra con Esc, al elegir un enlace o al tocar fuera. Usa `overscroll-behavior: contain`.
- Las secciones llevan `scroll-margin-top` igual a la altura del header.

### Hero
- `<h1>` con el nombre en el HTML del servidor (accesible y visible para SEO). `Typewriter` es un componente cliente de unas 40 líneas, sin dependencias. Escribe "¡Hola!" (EN: "Hi!"), lo borra y escribe "Soy Guillem Vila." (EN: "I'm Guillem Vila."). El texto animado es `aria-hidden` y el `<h1>` lleva el nombre real.
- Cursor lila parpadeante. Con `prefers-reduced-motion` se siguen escribiendo el texto y parpadeando el cursor, porque no desplazan nada en pantalla.
- Debajo: "Frontend Developer." y la frase "Aprendiendo y mejorando cada día para crear mejores experiencias web."
- Los botones **CV ↓** (descarga el PDF del idioma activo) y **Ver proyectos →** van en la misma fila, también a 375 px.
- Indicador `cd ./experiencia ↓` con un ligero rebote.
- Altura `min-height: 100svh` (no `100vh`).

### 01 Experiencia
- El título va arriba. Debajo, una rejilla de 3fr/2fr: la tarjeta de OKTICS a la izquierda y la formación a la derecha. Por debajo de 1024 px se apila en una columna.
- Cada fila de formación lleva fechas en mono con `→`; Multimedia va en acento.
- "Ver certificados ↗" abre `CertificatesDialog`: un `<dialog>` nativo con la galería de las 5 imágenes. Es accesible por teclado, se cierra con Esc y el foco vuelve al botón.

### 02 Proyectos
- Rejilla de 2 columnas (1 en móvil). El destacado ocupa las 2 columnas, con imagen en 3fr y texto en 2fr. Las tarjetas normales llevan la imagen arriba. La variante compacta no tiene imagen.
- `StackList`: icono + nombre visible en cada chip (nada de iconos sin texto).
- Enlaces "Demo ↗", "Código ↗" y "Ver web ↗" como `<a>` reales, con `target="_blank" rel="noopener noreferrer"`. La tarjeta no es clicable entera, para no anidar enlaces.
- Imágenes con `next/image`, `sizes` correcto y `alt` traducido. Sin captura, se muestra un patrón neutro, nunca un hueco roto.
- Hover: la tarjeta sube 4 px, el borde pasa a `--fg` y aparece un halo lila suave. Solo se animan `transform`, `border-color` y `box-shadow`.

### 03 Sobre mí
- Rejilla de 3fr/2fr: frase grande ("Me muevo entre el diseño y el código…") y un párrafo centrado en Multimedia, con ADE en una sola línea, a la izquierda. A la derecha, una lista `<dl>` de skills por categoría.

### 04 Contacto
- Rejilla de 2 columnas: título y frase a la izquierda; a la derecha, el email como `mailto:` real a unos 24 px, subrayado en acento y con `overflow-wrap: anywhere`, más GitHub, LinkedIn y CV.

### Footer
- Cuatro columnas (marca + `status: 200 OK`; `// secciones`; `// conecta`; `// recursos`: CV, versión en otro idioma y código de la web). En móvil se apilan.
- Barra inferior: `© {año actual} Guillem Vila · Next.js + Vercel · última actualización: {fecha de build}`. La fecha se fija al construir; nada de fechas calculadas en cliente que causen desajustes de hidratación. A la derecha, `cd .. ↑ volver arriba`.

### 404
- Pantalla con `bash: cd: /ruta: No such file or directory` y un enlace `cd ~` a la home del idioma.

### Guiños de código
- Encabezados `// 01` y logo `./GV2027` (ya descritos).
- Al pasar el ratón por un H2, sus delimitadores pasan a mostrarse como `<PROYECTOS />`, en el color del acento al 60 %, solo con CSS (`::before`/`::after`).
- Un `console.log` con ASCII en la consola del navegador: saludo + enlace al repo, una sola vez y solo en producción.
- Fechas con `→`, el indicador `cd ./`, `status: 200 OK` y la página 404.

## 7. Idiomas

- Rutas `/es/...` y `/en/...`, generadas estáticamente con `generateStaticParams`.
- `proxy.ts` (antes `middleware.ts`): en `/` redirige según la cookie `NEXT_LOCALE` y, si no hay, según `Accept-Language`. Si no aplica ninguna, usa `es`. Elegir idioma en el selector guarda la cookie.
- `<html lang>` según el idioma. `metadata.alternates.languages` con `hreflang` es/en/x-default.
- El inglés lo redacto yo a partir del castellano; Guillem lo revisa.

## 8. SEO y metadatos

- Por idioma: `title` "Guillem Vila — Frontend Developer", `description` traducida, `openGraph` y `twitter` con imagen generada (`opengraph-image.tsx`, fondo negro con el nombre y `./GV2027`).
- `sitemap.ts` con las dos URLs y `robots.ts`.
- `themeColor` `#000000` y `color-scheme` según el tema.
- Favicon SVG con `./`.

## 9. Accesibilidad (criterios de aceptación)

- Un solo `<main>` y un solo `<h1>`; las secciones usan `<h2>` y las tarjetas `<h3>`.
- Enlace "Saltar al contenido" visible al recibir foco.
- Foco visible en todos los elementos interactivos (`:focus-visible` con anillo de 2 px en acento). Nunca se quita el `outline` sin sustituirlo.
- Botones de solo icono con `aria-label`; iconos decorativos con `aria-hidden`.
- Objetivos táctiles de al menos 44×44 px.
- Contraste AA en ambos temas.
- `prefers-reduced-motion` reduce, no elimina: desactiva el rebote, la elevación de las tarjetas al hover y el desplazamiento suave. La máquina de escribir y el parpadeo del cursor se mantienen.
- Nada de `<div onClick>` ni de `<button>` dentro de `<a>`.

## 10. Rendimiento

- Componentes de servidor por defecto. Solo son cliente: `Typewriter`, `ThemeToggle`, `MobileMenu`, `CertificatesDialog`, el seguimiento de la sección activa y el `console.log`.
- Objetivo: menos de 100 kB de JS en la primera carga de la home (ahora son 190 kB). Lighthouse en móvil ≥ 95 en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
- Sin CSS ni JS de CDN y sin fuentes por `<link>`.
- Imágenes en WebP, la primera visible con `priority` y el resto en *lazy*.

## 11. Pruebas y verificación

1. `npm run lint`, `tsc --noEmit` y `npm run build` sin errores ni avisos.
2. Smoke tests de Playwright (`tests/smoke.spec.ts`) contra `next start`:
   - A 375, 768 y 1280 px: `scrollWidth <= innerWidth` (sin scroll horizontal).
   - Cero errores en consola en `/es` y `/en`.
   - El menú móvil abre y cierra, y sus enlaces llevan a la sección.
   - El selector de idioma cambia de `/es` a `/en` y mantiene la sección.
   - El tema cambia y se conserva al recargar.
   - El modal de certificados abre y se cierra con Esc.
   - La 404 muestra el mensaje de terminal.
3. Revisión visual frente al lienzo (escritorio y móvil) antes de desplegar.
4. Lighthouse móvil en la URL de preview de Vercel.

## 12. Plan de migración

1. Rama `rebuild-2026` desde `master`.
2. Borrar `app/` antiguo, `page.module.css` y los recursos sin uso (`next.svg`, `vercel.svg`, `myapp.png`, capturas de FUT.SUPP y MyApp). Los certificados se conservan y se convierten a WebP.
3. Crear de cero `package.json` con solo las dependencias de §2.
4. Implementar en el orden del plan (base → contenido → secciones → idioma → SEO → pruebas).
5. Desplegar como *preview* en Vercel, revisar y fusionar a `master`.
6. Actualizar el README (presentación actual, stack y cómo editar el contenido).

## 13. Pendiente de Guillem

- Capturas de Espai Lila, TAINA, MTG Analyzer y PESCII (1600×1000 aprox.).
- Dato concreto para `[LOGRO MEDIBLE]` de OKTICS (o se elimina ese punto).
- Revisión de los textos en inglés.
- CV nuevo (ES/EN): entregable aparte. Mientras tanto se enlaza `CV-2024.pdf`.
