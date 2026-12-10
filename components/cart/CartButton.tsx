'use client';

import { ShoppingBag } from 'lucide-react';
import { useCart } from './CartProvider';
import { useI18n } from '@/components/providers/I18nProvider';
import { fill } from '@/lib/i18n';
import { cn } from '@/lib/cn';

export function CartButton({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useI18n();
  const { totals, open, hydrated } = useCart();
  const count = hydrated ? totals.itemCount : 0;
  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      aria-label={count ? fill(t.nav.cartWithCount, { count }) : t.nav.cart}
      className={cn(
        'relative grid size-11 place-items-center rounded-full transition',
        tone === 'light' ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5',
      )}
    >
      <ShoppingBag className="size-[1.35rem]" aria-hidden />
      {count > 0 ? (
        <span key={count} className="absolute top-0.5 right-0.5 grid min-w-5 animate-pop place-items-center rounded-full bg-tomato-600 px-1 text-[0.68rem] leading-5 font-bold text-white tabular-nums">
          {count}
        </span>
      ) : null}
    </button>
  );
}
