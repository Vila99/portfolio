# Guillem Vila — Portfolio

Frontend Developer en OKTICS. Portfolio personal en castellano e inglés.

**Web:** https://portfoliogv2024.vercel.app

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Editar el contenido

Todo el contenido está en `content/` (experiencia, formación, proyectos, skills, certificados) y los textos de la interfaz en `i18n/dictionaries/`. Cada texto tiene versión `es` y `en`.

- Nuevo proyecto: añade un objeto a `content/projects.ts` y su captura en `public/projects/`.
- CV: edita `cv/cv.html` y ejecuta `npm run cv` (genera `public/cv/guillem-vila-cv-{es,en}.pdf`, A4 de una página).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tests unitarios (Vitest)
npm run test:e2e   # tests end-to-end (Playwright)
npm run lint && npm run typecheck
```
