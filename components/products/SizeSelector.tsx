'use client';

import { useId } from 'react';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import type { Locale } from '@/i18n/config';
import type { LocalizedSize } from '@/types';

interface Props {
  sizes: LocalizedSize[];
  value: string;
  onChange: (id: string) => void;
  legend: string;
  locale: Locale;
  variant?: 'compact' | 'full';
}

/** Native radio group: keyboard arrows, form semantics and screen readers work out of the box. */
export function SizeSelector({ sizes, value, onChange, legend, locale, variant = 'full' }: Props) {
  const name = useId();
  return (
    <fieldset>
      <legend className={variant === 'compact' ? 'sr-only' : 'mb-3 text-sm font-semibold text-ink'}>{legend}</legend>
      <div className={cn(variant === 'compact' ? 'flex gap-1.5' : 'grid grid-cols-2 gap-2 sm:grid-cols-4')}>
        {sizes.map((s) => {
          const checked = s.id === value;
          return (
            <label
              key={s.id}
              className={cn(
                'relative cursor-pointer rounded-xl border text-center transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tomato-600 has-[:focus-visible]:ring-offset-2',
                variant === 'compact' ? 'inline-flex min-h-9 min-w-0 flex-1 items-center justify-center px-1.5 text-xs font-semibold whitespace-nowrap' : 'px-3 py-2.5',
                checked ? 'border-ink bg-ink text-white' : 'border-beige-300 bg-white text-ink-soft hover:border-ink/40 hover:text-ink',
              )}
            >
              <input type="radio" name={name} value={s.id} checked={checked} onChange={() => onChange(s.id)} className="sr-only" />
              {variant === 'compact' ? (
                <span>{s.label}</span>
              ) : (
                <>
                  <span className="block text-sm font-semibold">{s.label}</span>
                  {s.detail ? <span className={cn('block text-xs', checked ? 'text-white/70' : 'text-ink-muted')}>{s.detail}</span> : null}
                  <span className={cn('mt-1 block text-sm font-semibold tabular-nums', checked ? 'text-white' : 'text-tomato-700')}>{formatPrice(s.price, locale)}</span>
                </>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
