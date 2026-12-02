'use client';
import { usePathname } from 'next/navigation';
import { isLocale, defaultLocale } from '@/i18n/config';
import { notFoundStrings } from '@/i18n/dictionaries/not-found';

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split('/')[1] ?? '';
  const locale = isLocale(segment) ? segment : defaultLocale;
  const strings = notFoundStrings[locale];

  return (
    <main id="main" className="mx-auto flex min-h-[70svh] max-w-[1200px] flex-col justify-center gap-6 px-5 font-mono md:px-10">
      <p className="text-sm text-muted">guillem@portfolio:~$ cd {pathname}</p>
      <h1 className="text-2xl md:text-4xl">
        bash: cd: {pathname}: <span className="text-accent">{strings.message}</span>
      </h1>
      <a href={`/${locale}`} className="pill self-start font-sans">{strings.home}</a>
    </main>
  );
}
