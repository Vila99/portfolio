# Portfolio Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Guillem Vila's portfolio from scratch as a bilingual (ES/EN) Next.js 16 site that keeps the original minimalist look, adds the OKTICS experience and fixes every issue from the 2024 audit.

**Architecture:** Statically generated App Router site with a `[locale]` root segment and a `proxy.ts` that redirects `/` by cookie/Accept-Language. All copy lives in typed dictionaries (`i18n/`) and all data in typed content files (`content/`); components only render. Server components by default; client components only for the typewriter, theme toggle, mobile menu, language switch, active-section tracking, certificates dialog and console greeting.

**Tech Stack:** Next.js 16, React 19, TypeScript 5 (strict), Tailwind CSS 4, next-themes 0.4, react-icons 5, Vitest (unit), Playwright (e2e).

**Spec:** `docs/superpowers/specs/2026-12-02-portfolio-rebuild-design.md` — read it before starting any task. Visual reference: https://claude.ai/artifact/Qdf55rri1N8GjqvVGUhFy9

## Global Constraints

- Work on branch `rebuild-2026`. Never push or merge without the user's explicit OK.
- Locales: `es` (default) and `en`. Every user-visible string comes from `i18n/dictionaries/*` or a `Localized` field in `content/*`. No hardcoded copy in components.
- Only runtime deps: `next`, `react`, `react-dom`, `next-themes`, `react-icons`. No Bootstrap, MUI, Emotion, PrimeReact or CDN assets.
- Tokens (dark, default): `--bg #000000`, `--fg #EDEDED`, `--fg-muted rgb(237 237 237 / .75)`, `--line rgb(237 237 237 / .12)`, `--border rgb(237 237 237 / .2)`, `--accent #C4A7E7`, `--ok #6FD08C`. Light: `--bg #EDEDED`, `--fg #0A0A0A`, `--accent #6B4FA0`.
- Fonts: Poppins 300/400/500 (body 300, headings 500) and JetBrains Mono 400/500 via `next/font`. Section titles UPPERCASE ending in "." (`EXPERIENCIA.`).
- Cards: 2px border `--border`, radius 12px; hover → border `--fg`, `translateY(-4px)`, soft accent glow. Pills: radius full, 2px border. Container max 1200px, padding 40px (20px mobile).
- Accessibility: one `<main>`, one `<h1>`; skip link; visible `:focus-visible`; icon-only buttons have `aria-label`; touch targets ≥ 44px; `prefers-reduced-motion` disables typewriter, caret blink, bob and hover lift; no `<div onClick>`, no `<button>` inside `<a>`.
- Animate only `transform`, `opacity`, `border-color`, `box-shadow`. Never `transition: all`.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Section ids (locale-neutral): `experience`, `projects`, `about`, `contact`.
- Commit after every task with a message ending in `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## File Map

| Path | Responsibility |
|---|---|
| `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `playwright.config.ts` | Toolchain |
| `app/globals.css` | Tailwind import, tokens, keyframes, global focus/scroll rules |
| `app/[locale]/layout.tsx` | `<html lang>`, fonts, providers, header/footer, metadata |
| `app/[locale]/page.tsx` | Home: composes the five sections |
| `app/[locale]/not-found.tsx`, `app/[locale]/[...rest]/page.tsx` | Terminal-style 404 |
| `app/[locale]/opengraph-image.tsx`, `app/[locale]/icon.svg`, `app/sitemap.ts`, `app/robots.ts` | SEO |
| `proxy.ts` | Locale redirect for paths without a locale |
| `i18n/config.ts`, `i18n/pick-locale.ts`, `i18n/get-dictionary.ts`, `i18n/dictionaries/{es,en}.ts` | i18n |
| `content/types.ts`, `content/{site,experience,education,certificates,projects,skills}.ts` | Data |
| `lib/format-period.ts`, `lib/typewriter.ts`, `lib/use-reduced-motion.ts`, `lib/use-active-section.ts` | Pure helpers and hooks |
| `components/layout/*` | Providers, Header, NavLinks, MobileMenu, LanguageSwitch, ThemeToggle, Footer, ConsoleGreeting |
| `components/sections/*` | Hero, Experience, Projects, About, Contact |
| `components/ui/*` | SectionHeading, Typewriter, Chip, StackList, ProjectCard, CertificatesDialog, ExternalLink |
| `tests/unit/*.test.ts` | Vitest |
| `tests/e2e/*.spec.ts` | Playwright |

---

### Task 1: Clean slate and toolchain

**Files:**
- Delete: `app/` (whole folder), `public/next.svg`, `public/vercel.svg`, `public/myapp.png`, `public/myappv2.png`, `public/futsupp.png`, `jsconfig.json`, `.eslintrc.json`, `package-lock.json`, `node_modules/`
- Move: `public/c*.png` → `public/certificates/`, `public/CV-2024.pdf` → `public/cv/guillem-vila-cv-es.pdf` (and a copy as `public/cv/guillem-vila-cv-en.pdf`)
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `playwright.config.ts`, `app/globals.css`, `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, `tests/e2e/boot.spec.ts`
- Modify: `.gitignore`

**Interfaces:**
- Produces: CSS utility colors `bg-bg text-fg text-muted border-line border-border text-accent bg-accent bg-ok`, `font-sans font-mono`; CSS classes `caret`, `bob`, `nav-underline`, `h2-tag`, `card`, `pill`; npm scripts `dev build start lint typecheck test test:e2e`.

- [ ] **Step 1: Remove the old app and move assets**

```bash
cd C:/Developer/portfolio
rm -rf app node_modules package-lock.json jsconfig.json .eslintrc.json .next
rm -f public/next.svg public/vercel.svg public/myapp.png public/myappv2.png public/futsupp.png
mkdir -p public/certificates public/cv
git mv public/cb.png public/certificates/bootstrap.png
git mv public/cfrontend.png public/certificates/frontend.png
git mv public/chtml.png public/certificates/html-css-js.png
git mv public/cnode.png public/certificates/nodejs.png
git mv public/creact.png public/certificates/react-nextjs.png
git mv public/CV-2024.pdf public/cv/guillem-vila-cv-es.pdf
cp public/cv/guillem-vila-cv-es.pdf public/cv/guillem-vila-cv-en.pdf
```

(next/image serves WebP/AVIF automatically, so the PNGs are kept as sources.)

- [ ] **Step 2: Write `package.json`**

```json
{
  "name": "portfolio",
  "version": "2.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

- [ ] **Step 3: Install dependencies**

```bash
npm install next@16 react@19 react-dom@19 next-themes@0.4 react-icons@5
npm install -D typescript@5 @types/node @types/react @types/react-dom tailwindcss@4 @tailwindcss/postcss@4 eslint@9 eslint-config-next@16 vitest @playwright/test
npx playwright install chromium
```

Expected: installs without peer-dependency errors. (TypeScript is pinned to 5 because 7.x has no stable compiler API for ESLint yet; ESLint pinned to 9 for `eslint-config-next` compatibility.)

- [ ] **Step 4: Write config files**

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

`next.config.ts`:
```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

`postcss.config.mjs`:
```js
export default { plugins: { '@tailwindcss/postcss': {} } };
```

`eslint.config.mjs`:
```js
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default [
  ...nextVitals,
  ...nextTs,
  { ignores: ['.next/**', 'playwright-report/**', 'test-results/**', 'next-env.d.ts'] },
];
```

`vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
```

`playwright.config.ts`:
```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000/es',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

Append to `.gitignore`:
```
/playwright-report/
/test-results/
/.playwright-mcp/
```

- [ ] **Step 5: Write `app/globals.css`**

```css
@import 'tailwindcss';

@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: #ededed;
  --fg: #0a0a0a;
  --fg-muted: rgb(10 10 10 / 0.72);
  --line: rgb(10 10 10 / 0.12);
  --border: rgb(10 10 10 / 0.2);
  --accent: #6b4fa0;
  --ok: #1f8a4c;
  color-scheme: light;
}

.dark {
  --bg: #000000;
  --fg: #ededed;
  --fg-muted: rgb(237 237 237 / 0.75);
  --line: rgb(237 237 237 / 0.12);
  --border: rgb(237 237 237 / 0.2);
  --accent: #c4a7e7;
  --ok: #6fd08c;
  color-scheme: dark;
}

@theme inline {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
  --color-muted: var(--fg-muted);
  --color-line: var(--line);
  --color-border: var(--border);
  --color-accent: var(--accent);
  --color-ok: var(--ok);
  --font-sans: var(--font-poppins), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;
}

html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-sans);
  font-weight: 300;
  -webkit-tap-highlight-color: transparent;
}
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
section[id] { scroll-margin-top: 88px; }

.caret { display: inline-block; width: 0.07em; height: 0.9em; margin-left: 0.06em; vertical-align: -0.05em; background: var(--accent); animation: blink 1s steps(1) infinite; }
.bob { animation: bob 2s ease-in-out infinite; }

.nav-underline { position: relative; padding-bottom: 4px; }
.nav-underline::after { content: ''; position: absolute; left: 50%; bottom: 0; width: 0; height: 2px; background: var(--fg); transition: width 0.3s ease, left 0.3s ease; }
.nav-underline:hover::after, .nav-underline[aria-current='true']::after { width: 100%; left: 0; }

.h2-tag::before, .h2-tag::after { color: var(--accent); opacity: 0; transition: opacity 0.25s ease; font-family: var(--font-mono); font-weight: 400; }
.h2-tag::before { content: '<'; }
.h2-tag::after { content: ' />'; }
.h2-tag:hover::before, .h2-tag:hover::after { opacity: 0.6; }

.card { border: 2px solid var(--border); border-radius: 12px; transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease; }
.card:hover { border-color: var(--fg); transform: translateY(-4px); box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 18%, transparent); }

.pill { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 26px; border: 2px solid var(--fg); border-radius: 999px; font-weight: 400; transition: background-color 0.2s ease, color 0.2s ease; }
.pill:hover { background: var(--fg); color: var(--bg); }
.pill-ghost { border-color: var(--border); }

@keyframes blink { 50% { opacity: 0; } }
@keyframes bob { 50% { transform: translateY(6px); } }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .caret, .bob { animation: none; }
  .card:hover { transform: none; }
}
```

- [ ] **Step 6: Minimal boot layout and page**

`app/[locale]/layout.tsx`:
```tsx
import '../globals.css';

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}
export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
```

`app/[locale]/page.tsx`:
```tsx
export default function Home() {
  return <main><h1>Guillem Vila</h1></main>;
}
```

- [ ] **Step 7: Write the boot e2e test**

`tests/e2e/boot.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('es and en pages render', async ({ page }) => {
  for (const locale of ['es', 'en']) {
    await page.goto(`/${locale}`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Guillem Vila');
  }
});
```

- [ ] **Step 8: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test tests/e2e/boot.spec.ts`
Expected: lint and typecheck clean; 1 passed.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "chore: reset project on Next 16 + Tailwind 4 toolchain

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: i18n core and locale redirect

**Files:**
- Create: `i18n/config.ts`, `i18n/pick-locale.ts`, `i18n/dictionaries/es.ts`, `i18n/dictionaries/en.ts`, `i18n/get-dictionary.ts`, `proxy.ts`, `tests/unit/pick-locale.test.ts`, `tests/e2e/locale.spec.ts`
- Modify: `app/[locale]/layout.tsx`

**Interfaces:**
- Produces:
  - `locales: readonly ['es','en']`, `type Locale = 'es' | 'en'`, `defaultLocale: Locale`, `isLocale(v: string): v is Locale`, `LOCALE_COOKIE = 'NEXT_LOCALE'`
  - `pickLocale(cookie: string | undefined, acceptLanguage: string | null): Locale`
  - `type Dictionary` (shape of `es.ts`), `getDictionary(locale: Locale): Dictionary`

- [ ] **Step 1: Write the failing unit test**

`tests/unit/pick-locale.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { pickLocale } from '@/i18n/pick-locale';

describe('pickLocale', () => {
  it('prefers a valid cookie', () => {
    expect(pickLocale('en', 'es-ES,es;q=0.9')).toBe('en');
  });
  it('ignores an invalid cookie', () => {
    expect(pickLocale('fr', 'en-US,en;q=0.9')).toBe('en');
  });
  it('uses the highest-q supported language', () => {
    expect(pickLocale(undefined, 'fr-FR,fr;q=0.9,en;q=0.8,es;q=0.7')).toBe('en');
  });
  it('falls back to es', () => {
    expect(pickLocale(undefined, 'de-DE,de;q=0.9')).toBe('es');
    expect(pickLocale(undefined, null)).toBe('es');
  });
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx vitest run tests/unit/pick-locale.test.ts`
Expected: FAIL, cannot resolve `@/i18n/pick-locale`.

- [ ] **Step 3: Implement config and pickLocale**

`i18n/config.ts`:
```ts
export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
```

`i18n/pick-locale.ts`:
```ts
import { defaultLocale, isLocale, type Locale } from './config';

export function pickLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  if (cookie && isLocale(cookie)) return cookie;
  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(',')
      .map((part) => {
        const [tag, q] = part.trim().split(';q=');
        return { base: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);
    for (const { base } of ranked) if (isLocale(base)) return base;
  }
  return defaultLocale;
}
```

- [ ] **Step 4: Run the unit test**

Run: `npx vitest run tests/unit/pick-locale.test.ts`
Expected: 4 passed.

- [ ] **Step 5: Write the dictionaries**

`i18n/dictionaries/es.ts`:
```ts
const es = {
  meta: {
    title: 'Guillem Vila — Frontend Developer',
    description:
      'Portfolio de Guillem Vila, Frontend Developer en OKTICS. Diseño de interfaces e implementación con C#, .NET, JavaScript y React.',
  },
  nav: {
    skip: 'Saltar al contenido',
    experience: 'Experiencia',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    theme: 'Cambiar tema',
  },
  hero: {
    phrases: ['¡Hola!', 'Soy Guillem Vila.'],
    role: 'Frontend Developer.',
    tagline: 'Aprendiendo y mejorando cada día para crear mejores experiencias web.',
    cv: 'CV',
    seeProjects: 'Ver proyectos →',
    scrollHint: 'cd ./experiencia ↓',
  },
  experience: {
    title: 'EXPERIENCIA.',
    now: 'ACTUALIDAD',
    education: 'FORMACIÓN',
    stack: 'Stack',
    seeCertificates: 'ver certificados ↗',
    certificatesTitle: 'Certificados',
    close: 'Cerrar',
  },
  projects: {
    title: 'PROYECTOS.',
    featured: 'DESTACADO',
    inProgress: 'EN DESARROLLO',
    site: 'Ver web ↗',
    demo: 'Demo ↗',
    play: 'Jugar ↗',
    code: 'Código ↗',
  },
  about: {
    title: 'SOBRE MÍ.',
    lead: 'Me muevo entre el diseño y el código: imagino la interfaz, la dibujo y la construyo.',
    body: 'Estudio Multimedia en la UOC, donde diseño y programación van de la mano, y es justo lo que hago cada día en OKTICS. Mi paso previo por ADE me da algo útil: entender qué necesita el negocio detrás de cada pantalla.',
  },
  contact: {
    title: 'CONTACTO.',
    text: '¿Tienes un proyecto o una propuesta? Escríbeme y te respondo.',
    cv: 'Descargar CV ↓',
  },
  footer: {
    tagline: 'Frontend Developer. Diseño y código en el mismo sitio.',
    sections: '// secciones',
    connect: '// conecta',
    resources: '// recursos',
    cv: 'CV (PDF) ↓',
    otherLanguage: 'English version',
    source: 'Código de esta web ↗',
    updated: 'última actualización',
    backToTop: 'cd .. ↑ volver arriba',
  },
  notFound: {
    message: 'No such file or directory',
    home: 'cd ~ (volver al inicio)',
  },
};

export default es;
export type Dictionary = typeof es;
```

`i18n/dictionaries/en.ts`:
```ts
import type { Dictionary } from './es';

const en: Dictionary = {
  meta: {
    title: 'Guillem Vila — Frontend Developer',
    description:
      'Portfolio of Guillem Vila, Frontend Developer at OKTICS. Interface design and implementation with C#, .NET, JavaScript and React.',
  },
  nav: {
    skip: 'Skip to content',
    experience: 'Experience',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    theme: 'Toggle theme',
  },
  hero: {
    phrases: ['Hi!', "I'm Guillem Vila."],
    role: 'Frontend Developer.',
    tagline: 'Always learning and improving to create better web experiences.',
    cv: 'CV',
    seeProjects: 'See projects →',
    scrollHint: 'cd ./experience ↓',
  },
  experience: {
    title: 'EXPERIENCE.',
    now: 'PRESENT',
    education: 'EDUCATION',
    stack: 'Stack',
    seeCertificates: 'see certificates ↗',
    certificatesTitle: 'Certificates',
    close: 'Close',
  },
  projects: {
    title: 'PROJECTS.',
    featured: 'FEATURED',
    inProgress: 'IN PROGRESS',
    site: 'Visit site ↗',
    demo: 'Demo ↗',
    play: 'Play ↗',
    code: 'Code ↗',
  },
  about: {
    title: 'ABOUT ME.',
    lead: 'I move between design and code: I imagine the interface, draw it and build it.',
    body: "I study Multimedia at UOC, where design and programming go hand in hand — exactly what I do every day at OKTICS. My earlier business degree gives me something useful: understanding what the business needs behind every screen.",
  },
  contact: {
    title: 'CONTACT.',
    text: 'Got a project or an offer? Write to me and I’ll get back to you.',
    cv: 'Download CV ↓',
  },
  footer: {
    tagline: 'Frontend Developer. Design and code in one place.',
    sections: '// sections',
    connect: '// connect',
    resources: '// resources',
    cv: 'CV (PDF) ↓',
    otherLanguage: 'Versión en español',
    source: 'Source of this site ↗',
    updated: 'last updated',
    backToTop: 'cd .. ↑ back to top',
  },
  notFound: {
    message: 'No such file or directory',
    home: 'cd ~ (back home)',
  },
};

export default en;
```

`i18n/get-dictionary.ts`:
```ts
import type { Locale } from './config';
import es, { type Dictionary } from './dictionaries/es';
import en from './dictionaries/en';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
export type { Dictionary };
```

- [ ] **Step 6: Write `proxy.ts`**

```ts
import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, locales } from '@/i18n/config';
import { pickLocale } from '@/i18n/pick-locale';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const locale = pickLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  );
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
```

(If the installed Next version still expects `middleware.ts` — check `node_modules/next/dist/docs` or the build warning — rename the file and the exported function to `middleware`.)

- [ ] **Step 7: Use `isLocale` in the layout**

Replace `app/[locale]/layout.tsx` with:
```tsx
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import '../globals.css';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Write the e2e test**

`tests/e2e/locale.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('root redirects by Accept-Language', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'accept-language': 'en-US,en;q=0.9' } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
  await ctx.close();
});

test('cookie wins over Accept-Language', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'accept-language': 'en-US' } });
  await ctx.addCookies([{ name: 'NEXT_LOCALE', value: 'es', url: 'http://localhost:3000' }]);
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/es$/);
  await ctx.close();
});
```

- [ ] **Step 9: Verify**

Run: `npm test && npm run lint && npm run typecheck && npx playwright test`
Expected: all unit and e2e tests pass.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat(i18n): locale routing, dictionaries and redirect proxy

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Content model and period formatting

**Files:**
- Create: `content/types.ts`, `content/site.ts`, `content/experience.ts`, `content/education.ts`, `content/certificates.ts`, `content/projects.ts`, `content/skills.ts`, `lib/format-period.ts`, `tests/unit/format-period.test.ts`, `tests/unit/content.test.ts`

**Interfaces:**
- Consumes: `Locale` from `i18n/config`.
- Produces:
  - Types `Localized`, `StackItem`, `Experience`, `Education`, `Project`, `ProjectLinkKind = 'site' | 'demo' | 'play'`, `Certificate`, `SkillGroup`
  - `site` (`{ name, url, email, github, linkedin, repo, cv: Record<Locale,string>, sections: readonly ['experience','projects','about','contact'] }`)
  - `experience: Experience[]`, `education: Education[]`, `certificates: Certificate[]`, `projects: Project[]`, `skills: SkillGroup[]`
  - `formatPeriod(start: string | number, end: string | number | null, locale: Locale, nowLabel: string): string`
  - `t(value: Localized, locale: Locale): string`

- [ ] **Step 1: Write the failing tests**

`tests/unit/format-period.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { formatPeriod } from '@/lib/format-period';

describe('formatPeriod', () => {
  it('formats month periods in Spanish', () => {
    expect(formatPeriod('2025-02', null, 'es', 'ACTUALIDAD')).toBe('FEB 2025 → ACTUALIDAD');
  });
  it('formats month periods in English', () => {
    expect(formatPeriod('2025-02', null, 'en', 'PRESENT')).toBe('FEB 2025 → PRESENT');
  });
  it('formats year ranges', () => {
    expect(formatPeriod(2017, 2021, 'es', 'ACTUALIDAD')).toBe('2017 → 2021');
  });
  it('formats a single year', () => {
    expect(formatPeriod(2024, 2024, 'es', 'ACTUALIDAD')).toBe('2024');
  });
});
```

`tests/unit/content.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { experience } from '@/content/experience';
import { education } from '@/content/education';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';
import type { Localized } from '@/content/types';

function assertLocalized(value: Localized, where: string) {
  expect(value.es.trim(), `${where} (es)`).not.toBe('');
  expect(value.en.trim(), `${where} (en)`).not.toBe('');
}

describe('content', () => {
  it('has both languages everywhere', () => {
    experience.forEach((e, i) => {
      assertLocalized(e.role, `experience[${i}].role`);
      e.highlights.forEach((h, j) => assertLocalized(h, `experience[${i}].highlights[${j}]`));
    });
    education.forEach((e, i) => assertLocalized(e.title, `education[${i}].title`));
    projects.forEach((p) => assertLocalized(p.description, `project ${p.slug}`));
    skills.forEach((s) => assertLocalized(s.label, `skills ${s.key}`));
  });

  it('uses https links and unique slugs', () => {
    const slugs = new Set<string>();
    for (const p of projects) {
      expect(slugs.has(p.slug)).toBe(false);
      slugs.add(p.slug);
      if (p.link) expect(p.link.href).toMatch(/^https:\/\//);
      if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it('has exactly one featured project, listed first', () => {
    expect(projects.filter((p) => p.variant === 'featured')).toHaveLength(1);
    expect(projects[0].variant).toBe('featured');
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `npx vitest run tests/unit`
Expected: FAIL, modules not found.

- [ ] **Step 3: Implement types and helpers**

`content/types.ts`:
```ts
import type { Locale } from '@/i18n/config';

export type Localized = { es: string; en: string };
export const t = (value: Localized, locale: Locale): string => value[locale];

export type StackItem =
  | 'html' | 'css' | 'javascript' | 'typescript' | 'react' | 'nextjs' | 'tailwind'
  | 'csharp' | 'dotnet' | 'nodejs' | 'python' | 'sql' | 'claude' | 'vercel' | 'visualstudio';

export type Experience = {
  company: string;
  role: Localized;
  start: string; // 'YYYY-MM'
  end: string | null; // null = present
  highlights: Localized[];
  stack: StackItem[];
};

export type Education = {
  title: Localized;
  center: string;
  start: number;
  end: number | null;
  note?: Localized;
  highlight?: boolean;
  hasCertificates?: boolean;
};

export type ProjectLinkKind = 'site' | 'demo' | 'play';

export type Project = {
  slug: string;
  name: string;
  description: Localized;
  stack: StackItem[];
  link?: { href: string; kind: ProjectLinkKind };
  repo?: string;
  image?: { src: string; alt: Localized };
  client?: Localized;
  status?: 'in-progress';
  variant: 'featured' | 'card' | 'compact';
  monoTitle?: boolean;
};

export type Certificate = { title: string; issuer: string; year: number; image: string };

export type SkillGroup = { key: 'frontend' | 'backend' | 'tools'; label: Localized; items: string[] };
```

`lib/format-period.ts`:
```ts
import type { Locale } from '@/i18n/config';

function formatMonth(value: string, locale: Locale): string {
  const [y, m] = value.split('-').map(Number);
  const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, 1)))
    .replace('.', '')
    .toUpperCase();
  return `${month} ${y}`;
}

function formatPoint(value: string | number, locale: Locale): string {
  return typeof value === 'number' ? String(value) : formatMonth(value, locale);
}

export function formatPeriod(
  start: string | number,
  end: string | number | null,
  locale: Locale,
  nowLabel: string,
): string {
  if (end !== null && start === end) return formatPoint(start, locale);
  const to = end === null ? nowLabel : formatPoint(end, locale);
  return `${formatPoint(start, locale)} → ${to}`;
}
```

- [ ] **Step 4: Write the content files**

`content/site.ts`:
```ts
export const site = {
  name: 'Guillem Vila',
  url: 'https://portfoliogv2024.vercel.app',
  email: 'guillemvilapamies@gmail.com',
  github: 'https://github.com/Vila99',
  linkedin: 'https://www.linkedin.com/in/guillem-vila-p%C3%A0mies-738518307/',
  repo: 'https://github.com/Vila99/portfolio',
  cv: { es: '/cv/guillem-vila-cv-es.pdf', en: '/cv/guillem-vila-cv-en.pdf' },
  sections: ['experience', 'projects', 'about', 'contact'] as const,
} as const;

export type SectionId = (typeof site.sections)[number];
```

`content/experience.ts`:
```ts
import type { Experience } from './types';

export const experience: Experience[] = [
  {
    company: 'OKTICS',
    role: { es: 'Frontend Developer', en: 'Frontend Developer' },
    start: '2025-02',
    end: null,
    highlights: [
      {
        es: 'Ideación y creación de diseños de interfaz y su posterior implementación en el código.',
        en: 'Ideation and creation of interface designs and their implementation in code.',
      },
      { es: 'Rediseño de la plataforma desde mi llegada.', en: 'Redesign of the platform since I joined.' },
      {
        es: 'Desarrollo frontend y backend sobre .NET, de punta a punta.',
        en: 'End-to-end frontend and backend development on .NET.',
      },
    ],
    stack: ['csharp', 'dotnet', 'javascript', 'html', 'css', 'visualstudio'],
  },
];
```

(The spec's `[LOGRO MEDIBLE]` bullet is added here only when Guillem provides the figure.)

`content/education.ts`:
```ts
import type { Education } from './types';

export const education: Education[] = [
  {
    title: { es: 'Grado en Multimedia', en: 'BSc in Multimedia' },
    center: 'UOC',
    start: 2022,
    end: null,
    note: { es: 'Diseño de interfaces y programación web.', en: 'Interface design and web programming.' },
    highlight: true,
  },
  {
    title: { es: 'Formación complementaria', en: 'Additional training' },
    center: 'Mastermind',
    start: 2024,
    end: 2024,
    note: {
      es: 'Frontend · React y Next.js · Node.js · Bootstrap · HTML, CSS y JS',
      en: 'Frontend · React & Next.js · Node.js · Bootstrap · HTML, CSS & JS',
    },
    hasCertificates: true,
  },
  {
    title: { es: 'Grado en ADE', en: 'BSc in Business Administration' },
    center: 'UB',
    start: 2017,
    end: 2021,
  },
  {
    title: { es: 'Bachillerato', en: 'High school diploma' },
    center: 'Col·legi Sant Miquel',
    start: 2015,
    end: 2017,
  },
];
```

`content/certificates.ts`:
```ts
import type { Certificate } from './types';

export const certificates: Certificate[] = [
  { title: 'Frontend', issuer: 'Mastermind', year: 2024, image: '/certificates/frontend.png' },
  { title: 'React y Next.js', issuer: 'Mastermind', year: 2024, image: '/certificates/react-nextjs.png' },
  { title: 'Node.js Experto', issuer: 'Mastermind', year: 2024, image: '/certificates/nodejs.png' },
  { title: 'Responsive con Bootstrap', issuer: 'Mastermind', year: 2024, image: '/certificates/bootstrap.png' },
  { title: 'HTML, CSS y JS', issuer: 'Mastermind', year: 2024, image: '/certificates/html-css-js.png' },
];
```

`content/projects.ts`:
```ts
import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'espai-lila',
    name: 'Espai Lila',
    client: { es: 'INSTITUT CATALÀ DE LA SALUT', en: 'CATALAN HEALTH INSTITUTE' },
    description: {
      es: 'Plataforma de apoyo a los hospitales de Catalunya para formar y sensibilizar sobre la inclusión LGTBI: área para profesionales, juegos interactivos y espacio para la ciudadanía.',
      en: 'A platform supporting Catalan hospitals in training and raising awareness about LGBTI inclusion: a professionals area, interactive games and a space for citizens.',
    },
    stack: ['html', 'css', 'javascript'],
    link: { href: 'https://wsm.ics.gencat.cat/elila/', kind: 'site' },
    variant: 'featured',
  },
  {
    slug: 'taina',
    name: 'TAINA',
    status: 'in-progress',
    description: {
      es: 'Plataforma para que los centros educativos publiquen y den visibilidad a los proyectos de su alumnado, con retos abiertos de empresas.',
      en: "A platform for schools to publish and showcase their students' projects, with open challenges from companies.",
    },
    stack: ['nextjs'],
    link: { href: 'https://taina.es', kind: 'site' },
    variant: 'card',
  },
  {
    slug: 'mtg-analyzer',
    name: 'MTG Analyzer',
    description: {
      es: 'Analizador de mazos Commander: curva de maná, combos, simulación de 10.000 partidas y estrategia generada con IA.',
      en: 'Commander deck analyzer: mana curve, combos, 10,000-game simulation and AI-generated strategy.',
    },
    stack: ['python', 'claude', 'vercel'],
    link: { href: 'https://mtg-analyzer.vercel.app', kind: 'demo' },
    repo: 'https://github.com/Vila99/MTG-ANALYZER',
    variant: 'card',
  },
  {
    slug: 'pescii',
    name: 'PESCII ><(((°>',
    monoTitle: true,
    description: {
      es: 'Pecera ASCII: un pequeño juego de cuidado en el navegador, con diario, bestiario y guardado exportable.',
      en: 'ASCII fish tank: a small browser care game with a diary, a bestiary and exportable saves.',
    },
    stack: ['typescript'],
    link: { href: 'https://pescii.vercel.app', kind: 'play' },
    repo: 'https://github.com/Vila99/PESCII',
    variant: 'compact',
  },
];
```

`content/skills.ts`:
```ts
import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  {
    key: 'frontend',
    label: { es: 'FRONTEND', en: 'FRONTEND' },
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind'],
  },
  { key: 'backend', label: { es: 'BACKEND', en: 'BACKEND' }, items: ['C#', '.NET', 'Node.js', 'Python', 'SQL'] },
  {
    key: 'tools',
    label: { es: 'HERRAMIENTAS', en: 'TOOLS' },
    items: ['UI / UX', 'Git', 'Visual Studio', 'VS Code'],
  },
];
```

- [ ] **Step 5: Run the tests**

Run: `npx vitest run tests/unit && npm run typecheck`
Expected: all pass. If the Spanish month test fails because the ICU data returns `FEB.` or similar, the `.replace('.', '')` covers it; if it returns another form, adjust only `formatMonth`, never the test.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(content): typed content model and period formatting

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Layout shell — fonts, theme, header, mobile menu, language switch, footer

**Files:**
- Create: `components/layout/Providers.tsx`, `components/layout/ThemeToggle.tsx`, `components/layout/LanguageSwitch.tsx`, `components/layout/NavLinks.tsx`, `components/layout/MobileMenu.tsx`, `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `lib/use-active-section.ts`, `components/ui/ExternalLink.tsx`, `tests/e2e/shell.spec.ts`
- Modify: `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `getDictionary`, `Dictionary`, `Locale`, `locales`, `LOCALE_COOKIE`, `site`, `SectionId`.
- Produces:
  - `<Providers>{children}</Providers>`
  - `<Header locale dict />`, `<Footer locale dict />`
  - `type NavItem = { id: SectionId; label: string }`
  - `useActiveSection(ids: readonly string[]): string | null`
  - `<ExternalLink href className? children />`

- [ ] **Step 1: Write the failing e2e test**

`tests/e2e/shell.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 740 } });

  test('menu opens, navigates and closes', async ({ page }) => {
    await page.goto('/es');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: 'Proyectos' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#projects$/);
  });

  test('menu closes with Escape', async ({ page }) => {
    await page.goto('/es');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});

test('language switch goes to /en and stores the cookie', async ({ page, context }) => {
  await page.goto('/es');
  await page.getByRole('group', { name: 'Idioma' }).getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL(/\/en$/);
  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === 'NEXT_LOCALE')?.value).toBe('en');
});

test('theme toggles and persists across reloads', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Cambiar tema' }).click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('skip link is first focusable element', async ({ page }) => {
  await page.goto('/es');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx playwright test tests/e2e/shell.spec.ts`
Expected: FAIL, no menu button.

- [ ] **Step 3: Implement providers, hooks and small components**

`components/layout/Providers.tsx`:
```tsx
'use client';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
```

`lib/use-active-section.ts`:
```ts
'use client';
import { useEffect, useState } from 'react';

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of key.split(',')) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key]);

  return active;
}
```

`components/ui/ExternalLink.tsx`:
```tsx
export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
```

`components/layout/ThemeToggle.tsx`:
```tsx
'use client';
import { useTheme } from 'next-themes';

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="flex size-11 items-center justify-center rounded-full border border-border text-fg hover:border-fg"
    >
      {/* sun in dark mode, moon in light mode — chosen by CSS, no hydration mismatch */}
      <svg aria-hidden="true" className="hidden dark:block" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg aria-hidden="true" className="dark:hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  );
}
```

`components/layout/LanguageSwitch.tsx`:
```tsx
'use client';
import { usePathname } from 'next/navigation';
import { LOCALE_COOKIE, locales, type Locale } from '@/i18n/config';

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const hrefFor = (l: Locale) => pathname.replace(/^\/(es|en)(?=\/|$)/, `/${l}`);

  return (
    <div role="group" aria-label={label} className="flex overflow-hidden rounded-full border border-border font-mono text-xs">
      {locales.map((l) => (
        <a
          key={l}
          href={hrefFor(l)}
          aria-current={l === locale ? 'true' : undefined}
          onClick={(e) => {
            document.cookie = `${LOCALE_COOKIE}=${l};path=/;max-age=31536000;samesite=lax`;
            if (window.location.hash) {
              e.preventDefault();
              window.location.href = hrefFor(l) + window.location.hash;
            }
          }}
          className={`flex min-h-11 min-w-11 items-center justify-center px-3 ${l === locale ? 'bg-fg text-bg' : 'text-fg'}`}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
```

`components/layout/NavLinks.tsx`:
```tsx
'use client';
import { useActiveSection } from '@/lib/use-active-section';
import type { SectionId } from '@/content/site';

export type NavItem = { id: SectionId; label: string };

export function NavLinks({ items }: { items: NavItem[] }) {
  const active = useActiveSection(items.map((i) => i.id));
  return (
    <ul className="flex items-center gap-8 text-[13px] tracking-[0.08em]">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? 'true' : undefined}
            className="nav-underline uppercase"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
```

`components/layout/MobileMenu.tsx`:
```tsx
'use client';
import { useRef } from 'react';
import type { NavItem } from './NavLinks';

export function MobileMenu({
  items,
  openLabel,
  closeLabel,
  children,
}: {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-full border border-border text-fg"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      <dialog
        ref={ref}
        aria-label={openLabel}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-bg/80 [overscroll-behavior:contain]"
      >
        <div className="flex h-full flex-col gap-10 px-5 py-4">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={closeLabel}
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full border border-border"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-2 text-3xl font-medium uppercase">
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={close} className="flex min-h-14 items-center">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-3">{children}</div>
        </div>
      </dialog>
    </>
  );
}
```

- [ ] **Step 4: Implement Header and Footer**

`components/layout/Header.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks, type NavItem } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavItem[] = [
    { id: 'experience', label: dict.nav.experience },
    { id: 'projects', label: dict.nav.projects },
    { id: 'about', label: dict.nav.about },
    { id: 'contact', label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-10 md:py-4">
        <a href="#top" className="font-mono text-lg font-medium">./GV2027</a>
        <div className="hidden items-center gap-8 lg:flex">
          <NavLinks items={items} />
          <LanguageSwitch locale={locale} label={dict.nav.language} />
          <ThemeToggle label={dict.nav.theme} />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <MobileMenu items={items} openLabel={dict.nav.openMenu} closeLabel={dict.nav.closeMenu}>
            <LanguageSwitch locale={locale} label={dict.nav.language} />
            <ThemeToggle label={dict.nav.theme} />
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
```

Note: on mobile the language switch and theme toggle live inside the menu (the mock showed an EN pill; one menu button keeps the bar clean at 375 px and avoids duplicate controls). The e2e language test runs at the default desktop viewport.

`components/layout/Footer.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other: Locale = locale === 'es' ? 'en' : 'es';
  const updated = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(new Date());
  const year = new Date().getFullYear();
  const link = 'text-muted hover:text-fg min-h-10 flex items-center';
  const heading = 'mb-1 font-mono text-xs text-accent';

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-5 pt-16 pb-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:px-10">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <a href="#top" className="font-mono text-lg font-medium">./GV2027</a>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{dict.footer.tagline}</p>
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            status: 200 OK
          </p>
        </div>
        <nav aria-label={dict.footer.sections} className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.sections}</p>
          <a className={link} href="#experience">{dict.nav.experience}</a>
          <a className={link} href="#projects">{dict.nav.projects}</a>
          <a className={link} href="#about">{dict.nav.about}</a>
          <a className={link} href="#contact">{dict.nav.contact}</a>
        </nav>
        <div className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.connect}</p>
          <ExternalLink className={link} href={site.github}>GitHub ↗</ExternalLink>
          <ExternalLink className={link} href={site.linkedin}>LinkedIn ↗</ExternalLink>
          <a className={link} href={`mailto:${site.email}`}>Email</a>
        </div>
        <div className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.resources}</p>
          <a className={link} href={site.cv[locale]} download>{dict.footer.cv}</a>
          <a className={link} href={`/${other}`} hrefLang={other}>{dict.footer.otherLanguage}</a>
          <ExternalLink className={link} href={site.repo}>{dict.footer.source}</ExternalLink>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-5 pt-5 pb-8 font-mono text-xs text-muted md:px-10">
        <span>© {year} {site.name} · Next.js + Vercel · {dict.footer.updated}: {updated}</span>
        <a href="#top" className="hover:text-fg">{dict.footer.backToTop}</a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Wire fonts, providers and shell into the layout**

Replace `app/[locale]/layout.tsx` with:
```tsx
import { JetBrains_Mono, Poppins } from 'next/font/google';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Providers } from '@/components/layout/Providers';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import '../globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-poppins', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap' });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning className={`${poppins.variable} ${jetbrains.variable}`}>
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
          >
            {dict.nav.skip}
          </a>
          <Header locale={locale} dict={dict} />
          {children}
          <Footer locale={locale} dict={dict} />
        </Providers>
      </body>
    </html>
  );
}
```

Replace `app/[locale]/page.tsx` with temporary anchors so the menu test has targets (sections replace them in Tasks 5–8):
```tsx
import { site } from '@/content/site';

export default function Home() {
  return (
    <main id="main" className="mx-auto max-w-[1200px] px-5 md:px-10">
      <h1 id="top">Guillem Vila</h1>
      {site.sections.map((id) => (
        <section key={id} id={id} className="min-h-screen" />
      ))}
    </main>
  );
}
```

- [ ] **Step 6: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test`
Expected: all pass.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat(layout): header, mobile menu, language switch, theme toggle and footer

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Hero with typewriter and section heading

**Files:**
- Create: `lib/typewriter.ts`, `lib/use-reduced-motion.ts`, `components/ui/Typewriter.tsx`, `components/ui/SectionHeading.tsx`, `components/sections/Hero.tsx`, `tests/unit/typewriter.test.ts`, `tests/e2e/hero.spec.ts`
- Modify: `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `Dictionary`, `Locale`, `site`.
- Produces:
  - `type TypewriterState = { index: number; text: string; deleting: boolean; done: boolean }`, `initialTypewriterState`, `step(state, phrases): { next: TypewriterState; delay: number }`
  - `useReducedMotion(): boolean`
  - `<Typewriter phrases={string[]} />`
  - `<SectionHeading index={number} title={string} id? />` → renders `// 0N` + `<h2 class="h2-tag">`
  - `<Hero locale dict />`

- [ ] **Step 1: Write the failing unit test**

`tests/unit/typewriter.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { initialTypewriterState, step, type TypewriterState } from '@/lib/typewriter';

function run(phrases: string[]) {
  const frames: string[] = [];
  let state: TypewriterState = initialTypewriterState;
  for (let i = 0; i < 200 && !state.done; i++) {
    state = step(state, phrases).next;
    frames.push(state.text);
  }
  return { frames, state };
}

describe('typewriter step', () => {
  it('types, deletes and ends on the last phrase', () => {
    const { frames, state } = run(['Hi!', 'Yo']);
    expect(frames.slice(0, 3)).toEqual(['H', 'Hi', 'Hi!']);
    expect(frames).toContain('');
    expect(state.done).toBe(true);
    expect(state.text).toBe('Yo');
  });

  it('pauses 1000ms before deleting', () => {
    const typed: TypewriterState = { index: 0, text: 'Hi!', deleting: false, done: false };
    expect(step(typed, ['Hi!', 'Yo']).delay).toBe(1000);
  });
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx vitest run tests/unit/typewriter.test.ts`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the reducer, hook and component**

`lib/typewriter.ts`:
```ts
export type TypewriterState = { index: number; text: string; deleting: boolean; done: boolean };

export const initialTypewriterState: TypewriterState = { index: 0, text: '', deleting: false, done: false };

/** Returns the next state and how long to wait before applying it. */
export function step(state: TypewriterState, phrases: string[]): { next: TypewriterState; delay: number } {
  const target = phrases[state.index];
  const isLast = state.index === phrases.length - 1;

  if (!state.deleting) {
    if (state.text.length < target.length) {
      return { next: { ...state, text: target.slice(0, state.text.length + 1) }, delay: 90 };
    }
    if (isLast) return { next: { ...state, done: true }, delay: 0 };
    return { next: { ...state, deleting: true }, delay: 1000 };
  }
  if (state.text.length > 0) {
    return { next: { ...state, text: state.text.slice(0, -1) }, delay: 45 };
  }
  return { next: { index: state.index + 1, text: '', deleting: false, done: false }, delay: 200 };
}
```

`lib/use-reduced-motion.ts`:
```ts
'use client';
import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
```

`components/ui/Typewriter.tsx`:
```tsx
'use client';
import { useEffect, useState } from 'react';
import { initialTypewriterState, step, type TypewriterState } from '@/lib/typewriter';
import { useReducedMotion } from '@/lib/use-reduced-motion';

export function Typewriter({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion();
  const [state, setState] = useState<TypewriterState>(initialTypewriterState);

  useEffect(() => {
    if (reduced || state.done) return;
    const { next, delay } = step(state, phrases);
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, reduced, phrases]);

  const text = reduced ? phrases[phrases.length - 1] : state.text;
  return (
    <span aria-hidden="true" data-testid="typewriter">
      {text}
      <span className="caret" />
    </span>
  );
}
```

`components/ui/SectionHeading.tsx`:
```tsx
export function SectionHeading({ index, title }: { index: number; title: string }) {
  return (
    <div>
      <p className="mb-3 font-mono text-[13px] text-accent">{`// ${String(index).padStart(2, '0')}`}</p>
      <h2 className="h2-tag text-[clamp(32px,4vw,44px)] font-medium tracking-[-0.01em]">{title}</h2>
    </div>
  );
}
```

`components/sections/Hero.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { Typewriter } from '@/components/ui/Typewriter';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-73px)] flex-col items-center justify-center gap-6 border-b border-line py-20 text-center"
    >
      <h1 className="min-h-[2.1em] text-[clamp(52px,9vw,136px)] leading-none font-medium tracking-[-0.03em] md:min-h-[1.1em]">
        <span className="sr-only">{site.name}</span>
        <Typewriter phrases={dict.hero.phrases} />
      </h1>
      <p className="text-lg font-normal md:text-[22px]">{dict.hero.role}</p>
      <p className="max-w-[620px] text-base leading-relaxed text-balance text-muted md:text-xl">{dict.hero.tagline}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <a className="pill" href={site.cv[locale]} download>
          {dict.hero.cv}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
        </a>
        <a className="pill pill-ghost" href="#projects">{dict.hero.seeProjects}</a>
      </div>
      <a href="#experience" className="bob absolute bottom-9 font-mono text-xs text-muted">{dict.hero.scrollHint}</a>
    </section>
  );
}
```

- [ ] **Step 4: Use the hero in the page**

Replace `app/[locale]/page.tsx` with:
```tsx
import { Hero } from '@/components/sections/Hero';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { notFound } from 'next/navigation';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main id="main" className="mx-auto max-w-[1200px] px-5 md:px-10">
      <Hero locale={locale} dict={dict} />
      <section id="experience" className="min-h-screen" />
      <section id="projects" className="min-h-screen" />
      <section id="about" className="min-h-screen" />
      <section id="contact" className="min-h-screen" />
    </main>
  );
}
```

- [ ] **Step 5: Write the e2e test**

`tests/e2e/hero.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('h1 exposes the name in server HTML', async ({ request }) => {
  const html = await (await request.get('/es')).text();
  expect(html).toMatch(/<h1[^>]*>.*Guillem Vila/s);
});

test('typewriter ends on the full name', async ({ page }) => {
  await page.goto('/es');
  await expect(page.getByTestId('typewriter')).toHaveText('Soy Guillem Vila.', { timeout: 8000 });
});

test('reduced motion shows the final text immediately', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/en');
  await expect(page.getByTestId('typewriter')).toHaveText("I'm Guillem Vila.", { timeout: 1000 });
  await ctx.close();
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 740 } });
  test('CV and projects buttons share one row', async ({ page }) => {
    await page.goto('/es');
    const cv = await page.getByRole('link', { name: 'CV' }).first().boundingBox();
    const projects = await page.getByRole('link', { name: 'Ver proyectos →' }).boundingBox();
    expect(Math.abs((cv?.y ?? 0) - (projects?.y ?? 100))).toBeLessThan(4);
  });
});
```

- [ ] **Step 6: Verify**

Run: `npm test && npm run lint && npm run typecheck && npx playwright test`
Expected: all pass.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat(hero): typewriter hero with reduced-motion support

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Experience section, education list and certificates dialog

**Files:**
- Create: `components/ui/Chip.tsx`, `components/ui/StackList.tsx`, `components/ui/CertificatesDialog.tsx`, `components/sections/Experience.tsx`, `tests/e2e/experience.spec.ts`
- Modify: `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `experience`, `education`, `certificates`, `formatPeriod`, `t`, `SectionHeading`, `StackItem`.
- Produces:
  - `<Chip>{children}</Chip>`
  - `STACK: Record<StackItem, { label: string; icon?: IconType }>`, `<StackList items={StackItem[]} label={string} />`
  - `<CertificatesDialog triggerLabel title closeLabel />`
  - `<Experience locale dict />`

- [ ] **Step 1: Write the failing e2e test**

`tests/e2e/experience.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('experience shows OKTICS and the formatted period', async ({ page }) => {
  await page.goto('/es');
  const section = page.locator('#experience');
  await expect(section.getByRole('heading', { level: 2 })).toHaveText('EXPERIENCIA.');
  await expect(section).toContainText('OKTICS');
  await expect(section).toContainText('FEB 2025 → ACTUALIDAD');
  await expect(section).toContainText('Col·legi Sant Miquel');
  await expect(section).not.toContainText('Trading');
});

test('certificates dialog opens and closes with Escape', async ({ page }) => {
  await page.goto('/es');
  const trigger = page.getByRole('button', { name: 'ver certificados ↗' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Certificados' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img')).toHaveCount(5);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx playwright test tests/e2e/experience.spec.ts`
Expected: FAIL, heading not found.

- [ ] **Step 3: Verify icon names exist in the installed react-icons**

Run:
```bash
for n in SiHtml5 SiCss SiCss3 SiJavascript SiTypescript SiReact SiNextdotjs SiTailwindcss SiDotnet SiNodedotjs SiPython SiMysql SiClaude SiVercel; do grep -q "export declare const $n:" node_modules/react-icons/si/index.d.ts && echo "OK $n" || echo "MISSING $n"; done
for n in TbBrandCSharp TbBrandVisualStudio; do grep -q "export declare const $n:" node_modules/react-icons/tb/index.d.ts && echo "OK $n" || echo "MISSING $n"; done
```
Use `SiCss` if present, otherwise `SiCss3`. For any other `MISSING` icon, leave `icon` undefined for that entry in Step 4 (the chip still shows the label).

- [ ] **Step 4: Implement Chip and StackList**

`components/ui/Chip.tsx`:
```tsx
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs">
      {children}
    </li>
  );
}
```

`components/ui/StackList.tsx`:
```tsx
import type { IconType } from 'react-icons';
import {
  SiClaude, SiCss, SiDotnet, SiHtml5, SiJavascript, SiMysql, SiNextdotjs,
  SiNodedotjs, SiPython, SiReact, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si';
import { TbBrandCSharp, TbBrandVisualStudio } from 'react-icons/tb';
import type { StackItem } from '@/content/types';
import { Chip } from './Chip';

export const STACK: Record<StackItem, { label: string; icon?: IconType }> = {
  html: { label: 'HTML', icon: SiHtml5 },
  css: { label: 'CSS', icon: SiCss },
  javascript: { label: 'JavaScript', icon: SiJavascript },
  typescript: { label: 'TypeScript', icon: SiTypescript },
  react: { label: 'React', icon: SiReact },
  nextjs: { label: 'Next.js', icon: SiNextdotjs },
  tailwind: { label: 'Tailwind', icon: SiTailwindcss },
  csharp: { label: 'C#', icon: TbBrandCSharp },
  dotnet: { label: '.NET', icon: SiDotnet },
  nodejs: { label: 'Node.js', icon: SiNodedotjs },
  python: { label: 'Python', icon: SiPython },
  sql: { label: 'SQL', icon: SiMysql },
  claude: { label: 'Claude API', icon: SiClaude },
  vercel: { label: 'Vercel', icon: SiVercel },
  visualstudio: { label: 'Visual Studio', icon: TbBrandVisualStudio },
};

export function StackList({ items, label }: { items: StackItem[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((key) => {
        const { label: name, icon: Icon } = STACK[key];
        return (
          <Chip key={key}>
            {Icon ? <Icon aria-hidden="true" className="size-3.5" /> : null}
            {name}
          </Chip>
        );
      })}
    </ul>
  );
}
```

(Adjust the import list to what Step 3 reported; remove an import and set `icon` undefined for any missing name.)

- [ ] **Step 5: Implement the certificates dialog**

`components/ui/CertificatesDialog.tsx`:
```tsx
'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { certificates } from '@/content/certificates';

export function CertificatesDialog({
  triggerLabel,
  title,
  closeLabel,
}: {
  triggerLabel: string;
  title: string;
  closeLabel: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex min-h-8 items-center text-accent hover:underline"
      >
        {triggerLabel}
      </button>
      <dialog
        ref={ref}
        aria-labelledby="certificates-title"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="m-auto w-[min(1000px,92vw)] max-h-[88dvh] rounded-xl border-2 border-border bg-bg p-0 text-fg backdrop:bg-black/80 [overscroll-behavior:contain]"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 id="certificates-title" className="text-xl font-medium">{title}</h3>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full border border-border"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="grid gap-6 p-6 sm:grid-cols-2">
          {certificates.map((c) => (
            <li key={c.image} className="flex flex-col gap-2">
              <Image
                src={c.image}
                alt={`${c.title} — ${c.issuer} ${c.year}`}
                width={820}
                height={580}
                sizes="(min-width: 640px) 460px, 92vw"
                className="h-auto w-full rounded-lg"
              />
              <p className="text-sm">
                {c.title} <span className="font-mono text-xs text-muted">· {c.issuer} {c.year}</span>
              </p>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
```

Before committing, open one certificate PNG and replace `width`/`height` with its real pixel size (e.g. `file public/certificates/frontend.png`), keeping the aspect ratio correct.

- [ ] **Step 6: Implement the Experience section**

`components/sections/Experience.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import { t } from '@/content/types';
import { formatPeriod } from '@/lib/format-period';
import { CertificatesDialog } from '@/components/ui/CertificatesDialog';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StackList } from '@/components/ui/StackList';

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const d = dict.experience;
  return (
    <section id="experience" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={1} title={d.title} />
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-8">
          {experience.map((job) => (
            <article key={job.company} className="card flex flex-col gap-5 p-6 md:p-10">
              <p className="font-mono text-[13px] text-muted">{formatPeriod(job.start, job.end, locale, d.now)}</p>
              <h3 className="text-[21px] font-medium md:text-[28px]">
                {t(job.role, locale)} · <span className="text-accent">{job.company}</span>
              </h3>
              <ul className="flex list-disc flex-col gap-2.5 pl-5 text-[15px] leading-relaxed text-fg/85 md:text-[17px]">
                {job.highlights.map((h) => (
                  <li key={h.es}>{t(h, locale)}</li>
                ))}
              </ul>
              <StackList items={job.stack} label={d.stack} />
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-mono text-[13px] text-muted">{d.education}</p>
          <ol className="border-b border-line">
            {education.map((e) => (
              <li key={e.center} className="flex flex-col gap-1 border-t border-line py-4">
                <span className={`font-mono text-xs ${e.highlight ? 'text-accent' : 'text-muted'}`}>
                  {formatPeriod(e.start, e.end, locale, d.now)}
                </span>
                <span className={e.highlight ? 'text-lg font-normal' : 'text-base'}>
                  {t(e.title, locale)} · {e.center}
                </span>
                {e.note ? <span className="text-sm text-muted">{t(e.note, locale)}</span> : null}
                {e.hasCertificates ? (
                  <CertificatesDialog triggerLabel={d.seeCertificates} title={d.certificatesTitle} closeLabel={d.close} />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Use it in the page**

In `app/[locale]/page.tsx`, add `import { Experience } from '@/components/sections/Experience';` and replace `<section id="experience" className="min-h-screen" />` with `<Experience locale={locale} dict={dict} />`.

- [ ] **Step 8: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test`
Expected: all pass.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat(experience): OKTICS card, education list and certificates dialog

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Projects section

**Files:**
- Create: `components/ui/ProjectCard.tsx`, `components/sections/Projects.tsx`, `tests/e2e/projects.spec.ts`
- Modify: `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `projects`, `Project`, `t`, `StackList`, `SectionHeading`, `ExternalLink`, `Dictionary`.
- Produces: `<ProjectCard project locale dict />`, `<Projects locale dict />`

- [ ] **Step 1: Write the failing e2e test**

`tests/e2e/projects.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('projects render in order with stack labels', async ({ page }) => {
  await page.goto('/es');
  const section = page.locator('#projects');
  await expect(section.getByRole('heading', { level: 3 })).toHaveText([
    'Espai Lila',
    'TAINA',
    'MTG Analyzer',
    'PESCII ><(((°>',
  ]);
  await expect(section).toContainText('EN DESARROLLO');
  await expect(section.getByRole('list', { name: 'Stack' }).first()).toContainText('HTML');
});

test('external project links open safely', async ({ page }) => {
  await page.goto('/es');
  const links = page.locator('#projects a[target="_blank"]');
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(6);
  for (let i = 0; i < count; i++) {
    await expect(links.nth(i)).toHaveAttribute('rel', 'noopener noreferrer');
  }
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx playwright test tests/e2e/projects.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Implement ProjectCard**

`components/ui/ProjectCard.tsx`:
```tsx
import Image from 'next/image';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { t, type Project } from '@/content/types';
import { ExternalLink } from './ExternalLink';
import { StackList } from './StackList';

function Media({ project, locale, className }: { project: Project; locale: Locale; className: string }) {
  if (project.image) {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={project.image.src}
          alt={t(project.image.alt, locale)}
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${className} bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--fg)_4%,transparent)_0_14px,color-mix(in_srgb,var(--fg)_8%,transparent)_14px_28px)]`}
    />
  );
}

function Links({ project, dict }: { project: Project; dict: Dictionary }) {
  return (
    <div className="mt-auto flex flex-wrap gap-5 text-[15px] font-normal">
      {project.link ? (
        <ExternalLink href={project.link.href} className="flex min-h-11 items-center hover:text-accent">
          {dict.projects[project.link.kind]}
        </ExternalLink>
      ) : null}
      {project.repo ? (
        <ExternalLink href={project.repo} className="flex min-h-11 items-center hover:text-accent">
          {dict.projects.code}
        </ExternalLink>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const title = (
    <h3 className={`text-2xl font-medium ${project.monoTitle ? 'font-mono' : ''} ${project.variant === 'featured' ? 'md:text-3xl' : ''}`}>
      {project.name}
    </h3>
  );
  const description = <p className="text-[15px] leading-relaxed text-muted md:text-base">{t(project.description, locale)}</p>;
  const stack = <StackList items={project.stack} label={dict.experience.stack} />;

  if (project.variant === 'featured') {
    return (
      <article className="card grid overflow-hidden md:col-span-2 lg:grid-cols-[3fr_2fr]">
        <Media project={project} locale={locale} className="min-h-56 lg:min-h-96" />
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <p className="font-mono text-xs text-accent">
            {dict.projects.featured}
            {project.client ? ` · ${t(project.client, locale)}` : ''}
          </p>
          {title}
          {description}
          {stack}
          <Links project={project} dict={dict} />
        </div>
      </article>
    );
  }

  if (project.variant === 'compact') {
    return (
      <article className="card flex flex-col gap-4 p-6 md:col-span-2 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex max-w-2xl flex-col gap-3">
          {title}
          {description}
          {stack}
        </div>
        <Links project={project} dict={dict} />
      </article>
    );
  }

  return (
    <article className="card flex flex-col overflow-hidden">
      <Media project={project} locale={locale} className="h-40 md:h-56" />
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <div className="flex items-center justify-between gap-3">
          {title}
          {project.status === 'in-progress' ? (
            <span className="rounded-full border border-accent px-2.5 py-1 font-mono text-[11px] text-accent">
              {dict.projects.inProgress}
            </span>
          ) : null}
        </div>
        {description}
        {stack}
        <Links project={project} dict={dict} />
      </div>
    </article>
  );
}
```

- [ ] **Step 4: Implement the section and use it**

`components/sections/Projects.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Projects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="projects" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={2} title={dict.projects.title} />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
        ))}
      </div>
    </section>
  );
}
```

In `app/[locale]/page.tsx`, import `Projects` and replace `<section id="projects" className="min-h-screen" />` with `<Projects locale={locale} dict={dict} />`.

- [ ] **Step 5: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test`
Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(projects): featured, card and compact project layouts

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: About and Contact sections

**Files:**
- Create: `components/sections/About.tsx`, `components/sections/Contact.tsx`, `tests/e2e/about-contact.spec.ts`
- Modify: `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `skills`, `site`, `t`, `SectionHeading`, `ExternalLink`, `Dictionary`, `Locale`.
- Produces: `<About locale dict />`, `<Contact locale dict />`

- [ ] **Step 1: Write the failing e2e test**

`tests/e2e/about-contact.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('about lists skills by group', async ({ page }) => {
  await page.goto('/en');
  const about = page.locator('#about');
  await expect(about.getByRole('heading', { level: 2 })).toHaveText('ABOUT ME.');
  await expect(about.locator('dt')).toHaveText(['FRONTEND', 'BACKEND', 'TOOLS']);
});

test('contact email is a real mailto link', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('#contact a[href="mailto:guillemvilapamies@gmail.com"]')).toBeVisible();
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx playwright test tests/e2e/about-contact.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Implement both sections**

`components/sections/About.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { skills } from '@/content/skills';
import { t } from '@/content/types';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="about" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={3} title={dict.about.title} />
      <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-[19px] leading-normal text-pretty md:text-2xl">{dict.about.lead}</p>
          <p className="text-[15px] leading-relaxed text-pretty text-muted md:text-[17px]">{dict.about.body}</p>
        </div>
        <dl className="border-b border-line">
          {skills.map((group) => (
            <div key={group.key} className="grid gap-1 border-t border-line py-4 md:grid-cols-[120px_1fr] md:gap-4">
              <dt className="pt-0.5 font-mono text-xs text-muted">{t(group.label, locale)}</dt>
              <dd className="text-[15px] leading-relaxed md:text-base">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
```

`components/sections/Contact.tsx`:
```tsx
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const link = 'flex min-h-11 items-center hover:text-accent';
  return (
    <section id="contact" className="grid items-end gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-30">
      <div className="flex flex-col gap-6">
        <SectionHeading index={4} title={dict.contact.title} />
        <p className="max-w-[460px] text-base leading-relaxed text-muted md:text-[19px]">{dict.contact.text}</p>
      </div>
      <div className="flex flex-col items-start gap-5">
        <a
          href={`mailto:${site.email}`}
          className="border-b-2 border-accent pb-1.5 text-[17px] font-normal [overflow-wrap:anywhere] md:text-2xl"
        >
          {site.email} →
        </a>
        <div className="flex flex-wrap gap-6 text-[15px] font-normal">
          <ExternalLink href={site.github} className={link}>GitHub ↗</ExternalLink>
          <ExternalLink href={site.linkedin} className={link}>LinkedIn ↗</ExternalLink>
          <a href={site.cv[locale]} download className={link}>{dict.contact.cv}</a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Finalise the page**

Replace `app/[locale]/page.tsx` with:
```tsx
import { notFound } from 'next/navigation';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main id="main" className="mx-auto max-w-[1200px] px-5 md:px-10">
      <Hero locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Projects locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
    </main>
  );
}
```

- [ ] **Step 5: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test`
Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(sections): about and contact

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: 404, console greeting and SEO

**Files:**
- Create: `app/[locale]/not-found.tsx`, `app/[locale]/[...rest]/page.tsx`, `components/layout/ConsoleGreeting.tsx`, `app/[locale]/opengraph-image.tsx`, `app/[locale]/icon.svg`, `app/sitemap.ts`, `app/robots.ts`, `tests/e2e/seo.spec.ts`
- Modify: `app/[locale]/layout.tsx`

**Interfaces:**
- Consumes: `site`, `getDictionary`, `isLocale`, `locales`, `Locale`.
- Produces: `generateMetadata` and `viewport` exports in the layout; `<ConsoleGreeting />`.

- [ ] **Step 1: Write the failing e2e test**

`tests/e2e/seo.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('metadata and hreflang per locale', async ({ page }) => {
  await page.goto('/en');
  await expect(page).toHaveTitle('Guillem Vila — Frontend Developer');
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', /\/es$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
});

test('sitemap and robots exist', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect((await request.get('/robots.txt')).status()).toBe(200);
});

test('unknown path shows the terminal 404', async ({ page }) => {
  const res = await page.goto('/es/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('No such file or directory')).toBeVisible();
  await expect(page.getByRole('link', { name: /cd ~/ })).toHaveAttribute('href', '/es');
});
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `npx playwright test tests/e2e/seo.spec.ts`
Expected: FAIL.

- [ ] **Step 3: Add metadata and viewport to the layout**

In `app/[locale]/layout.tsx` add these imports and exports (keep the rest of the file):
```tsx
import type { Metadata, Viewport } from 'next';
import { site } from '@/content/site';
import { ConsoleGreeting } from '@/components/layout/ConsoleGreeting';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { es: '/es', en: '/en', 'x-default': '/es' },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      siteName: site.name,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: dict.meta.title, description: dict.meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark light',
};
```

and render `<ConsoleGreeting />` right after `<Footer ... />` inside `<Providers>`.

- [ ] **Step 4: Implement the remaining files**

`components/layout/ConsoleGreeting.tsx`:
```tsx
'use client';
import { useEffect } from 'react';
import { site } from '@/content/site';

let greeted = false;

export function ConsoleGreeting() {
  useEffect(() => {
    if (greeted || process.env.NODE_ENV !== 'production') return;
    greeted = true;
    console.log(
      `%c./GV2027\n%c><(((°>  ¿Curioseando el código? → ${site.repo}`,
      'font: 600 20px monospace; color: #c4a7e7',
      'font: 12px monospace; color: #ededed',
    );
  }, []);
  return null;
}
```

`app/[locale]/not-found.tsx`:
```tsx
'use client';
import { usePathname } from 'next/navigation';
import { isLocale, defaultLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split('/')[1] ?? '';
  const locale = isLocale(segment) ? segment : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <main id="main" className="mx-auto flex min-h-[70svh] max-w-[1200px] flex-col justify-center gap-6 px-5 font-mono md:px-10">
      <p className="text-sm text-muted">guillem@portfolio:~$ cd {pathname}</p>
      <h1 className="text-2xl md:text-4xl">
        bash: cd: {pathname}: <span className="text-accent">{dict.notFound.message}</span>
      </h1>
      <a href={`/${locale}`} className="pill self-start font-sans">{dict.notFound.home}</a>
    </main>
  );
}
```

`app/[locale]/[...rest]/page.tsx`:
```tsx
import { notFound } from 'next/navigation';

export default function CatchAll() {
  notFound();
}
```

`app/[locale]/icon.svg`:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#000"/><text x="32" y="42" font-family="monospace" font-size="28" font-weight="700" text-anchor="middle" fill="#ededed">./</text></svg>
```

`app/[locale]/opengraph-image.tsx`:
```tsx
import { ImageResponse } from 'next/og';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : 'es');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#000', color: '#ededed', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, gap: 24 }}>
        <div style={{ fontSize: 28, color: '#c4a7e7', fontFamily: 'monospace' }}>./GV2027</div>
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>Guillem Vila.</div>
        <div style={{ fontSize: 36, opacity: 0.8 }}>{dict.hero.role}</div>
      </div>
    ),
    size,
  );
}
```

`app/sitemap.ts`:
```ts
import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified: new Date(),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}`])) },
  }));
}
```

`app/robots.ts`:
```ts
import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` };
}
```

- [ ] **Step 5: Verify**

Run: `npm run lint && npm run typecheck && npx playwright test`
Expected: all pass. `sitemap.ts` and `robots.ts` stay in `app/` (the `proxy.ts` matcher already skips paths containing a dot). If the build reports that they need a root layout, stop and report the exact error instead of guessing.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(seo): metadata, OG image, sitemap, robots, 404 and console greeting

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Responsive and quality gate, README

**Files:**
- Create: `tests/e2e/quality.spec.ts`
- Modify: `README.md`

**Interfaces:**
- Consumes: the whole site.
- Produces: final verification evidence.

- [ ] **Step 1: Write the quality e2e test**

`tests/e2e/quality.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

for (const width of [375, 768, 1280]) {
  for (const locale of ['es', 'en']) {
    test(`no horizontal overflow and no console errors at ${width}px (${locale})`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('one main and one h1', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('section headings are not hidden under the sticky header', async ({ page }) => {
  await page.goto('/es#projects');
  const header = await page.locator('header').boundingBox();
  const heading = await page.locator('#projects h2').boundingBox();
  expect((heading?.y ?? 0)).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? 0));
});
```

- [ ] **Step 2: Run it and fix any failure at its root**

Run: `npx playwright test tests/e2e/quality.spec.ts`
Expected: all pass. Any overflow must be fixed in the offending component (find it with `[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth)`), never with `overflow-x: hidden` on `body`.

- [ ] **Step 3: Check bundle size**

Run: `npm run build`
Expected: the `/[locale]` route's "First Load JS" is under 100 kB. If it is over, report the number and the largest chunks instead of guessing.

- [ ] **Step 4: Rewrite the README**

`README.md`:
```markdown
# Guillem Vila — Portfolio

Frontend Developer en [OKTICS](#). Portfolio personal en castellano e inglés.

**Web:** https://portfoliogv2024.vercel.app

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Editar el contenido

Todo el contenido está en `content/` (experiencia, formación, proyectos, skills, certificados) y los textos de la interfaz en `i18n/dictionaries/`. Cada texto tiene versión `es` y `en`.

- Nuevo proyecto: añade un objeto a `content/projects.ts` y su captura en `public/projects/`.
- Nuevo CV: sustituye `public/cv/guillem-vila-cv-es.pdf` y `-en.pdf`.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tests unitarios (Vitest)
npm run test:e2e   # tests end-to-end (Playwright)
npm run lint && npm run typecheck
```
```

- [ ] **Step 5: Full verification**

Run: `npm test && npm run lint && npm run typecheck && npx playwright test`
Expected: everything passes. Then compare `/es` at 1280px and 390px against the design canvas and list any visual differences for Guillem.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "test: responsive and quality gate; docs: new README

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 7: Hand over**

Report to Guillem: test results, First Load JS size, visual differences vs the canvas, and the pending items from the spec §13 (screenshots, measurable OKTICS achievement, English review, new CV). Ask before pushing the branch or deploying a Vercel preview.
