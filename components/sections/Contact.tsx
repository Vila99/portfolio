import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const link = 'flex min-h-11 items-center hover:text-accent';
  return (
    <section id="contact" className="grid items-end gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-30">
      <div className="flex flex-col gap-6">
        <SectionHeading index={4} title={dict.contact.title} />
        <p className="max-w-[460px] text-base leading-relaxed text-muted md:text-[19px]">{dict.contact.text}</p>
      </div>
      <div className="flex flex-col items-start gap-5">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex min-h-11 items-center underline decoration-accent decoration-2 underline-offset-8 text-[17px] font-normal [overflow-wrap:anywhere] md:text-2xl"
        >
          {site.email} →
        </a>
        <div className="flex flex-wrap gap-6 text-[15px] font-normal">
          <ExternalLink href={site.github} className={link}>GitHub ↗</ExternalLink>
          <ExternalLink href={site.linkedin} className={link}>LinkedIn ↗</ExternalLink>
          <a href={site.cv[locale]} download className={link}>{dict.contact.cv}</a>
        </div>
      </div>
    </section>
  );
}
