import { defaultLocale, isLocale, type Locale } from './config';

export function pickLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  if (cookie && isLocale(cookie)) return cookie;
  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(',')
      .map((part) => {
        const [tag, q] = part.trim().split(';q=');
        return { base: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);
    for (const { base } of ranked) if (isLocale(base)) return base;
  }
  return defaultLocale;
}
