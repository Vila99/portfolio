import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Projects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="projects" className="flex flex-col gap-14 border-b border-line py-20 md:py-30">
      <SectionHeading index={2} title={dict.projects.title} />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
        ))}
      </div>
    </section>
  );
}
