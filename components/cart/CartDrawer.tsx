'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from './CartProvider';
import { CartLineItem } from './CartLineItem';
import { CartSummary } from './CartSummary';
import { useI18n } from '@/components/providers/I18nProvider';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';

export function CartDrawer() {
  const { locale, t } = useI18n();
  const { isOpen, close, lines, totals, method, clear } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = '';
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-labelledby="cart-title"
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-transparent p-0 backdrop:bg-ink/50 backdrop:backdrop-blur-[2px] open:flex"
    >
      <div className="flex h-full w-full animate-slide-in flex-col bg-cream shadow-2xl">
        <header className="flex items-center justify-between border-b border-beige-200 px-6 py-5">
          <h2 id="cart-title" className="font-display text-2xl font-medium">
            {t.cart.title}
          </h2>
          <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full hover:bg-ink/5" aria-label={t.cart.close}>
            <X className="size-5" aria-hidden />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-beige-200 text-tomato-600">
              <ShoppingBag className="size-7" aria-hidden />
            </div>
            <p className="mt-5 font-display text-xl">{t.cart.empty}</p>
            <p className="mt-2 text-sm text-ink-soft">{t.cart.emptyText}</p>
            <Link href={localizedPath('menu', locale)} onClick={close} className={buttonClass('primary', 'md', 'mt-6')}>
              {t.cart.browse}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-beige-200 overflow-y-auto px-6">
              {lines.map((line) => (
                <CartLineItem key={line.key} line={line} />
              ))}
            </ul>
            <footer className="space-y-4 border-t border-beige-200 bg-white/60 px-6 py-5">
              <CartSummary totals={totals} method={method} />
              <p className="text-xs text-ink-muted">{t.cart.deliveryNote}</p>
              <Link href={localizedPath('checkout', locale)} onClick={close} className={buttonClass('primary', 'lg', 'w-full')}>
                {t.cart.checkout}
              </Link>
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={close} className="font-medium text-ink-soft underline-offset-4 hover:underline">
                  {t.cart.continueShopping}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(t.cart.clearConfirm)) clear();
                  }}
                  className="font-medium text-tomato-700 underline-offset-4 hover:underline"
                >
                  {t.cart.clear}
                </button>
              </div>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
