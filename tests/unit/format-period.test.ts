import { describe, it, expect } from 'vitest';
import { formatPeriod } from '@/lib/format-period';

describe('formatPeriod', () => {
  it('formats month periods in Spanish', () => {
    expect(formatPeriod('2025-02', null, 'es', 'ACTUALIDAD')).toBe('FEB 2025 → ACTUALIDAD');
  });
  it('formats month periods in English', () => {
    expect(formatPeriod('2025-02', null, 'en', 'PRESENT')).toBe('FEB 2025 → PRESENT');
  });
  it('formats year ranges', () => {
    expect(formatPeriod(2017, 2021, 'es', 'ACTUALIDAD')).toBe('2017 → 2021');
  });
  it('formats a single year', () => {
    expect(formatPeriod(2024, 2024, 'es', 'ACTUALIDAD')).toBe('2024');
  });
});
