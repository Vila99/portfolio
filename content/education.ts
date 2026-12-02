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
