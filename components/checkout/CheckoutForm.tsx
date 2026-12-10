'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AlertCircle, Bike, CheckCircle2, MessageCircle, ShoppingBag, Store } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { useI18n } from '@/components/providers/I18nProvider';
import { buttonClass } from '@/components/ui/button';
import { useSettings } from '@/components/providers/SettingsProvider';
import { localizedPath } from '@/i18n/routes';
import { formatPrice } from '@/lib/format';
import { fill } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import { LIMITS, validateCheckout, type CheckoutErrors } from '@/lib/validation';
import { buildOrderLink, buildOrderMessage } from '@/lib/whatsapp';
import type { CheckoutDetails, FulfilmentMethod } from '@/types';

export function CheckoutForm() {
  const { locale, t } = useI18n();
  const c = t.checkout;
  const { lines, totals, method, setMethod, hydrated, clear } = useCart();
  const restaurant = useSettings();
  const [details, setDetails] = useState<Omit<CheckoutDetails, 'method'>>({ fullName: '', phone: '', address: '', notes: '' });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl bg-beige-200/60" aria-hidden />;
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-12 text-olive-600" aria-hidden />
        <p className="mt-5 text-lg leading-relaxed text-ink" role="status">{c.sent}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => { clear(); setSent(false); }} className={buttonClass('primary', 'md')}>
            {c.sentClear}
          </button>
          <Link href={localizedPath('menu', locale)} className={buttonClass('secondary', 'md')}>
            {t.cart.browse}
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-card">
        <ShoppingBag className="mx-auto size-10 text-tomato-600" aria-hidden />
        <h2 className="mt-5 font-display text-2xl">{c.emptyTitle}</h2>
        <p className="mt-2 text-ink-soft">{c.emptyText}</p>
        <Link href={localizedPath('menu', locale)} className={buttonClass('primary', 'md', 'mt-6')}>
          {t.cart.browse}
        </Link>
      </div>
    );
  }

  const full: CheckoutDetails = { ...details, method };
  const minimumNotMet = !totals.meetsMinimum;

  const update = (key: keyof typeof details) => (e: { target: { value: string } }) => {
    const next = { ...details, [key]: e.target.value };
    setDetails(next);
    if (submitted) setErrors(validateCheckout({ ...next, method }));
  };

  const changeMethod = (m: FulfilmentMethod) => {
    setMethod(m);
    if (submitted) setErrors(validateCheckout({ ...details, method: m }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateCheckout(full);
    setErrors(errs);
    const first = (['fullName', 'phone', 'address', 'notes'] as const).find((k) => errs[k]);
    if (first) {
      document.getElementById(`checkout-${first}`)?.focus();
      return;
    }
    if (minimumNotMet) return;
    const message = buildOrderMessage(locale, t, full, lines, totals, restaurant.name);
    const url = buildOrderLink(restaurant.whatsappNumber, message);
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.assign(url);
    setSent(true);
  };

  const fieldError = (k: keyof CheckoutErrors) =>
    errors[k] ? (
      <p id={`checkout-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-tomato-700">
        <AlertCircle className="size-3.5" aria-hidden />
        {c.errors[k]}
      </p>
    ) : null;

  const describedBy = (k: keyof CheckoutErrors, hint?: string) => [errors[k] ? `checkout-${k}-error` : null, hint].filter(Boolean).join(' ') || undefined;
  const hasErrors = Object.keys(errors).length > 0;

  const methodOption = (m: FulfilmentMethod, Icon: typeof Bike, title: string, text: string) => (
    <label
      className={cn(
        'flex cursor-pointer gap-3 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tomato-600',
        method === m ? 'border-ink bg-white shadow-card' : 'border-beige-300 bg-white/50 hover:border-ink/30',
      )}
    >
      <input type="radio" name="method" value={m} checked={method === m} onChange={() => changeMethod(m)} className="sr-only" />
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-xl', method === m ? 'bg-tomato-600 text-white' : 'bg-beige-200 text-ink-soft')}>
        <Icon className="size-5" aria-hidden />
      </span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        <span className="block text-sm text-ink-muted">{text}</span>
      </span>
    </label>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <div className="space-y-8">
        {hasErrors ? (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-tomato-50 px-4 py-3 text-sm font-medium text-tomato-800">
            <AlertCircle className="size-4" aria-hidden />
            {c.errors.summary}
          </p>
        ) : null}

        <fieldset className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
          <legend className="float-left w-full font-display text-2xl">{c.method}</legend>
          <div className="clear-both pt-5 grid gap-3 sm:grid-cols-2">
            {methodOption(
              'delivery',
              Bike,
              c.delivery,
              fill(c.deliveryText, {
                min: restaurant.delivery.estimatedMinutes.min,
                max: restaurant.delivery.estimatedMinutes.max,
                fee: formatPrice(restaurant.delivery.fee, locale),
              }),
            )}
            {methodOption('pickup', Store, c.pickup, c.pickupText)}
          </div>
        </fieldset>

        <fieldset className="space-y-5 rounded-3xl bg-white p-6 shadow-card sm:p-8">
          <legend className="float-left w-full font-display text-2xl">{c.details}</legend>
          <div className="clear-both" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-fullName" className="mb-1.5 block text-sm font-semibold">{c.fullName}</label>
              <input id="checkout-fullName" name="name" autoComplete="name" required maxLength={LIMITS.name} value={details.fullName} onChange={update('fullName')} className="field" aria-invalid={!!errors.fullName} aria-describedby={describedBy('fullName')} />
              {fieldError('fullName')}
            </div>
            <div>
              <label htmlFor="checkout-phone" className="mb-1.5 block text-sm font-semibold">{c.phone}</label>
              <input id="checkout-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel" required maxLength={LIMITS.phone} placeholder={c.phoneHint} value={details.phone} onChange={update('phone')} className="field" aria-invalid={!!errors.phone} aria-describedby={describedBy('phone')} />
              {fieldError('phone')}
            </div>
          </div>
          {method === 'delivery' ? (
            <div>
              <label htmlFor="checkout-address" className="mb-1.5 block text-sm font-semibold">{c.address}</label>
              <input id="checkout-address" name="street-address" autoComplete="street-address" required maxLength={LIMITS.address} value={details.address} onChange={update('address')} className="field" aria-invalid={!!errors.address} aria-describedby={describedBy('address', 'checkout-address-hint')} />
              <p id="checkout-address-hint" className="mt-1.5 text-xs text-ink-muted">{c.addressHint}</p>
              {fieldError('address')}
            </div>
          ) : null}
          <div>
            <label htmlFor="checkout-notes" className="mb-1.5 block text-sm font-semibold">{c.notes}</label>
            <textarea id="checkout-notes" name="notes" rows={3} maxLength={LIMITS.notes} placeholder={c.notesHint} value={details.notes} onChange={update('notes')} className="field resize-y" aria-invalid={!!errors.notes} aria-describedby={describedBy('notes')} />
            {fieldError('notes')}
          </div>
        </fieldset>
      </div>

      <aside aria-labelledby="summary-title" className="rounded-3xl bg-white p-6 shadow-card sm:p-8 lg:sticky lg:top-28">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="summary-title" className="font-display text-xl sm:text-2xl">{c.summary}</h2>
          <Link href={localizedPath('menu', locale)} className="-my-2 shrink-0 py-2 text-sm font-semibold whitespace-nowrap text-tomato-700 underline-offset-4 hover:underline">
            {c.editCart}
          </Link>
        </div>
        <ul className="mt-2 divide-y divide-beige-200">
          {lines.map((line) => (
            <CartLineItem key={line.key} line={line} />
          ))}
        </ul>
        <div className="mt-2 border-t border-beige-200 pt-5">
          <CartSummary totals={totals} method={method} />
        </div>
        {minimumNotMet ? (
          <p role="alert" className="mt-4 rounded-xl bg-tomato-50 px-4 py-3 text-sm font-medium text-tomato-800">
            {fill(c.minimumNotMet, { amount: formatPrice(restaurant.delivery.minimumOrder, locale) })}
          </p>
        ) : null}
        <button type="submit" disabled={minimumNotMet} className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-tomato-600 px-4 text-[0.95rem] font-semibold whitespace-nowrap sm:text-base text-white shadow-[0_8px_20px_-8px_rgb(179_38_30/0.7)] transition hover:bg-tomato-700 active:scale-[0.99] disabled:opacity-50">
          <MessageCircle className="size-5" aria-hidden />
          {c.submit}
        </button>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">{c.whatsappNote}</p>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">{c.payment}</p>
      </aside>
    </form>
  );
}
