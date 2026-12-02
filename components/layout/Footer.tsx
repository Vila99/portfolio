import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other: Locale = locale === 'es' ? 'en' : 'es';
  const updated = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(new Date());
  const year = new Date().getFullYear();
  const link = 'text-muted hover:text-fg min-h-11 flex items-center';
  const heading = 'mb-1 font-mono text-xs text-accent';

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-5 pt-16 pb-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:px-10">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <a href={`/${locale}#top`} className="inline-flex min-h-11 items-center font-mono text-lg font-medium">./GV2027</a>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{dict.footer.tagline}</p>
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            status: 200 OK
          </p>
        </div>
        <nav aria-label={dict.footer.sections} className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.sections}</p>
          <a className={link} href={`/${locale}#experience`}>{dict.nav.experience}</a>
          <a className={link} href={`/${locale}#projects`}>{dict.nav.projects}</a>
          <a className={link} href={`/${locale}#about`}>{dict.nav.about}</a>
          <a className={link} href={`/${locale}#contact`}>{dict.nav.contact}</a>
        </nav>
        <div className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.connect}</p>
          <ExternalLink className={link} href={site.github}>GitHub ↗</ExternalLink>
          <ExternalLink className={link} href={site.linkedin}>LinkedIn ↗</ExternalLink>
          <a className={link} href={`mailto:${site.email}`}>Email</a>
        </div>
        <div className="flex flex-col text-sm">
          <p className={heading}>{dict.footer.resources}</p>
          <a className={link} href={site.cv[locale]} download>{dict.footer.cv}</a>
          <a className={link} href={`/${other}`} hrefLang={other}>{dict.footer.otherLanguage}</a>
          <ExternalLink className={link} href={site.repo}>{dict.footer.source}</ExternalLink>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-5 pt-5 pb-8 font-mono text-xs text-muted md:px-10">
        <span>© {year} {site.name} · Next.js + Vercel · {dict.footer.updated}: {updated}</span>
        <a href={`/${locale}#top`} className="inline-flex min-h-11 items-center hover:text-fg">{dict.footer.backToTop}</a>
      </div>
    </footer>
  );
}
