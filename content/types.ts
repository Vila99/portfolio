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
  image?: { src: string; alt: Localized; width?: number; height?: number };
  client?: Localized;
  status?: 'in-progress';
  variant: 'featured' | 'card' | 'compact';
  monoTitle?: boolean;
};

export type Certificate = { title: string; issuer: string; year: number; image: string };

export type SkillGroup = { key: 'frontend' | 'backend' | 'tools'; label: Localized; items: string[] };
