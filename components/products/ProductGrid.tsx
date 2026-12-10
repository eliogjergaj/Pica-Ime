'use client';

import { useState } from 'react';
import type { LocalizedProduct } from '@/types';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

/** Grid of product cards sharing one details modal. */
export function ProductGrid({ products, showSizes = false, priorityCount = 0 }: { products: LocalizedProduct[]; showSizes?: boolean; priorityCount?: number }) {
  const [selected, setSelected] = useState<{ product: LocalizedProduct; sizeId: string } | null>(null);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <li key={p.id}>
            <ProductCard product={p} showSizes={showSizes} priority={i < priorityCount} onOpen={(product, sizeId) => setSelected({ product, sizeId })} />
          </li>
        ))}
      </ul>
      <ProductModal product={selected?.product ?? null} initialSizeId={selected?.sizeId} onClose={() => setSelected(null)} />
    </>
  );
}
