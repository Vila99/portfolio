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
