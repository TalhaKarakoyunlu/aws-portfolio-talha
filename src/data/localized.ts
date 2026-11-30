import type { Locale } from '@/locales/types';

/** A value written once per site language. */
export type Localized<T> = Record<Locale, T>;

const MONTHS: Localized<string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
};

const PRESENT: Localized<string> = { en: 'Present', tr: 'Devam ediyor' };

/** Formats a `YYYY-MM` value as e.g. "Feb 2025" / "Şub 2025". */
export const formatMonth = (value: string, locale: Locale) => {
  const [year, month] = value.split('-');
  return `${MONTHS[locale][Number(month) - 1]} ${year}`;
};

export const formatRange = (start: string, end: string | undefined, locale: Locale) =>
  `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : PRESENT[locale]}`;
