import Image from 'next/image';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { t, type Project } from '@/content/types';
import { ExternalLink } from './ExternalLink';
import { StackList } from './StackList';

function Media({ project, locale, className }: { project: Project; locale: Locale; className: string }) {
  // Framed variant: whole screenshot at its own aspect ratio, no cropping.
  if (project.image?.width && project.image.height) {
    return (
      <div className={`flex items-center justify-center bg-fg/[0.04] p-5 md:p-8 ${className}`}>
        <Image
          src={project.image.src}
          alt={t(project.image.alt, locale)}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-auto w-full rounded-md border border-line"
        />
      </div>
    );
  }
  if (project.image) {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={project.image.src}
          alt={t(project.image.alt, locale)}
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${className} bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--fg)_4%,transparent)_0_14px,color-mix(in_srgb,var(--fg)_8%,transparent)_14px_28px)]`}
    />
  );
}

function Links({ project, dict }: { project: Project; dict: Dictionary }) {
  return (
    <div className="mt-auto flex flex-wrap gap-5 text-[15px] font-normal">
      {project.link ? (
        <ExternalLink href={project.link.href} className="flex min-h-11 items-center hover:text-accent">
          {dict.projects[project.link.kind]}
        </ExternalLink>
      ) : null}
      {project.repo ? (
        <ExternalLink href={project.repo} className="flex min-h-11 items-center hover:text-accent">
          {dict.projects.code}
        </ExternalLink>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const title = (
    <h3 className={['text-2xl font-medium', project.monoTitle && 'font-mono', project.variant === 'featured' && 'md:text-3xl'].filter(Boolean).join(' ')}>
      {project.name}
    </h3>
  );
  const description = <p className="text-[15px] leading-relaxed text-muted md:text-base">{t(project.description, locale)}</p>;
  const stack = <StackList items={project.stack} label={dict.experience.stack} />;

  if (project.variant === 'featured') {
    return (
      <article className="card grid overflow-hidden md:col-span-2 lg:grid-cols-[3fr_2fr]">
        <Media project={project} locale={locale} className="min-h-56" />
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <p className="font-mono text-xs text-accent">
            {dict.projects.featured}
            {project.client ? ` · ${t(project.client, locale)}` : ''}
          </p>
          {title}
          {description}
          {stack}
          <Links project={project} dict={dict} />
        </div>
      </article>
    );
  }

  if (project.variant === 'compact') {
    return (
      <article className="card flex flex-col gap-4 p-6 md:col-span-2 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex max-w-2xl flex-col gap-3">
          {title}
          {description}
          {stack}
        </div>
        <Links project={project} dict={dict} />
      </article>
    );
  }

  return (
    <article className="card flex flex-col overflow-hidden">
      <Media project={project} locale={locale} className="h-40 md:h-56" />
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <div className="flex items-center justify-between gap-3">
          {title}
          {project.status === 'in-progress' ? (
            <span className="rounded-full border border-accent px-2.5 py-1 font-mono text-[11px] text-accent">
              {dict.projects.inProgress}
            </span>
          ) : null}
        </div>
        {description}
        {stack}
        <Links project={project} dict={dict} />
      </div>
    </article>
  );
}
