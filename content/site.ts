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
