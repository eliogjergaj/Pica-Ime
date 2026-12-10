'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useCart } from './CartProvider';
import { useI18n } from '@/components/providers/I18nProvider';

/** Confirms additions to the cart; announced to screen readers via a polite live region. */
export function AddedToast() {
  const { t } = useI18n();
  const { lastAdded, open, isOpen } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const id = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(id);
  }, [lastAdded]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4 sm:bottom-8">
      {visible && lastAdded && !isOpen ? (
        <div key={lastAdded.at} className="pointer-events-auto flex animate-pop items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-4 text-sm text-white shadow-lift">
          <span className="grid size-6 place-items-center rounded-full bg-olive-500">
            <Check className="size-3.5" aria-hidden />
          </span>
          <span className="max-w-[48vw] truncate">
            <strong className="font-semibold">{lastAdded.name}</strong> · {t.product.added}
          </span>
          <button type="button" onClick={open} className="rounded-full bg-white px-4 py-1.5 font-semibold text-ink hover:bg-cream">
            {t.nav.cart}
          </button>
        </div>
      ) : null}
    </div>
  );
}
