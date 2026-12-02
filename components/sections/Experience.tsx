import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import { t } from '@/content/types';
import { formatPeriod } from '@/lib/format-period';
import { CertificatesDialog } from '@/components/ui/CertificatesDialog';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StackList } from '@/components/ui/StackList';

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const d = dict.experience;
  return (
    <section id="experience" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={1} title={d.title} />
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-8">
          {experience.map((job) => (
            <article key={job.company} className="card flex flex-col gap-5 p-6 md:p-10">
              <p className="font-mono text-[13px] text-muted">{formatPeriod(job.start, job.end, locale, d.now)}</p>
              <h3 className="text-[21px] font-medium md:text-[28px]">
                {t(job.role, locale)} · <span className="text-accent">{job.company}</span>
              </h3>
              <ul className="flex list-disc flex-col gap-2.5 pl-5 text-[15px] leading-relaxed text-fg/85 md:text-[17px]">
                {job.highlights.map((h) => (
                  <li key={h.es}>{t(h, locale)}</li>
                ))}
              </ul>
              <StackList items={job.stack} label={d.stack} />
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-mono text-[13px] text-muted">{d.education}</p>
          <ol className="border-b border-line">
            {education.map((e) => (
              <li key={e.center} className="flex flex-col gap-1 border-t border-line py-4">
                <span className={`font-mono text-xs ${e.highlight ? 'text-accent' : 'text-muted'}`}>
                  {formatPeriod(e.start, e.end, locale, d.now)}
                </span>
                <span className={e.highlight ? 'text-lg font-normal' : 'text-base'}>
                  {t(e.title, locale)} · {e.center}
                </span>
                {e.note ? <span className="text-sm text-muted">{t(e.note, locale)}</span> : null}
                {e.hasCertificates ? (
                  <CertificatesDialog triggerLabel={d.seeCertificates} title={d.certificatesTitle} closeLabel={d.close} />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
