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
