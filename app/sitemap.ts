import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified: new Date(),
    alternates: { languages: { ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}`])), 'x-default': `${site.url}/es` } },
  }));
}
