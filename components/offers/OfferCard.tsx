'use client';

import Image from 'next/image';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { useI18n } from '@/components/providers/I18nProvider';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { LocalizedOffer } from '@/types';

export function OfferCard({ offer, detailed = false, headingLevel: H = 'h3' }: { offer: LocalizedOffer; detailed?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const { locale, t } = useI18n();
  const { add } = useCart();
  return (
    <article className={cn('group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-card ring-1 ring-ink/5', detailed && 'lg:flex-row')}>
      <div className={cn('relative aspect-[16/10] overflow-hidden bg-beige-200', detailed && 'lg:aspect-auto lg:w-[46%] lg:shrink-0')}>
        <Image
          src={offer.image}
          alt={offer.imageAlt}
          fill
          sizes={detailed ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-tomato-600 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase shadow">
          {offer.highlight}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <H className="font-display text-2xl font-medium tracking-tight">{offer.title}</H>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{offer.description}</p>

        {detailed ? (
          <>
            <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">{t.offersSection.includes}</p>
            <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
              {offer.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-olive-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            {offer.conditions ? (
              <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-xs leading-relaxed text-ink-soft">
                <strong className="font-semibold text-ink">{t.offersSection.conditions}: </strong>
                {offer.conditions}
              </p>
            ) : null}
          </>
        ) : null}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <p>
            {offer.originalPrice ? (
              <span className="block text-sm text-ink-muted line-through">
                <span className="sr-only">{t.offersSection.regularPrice}: </span>
                {formatPrice(offer.originalPrice, locale)}
              </span>
            ) : null}
            <span className="font-display text-3xl font-semibold text-tomato-700 tabular-nums">{formatPrice(offer.price, locale)}</span>
          </p>
          <button
            type="button"
            onClick={() => add({ kind: 'offer', refId: offer.id, sizeId: null })}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-tomato-700 active:scale-[0.98]"
          >
            <ShoppingBag className="size-4" aria-hidden />
            {t.offersSection.order}
          </button>
        </div>
      </div>
    </article>
  );
}
