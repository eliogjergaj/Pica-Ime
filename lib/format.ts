import type { Locale } from '@/i18n/config';

/**
 * Formats an ALL amount: "1 250 lekë" (sq) / "1,250 ALL" (en).
 * Deliberately not Intl-based: server (Node ICU) and browsers can differ in grouping characters,
 * which would cause hydration mismatches on pre-rendered pages.
 */
export function formatPrice(amount: number, locale: Locale): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  const digits = Math.abs(rounded).toString();
  const separator = locale === 'sq' ? ' ' : ',';
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return locale === 'sq' ? `${sign}${grouped} lekë` : `${sign}${grouped} ALL`;
}
