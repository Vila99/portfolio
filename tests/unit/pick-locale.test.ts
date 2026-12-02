import { describe, it, expect } from 'vitest';
import { pickLocale } from '@/i18n/pick-locale';

describe('pickLocale', () => {
  it('prefers a valid cookie', () => {
    expect(pickLocale('en', 'es-ES,es;q=0.9')).toBe('en');
  });
  it('ignores an invalid cookie', () => {
    expect(pickLocale('fr', 'en-US,en;q=0.9')).toBe('en');
  });
  it('uses the highest-q supported language', () => {
    expect(pickLocale(undefined, 'fr-FR,fr;q=0.9,en;q=0.8,es;q=0.7')).toBe('en');
  });
  it('falls back to es', () => {
    expect(pickLocale(undefined, 'de-DE,de;q=0.9')).toBe('es');
    expect(pickLocale(undefined, null)).toBe('es');
  });
  it('treats q=0 as not acceptable', () => {
    expect(pickLocale(undefined, 'fr,en;q=0')).toBe('es');
  });
  it('tolerates whitespace and case around q', () => {
    expect(pickLocale(undefined, 'en; q=0.9, es; q=0.8')).toBe('en');
    expect(pickLocale(undefined, 'es;Q=0.5, en;Q=0.9')).toBe('en');
  });
  it('treats malformed q as not acceptable', () => {
    expect(pickLocale(undefined, 'en;q=abc,es;q=0.5')).toBe('es');
  });
});
