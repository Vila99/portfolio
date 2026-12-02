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
