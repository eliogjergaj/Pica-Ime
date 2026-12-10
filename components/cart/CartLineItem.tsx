'use client';

import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { useCart } from './CartProvider';
import { QuantityStepper } from './QuantityStepper';
import { useI18n } from '@/components/providers/I18nProvider';
import { formatPrice } from '@/lib/format';
import { fill } from '@/lib/i18n';
import type { ResolvedCartLine } from '@/types';

export function CartLineItem({ line, editable = true }: { line: ResolvedCartLine; editable?: boolean }) {
  const { locale, t } = useI18n();
  const { setQuantity, remove } = useCart();
  return (
    <li className="flex gap-4 py-4">
      <div className="relative size-18 shrink-0 overflow-hidden rounded-xl bg-beige-200">
        <Image src={line.image} alt="" fill sizes="72px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {line.kind === 'offer' ? (
              <span className="mb-1 inline-block rounded-full bg-olive-50 px-2 py-0.5 text-[0.7rem] font-semibold text-olive-700">
                {t.cart.offerLabel}
              </span>
            ) : null}
            <p className="font-semibold leading-snug text-ink">{line.name}</p>
            {line.sizeLabel ? <p className="text-sm text-ink-muted">{line.sizeLabel}</p> : null}
          </div>
          <p className="shrink-0 font-semibold tabular-nums">{formatPrice(line.lineTotal, locale)}</p>
        </div>
        {editable ? (
          <div className="mt-3 flex items-center justify-between">
            <QuantityStepper
              size="sm"
              value={line.quantity}
              onChange={(q) => setQuantity(line.key, q)}
              labels={{ increase: t.product.increase, decrease: t.product.decrease, quantity: t.product.quantity }}
            />
            <button
              type="button"
              onClick={() => remove(line.key)}
              className="grid size-9 place-items-center rounded-full text-ink-muted transition hover:bg-tomato-50 hover:text-tomato-700"
              aria-label={fill(t.cart.remove, { name: line.name })}
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </div>
        ) : (
          <p className="mt-1 text-sm text-ink-muted tabular-nums">
            {line.quantity} × {formatPrice(line.unitPrice, locale)}
          </p>
        )}
      </div>
    </li>
  );
}
