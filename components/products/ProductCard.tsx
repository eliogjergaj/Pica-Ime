'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { useI18n } from '@/components/providers/I18nProvider';
import { formatPrice } from '@/lib/format';
import { fill } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import type { LocalizedProduct } from '@/types';
import { DietIcons, ProductBadge } from './ProductBadges';
import { SizeSelector } from './SizeSelector';

interface Props {
  product: LocalizedProduct;
  onOpen: (product: LocalizedProduct, sizeId: string) => void;
  showSizes?: boolean;
  priority?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export function ProductCard({ product, onOpen, showSizes = true, priority, headingLevel: H = 'h3' }: Props) {
  const { locale, t } = useI18n();
  const { add } = useCart();
  const defaultSize = product.sizes.find((s) => s.id === 'm') ?? product.sizes[0]!;
  const [sizeId, setSizeId] = useState(defaultSize.id);
  const size = product.sizes.find((s) => s.id === sizeId) ?? defaultSize;
  const minPrice = Math.min(...product.sizes.map((s) => s.price));
  const multipleSizes = product.sizes.length > 1;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-card ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={() => onOpen(product, sizeId)}
        className="relative block aspect-[4/3] overflow-hidden bg-beige-200"
        aria-label={fill(t.product.detailsOf, { name: product.name })}
        tabIndex={-1}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 left-3 flex gap-2">
          <ProductBadge product={product} t={t.product} />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <H className="font-display text-xl leading-tight font-medium text-ink">
            <button type="button" onClick={() => onOpen(product, sizeId)} className="-my-1.5 py-1.5 text-left transition hover:text-tomato-700">
              {product.name}
            </button>
          </H>
          <p className="shrink-0 pt-0.5 text-right">
            {multipleSizes && !showSizes ? <span className="block text-[0.7rem] text-ink-muted uppercase">{t.product.from}</span> : null}
            <span className="font-semibold text-tomato-700 tabular-nums">{formatPrice(showSizes ? size.price : minPrice, locale)}</span>
          </p>
        </div>
        <div className="mt-2">
          <DietIcons product={product} t={t.product} />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{product.shortDescription}</p>

        <div className="mt-auto pt-4">
          {showSizes && multipleSizes ? (
            <div className="mb-4">
              <SizeSelector sizes={product.sizes} value={sizeId} onChange={setSizeId} legend={t.product.chooseSize} locale={locale} variant="compact" />
            </div>
          ) : null}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!product.available}
              onClick={() => add({ kind: 'product', refId: product.id, sizeId: showSizes ? size.id : defaultSize.id })}
              className={cn(
                'inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-tomato-600 px-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-tomato-700 active:scale-[0.98] disabled:opacity-50',
              )}
            >
              <Plus className="size-4" aria-hidden />
              {product.available ? t.product.addToCart : t.product.unavailable}
            </button>
            <button
              type="button"
              onClick={() => onOpen(product, sizeId)}
              className="inline-flex h-11 shrink-0 items-center rounded-full border border-ink/15 px-3.5 text-sm font-semibold whitespace-nowrap text-ink transition hover:border-ink/40"
            >
              {t.product.viewDetails}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
