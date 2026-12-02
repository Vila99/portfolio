import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { skills } from '@/content/skills';
import { t } from '@/content/types';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="about" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={3} title={dict.about.title} />
      <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-[19px] leading-normal text-pretty md:text-2xl">{dict.about.lead}</p>
          <p className="text-[15px] leading-relaxed text-pretty text-muted md:text-[17px]">{dict.about.body}</p>
        </div>
        <dl className="border-b border-line">
          {skills.map((group) => (
            <div key={group.key} className="grid gap-1 border-t border-line py-4 md:grid-cols-[120px_1fr] md:gap-4">
              <dt className="pt-0.5 font-mono text-xs text-muted">{t(group.label, locale)}</dt>
              <dd className="text-[15px] leading-relaxed md:text-base">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
