'use client';

import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MAX_QUANTITY } from '@/lib/cart';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  labels: { increase: string; decrease: string; quantity: string };
  size?: 'sm' | 'md';
}

export function QuantityStepper({ value, onChange, min = 1, labels, size = 'md' }: Props) {
  const btn = cn(
    'grid place-items-center rounded-full text-ink transition hover:bg-ink/5 disabled:opacity-35 disabled:hover:bg-transparent',
    size === 'sm' ? 'size-8' : 'size-10',
  );
  return (
    <div role="group" aria-label={labels.quantity} className="inline-flex items-center rounded-full border border-beige-300 bg-white">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={labels.decrease}>
        <Minus className="size-4" aria-hidden />
      </button>
      <output aria-live="polite" className={cn('text-center font-semibold tabular-nums', size === 'sm' ? 'w-6 text-sm' : 'w-8')}>
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label={labels.increase}>
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
