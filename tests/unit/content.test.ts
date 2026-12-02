import { describe, it, expect } from 'vitest';
import { experience } from '@/content/experience';
import { education } from '@/content/education';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';
import type { Localized } from '@/content/types';

function assertLocalized(value: Localized, where: string) {
  expect(value.es.trim(), `${where} (es)`).not.toBe('');
  expect(value.en.trim(), `${where} (en)`).not.toBe('');
}

describe('content', () => {
  it('has both languages everywhere', () => {
    experience.forEach((e, i) => {
      assertLocalized(e.role, `experience[${i}].role`);
      e.highlights.forEach((h, j) => assertLocalized(h, `experience[${i}].highlights[${j}]`));
    });
    education.forEach((e, i) => assertLocalized(e.title, `education[${i}].title`));
    projects.forEach((p) => assertLocalized(p.description, `project ${p.slug}`));
    skills.forEach((s) => assertLocalized(s.label, `skills ${s.key}`));
  });

  it('uses https links and unique slugs', () => {
    const slugs = new Set<string>();
    for (const p of projects) {
      expect(slugs.has(p.slug)).toBe(false);
      slugs.add(p.slug);
      if (p.link) expect(p.link.href).toMatch(/^https:\/\//);
      if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it('has exactly one featured project, listed first', () => {
    expect(projects.filter((p) => p.variant === 'featured')).toHaveLength(1);
    expect(projects[0].variant).toBe('featured');
  });
});
