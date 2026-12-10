'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { formatPrice } from '@/lib/format';
import { fill } from '@/lib/i18n';
import { useSettings } from '@/components/providers/SettingsProvider';
import type { Totals } from '@/lib/cart';
import type { FulfilmentMethod } from '@/types';

export function CartSummary({ totals, method }: { totals: Totals; method: FulfilmentMethod }) {
  const { locale, t } = useI18n();
  const restaurant = useSettings();
  const isDelivery = method === 'delivery';
  const progress = Math.min(100, (totals.subtotal / restaurant.delivery.freeFrom) * 100);
  return (
    <div className="space-y-3">
      {isDelivery ? (
        <div>
          <p className="text-sm font-medium text-olive-700">
            {totals.freeDeliveryRemaining > 0
              ? fill(t.cart.freeDeliveryHint, { amount: formatPrice(totals.freeDeliveryRemaining, locale) })
              : t.cart.freeDeliveryReached}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-beige-200" aria-hidden>
            <div className="h-full rounded-full bg-olive-500 transition-[width] duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : null}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between text-ink-soft">
          <dt>{t.cart.subtotal}</dt>
          <dd className="tabular-nums">{formatPrice(totals.subtotal, locale)}</dd>
        </div>
        {isDelivery ? (
          <div className="flex justify-between text-ink-soft">
            <dt>{t.cart.delivery}</dt>
            <dd className="tabular-nums">{totals.deliveryFee === 0 ? t.cart.deliveryFree : formatPrice(totals.deliveryFee, locale)}</dd>
          </div>
        ) : null}
        <div className="flex justify-between border-t border-beige-200 pt-3 text-base font-semibold text-ink">
          <dt>{t.cart.total}</dt>
          <dd className="tabular-nums">{formatPrice(totals.total, locale)}</dd>
        </div>
      </dl>
    </div>
  );
}
