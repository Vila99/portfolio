'use client';
import { useActiveSection } from '@/lib/use-active-section';
import type { SectionId } from '@/content/site';

export type NavItem = { id: SectionId; label: string };

export function NavLinks({ items, locale }: { items: NavItem[]; locale: string }) {
  const active = useActiveSection(items.map((i) => i.id));
  return (
    <ul className="flex items-center gap-8 text-[13px] tracking-[0.08em]">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`/${locale}#${item.id}`}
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
