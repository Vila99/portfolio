import type { Locale } from '../config';

export const notFoundStrings: Record<Locale, { message: string; home: string }> = {
  es: { message: 'No such file or directory', home: 'cd ~ (volver al inicio)' },
  en: { message: 'No such file or directory', home: 'cd ~ (back home)' },
};
