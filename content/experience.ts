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
