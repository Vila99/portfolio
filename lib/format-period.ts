import type { Locale } from '@/i18n/config';

function formatMonth(value: string, locale: Locale): string {
  const [y, m] = value.split('-').map(Number);
  const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, 1)))
    .replace('.', '')
    .toUpperCase();
  return `${month} ${y}`;
}

function formatPoint(value: string | number, locale: Locale): string {
  return typeof value === 'number' ? String(value) : formatMonth(value, locale);
}

export function formatPeriod(
  start: string | number,
  end: string | number | null,
  locale: Locale,
  nowLabel: string,
): string {
  if (end !== null && start === end) return formatPoint(start, locale);
  const to = end === null ? nowLabel : formatPoint(end, locale);
  return `${formatPoint(start, locale)} → ${to}`;
}
