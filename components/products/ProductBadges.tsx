import { Flame, Leaf } from 'lucide-react';
import type { ClientDict } from '@/components/providers/I18nProvider';
import type { LocalizedProduct } from '@/types';
import { cn } from '@/lib/cn';

const badgeStyles = {
  bestseller: 'bg-tomato-600 text-white',
  new: 'bg-olive-600 text-white',
  spicy: 'bg-ink text-white',
  chef: 'bg-cream text-ink',
} as const;

export function ProductBadge({ product, t, className }: { product: LocalizedProduct; t: ClientDict['product']; className?: string }) {
  if (!product.badge) return null;
  return (
    <span className={cn('rounded-full px-3 py-1 text-[0.7rem] font-bold tracking-wide uppercase shadow-sm', badgeStyles[product.badge], className)}>
      {t.badges[product.badge]}
    </span>
  );
}

export function DietIcons({ product, t }: { product: LocalizedProduct; t: ClientDict['product'] }) {
  if (!product.vegetarian && !product.spicy) return null;
  return (
    <span className="flex items-center gap-1.5">
      {product.vegetarian ? (
        <span title={t.vegetarian} className="inline-flex items-center gap-1 rounded-full bg-olive-50 px-2 py-0.5 text-[0.7rem] font-semibold text-olive-700">
          <Leaf className="size-3" aria-hidden />
          {t.vegetarian}
        </span>
      ) : null}
      {product.spicy ? (
        <span title={t.spicy} className="inline-flex items-center gap-1 rounded-full bg-tomato-50 px-2 py-0.5 text-[0.7rem] font-semibold text-tomato-700">
          <Flame className="size-3" aria-hidden />
          {t.spicy}
        </span>
      ) : null}
    </span>
  );
}
