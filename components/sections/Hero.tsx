import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { site } from '@/content/site';
import { Typewriter } from '@/components/ui/Typewriter';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-73px)] flex-col items-center justify-center gap-6 border-b border-line py-20 text-center"
    >
      <h1 className="min-h-[2.1em] text-[clamp(52px,9vw,136px)] leading-none font-medium tracking-[-0.03em] md:min-h-[1.1em]">
        <span className="sr-only">{site.name}</span>
        <Typewriter phrases={dict.hero.phrases} />
      </h1>
      <p className="text-lg font-normal md:text-[22px]">{dict.hero.role}</p>
      <p className="max-w-[620px] text-base leading-relaxed text-balance text-muted md:text-xl">{dict.hero.tagline}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <a className="pill" href={site.cv[locale]} download>
          {dict.hero.cv}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
        </a>
        <a className="pill pill-ghost" href={`/${locale}#projects`}>{dict.hero.seeProjects}</a>
      </div>
      <a href={`/${locale}#experience`} className="bob absolute bottom-5 inline-flex min-h-11 items-center font-mono text-xs text-muted">{dict.hero.scrollHint}</a>
    </section>
  );
}
