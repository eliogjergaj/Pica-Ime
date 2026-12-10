'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Info, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { QuantityStepper } from '@/components/cart/QuantityStepper';
import { useI18n } from '@/components/providers/I18nProvider';
import { formatPrice } from '@/lib/format';
import type { LocalizedProduct } from '@/types';
import { DietIcons, ProductBadge } from './ProductBadges';
import { SizeSelector } from './SizeSelector';

interface Props {
  product: LocalizedProduct | null;
  initialSizeId?: string;
  onClose: () => void;
}

export function ProductModal({ product, initialSizeId, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { locale, t } = useI18n();
  const { add } = useCart();
  const [sizeId, setSizeId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product) {
      setSizeId(initialSizeId && product.sizes.some((s) => s.id === initialSizeId) ? initialSizeId : product.sizes[0]!.id);
      setQuantity(1);
      if (!d.open) d.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (d.open) {
      d.close();
    }
  }, [product, initialSizeId]);

  const size = product?.sizes.find((s) => s.id === sizeId) ?? product?.sizes[0];

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="product-modal-title"
      className="m-auto max-h-[100dvh] w-full max-w-4xl bg-transparent p-0 backdrop:bg-ink/60 backdrop:backdrop-blur-[2px] max-sm:mb-0 max-sm:max-h-[92dvh]"
    >
      {product && size ? (
        <div className="relative grid animate-pop overflow-hidden bg-cream shadow-2xl max-sm:rounded-t-3xl sm:rounded-3xl md:grid-cols-2">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur hover:bg-white"
            aria-label={t.common.close}
          >
            <X className="size-5" aria-hidden />
          </button>

          <div className="relative aspect-[4/3] bg-beige-200 md:aspect-auto md:min-h-[560px]">
            <Image src={product.image} alt={product.imageAlt} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
            <span className="absolute top-4 left-4">
              <ProductBadge product={product} t={t.product} />
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8 md:max-h-[86dvh] md:overflow-y-auto">
            <h2 id="product-modal-title" className="pr-10 font-display text-3xl font-medium tracking-tight">
              {product.name}
            </h2>
            <div className="mt-3">
              <DietIcons product={product} t={t.product} />
            </div>
            <p className="mt-4 leading-relaxed text-ink-soft">{product.description}</p>

            <h3 className="mt-6 font-sans text-sm font-semibold text-ink">{t.product.ingredients}</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {product.ingredients.map((ing) => (
                <li key={ing} className="rounded-full border border-beige-300 bg-white px-3 py-1 text-sm text-ink-soft">
                  {ing}
                </li>
              ))}
            </ul>

            {product.sizes.length > 1 ? (
              <div className="mt-6">
                <SizeSelector sizes={product.sizes} value={size.id} onChange={setSizeId} legend={t.product.size} locale={locale} />
              </div>
            ) : null}

            <p className="mt-5 flex gap-2 text-xs leading-relaxed text-ink-muted">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              {t.product.allergyNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-beige-200 pt-6">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                labels={{ increase: t.product.increase, decrease: t.product.decrease, quantity: t.product.quantity }}
              />
              <button
                type="button"
                disabled={!product.available}
                onClick={() => {
                  add({ kind: 'product', refId: product.id, sizeId: size.id, quantity });
                  ref.current?.close();
                }}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tomato-600 px-5 font-semibold text-white transition hover:bg-tomato-700 active:scale-[0.98] disabled:opacity-50"
              >
                <ShoppingBag className="size-4" aria-hidden />
                <span>{product.available ? t.product.addToCart : t.product.unavailable}</span>
                <span aria-hidden className="opacity-60">·</span>
                <span className="tabular-nums" aria-live="polite">{formatPrice(size.price * quantity, locale)}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
