import type { Locale } from '@/i18n/config';
import { formatPrice } from '@/lib/format';

export function Price({ amount, locale, className }: { amount: number; locale: Locale; className?: string }) {
  return <span className={className}>{formatPrice(amount, locale)}</span>;
}
