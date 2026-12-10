import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'olive' | 'cream';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 select-none ' +
  'disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary: 'bg-tomato-600 text-white shadow-[0_8px_20px_-8px_rgb(179_38_30/0.7)] hover:bg-tomato-700',
  secondary: 'border border-ink/15 bg-white/70 text-ink hover:border-ink/30 hover:bg-white',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20',
  olive: 'bg-olive-600 text-white hover:bg-olive-700',
  cream: 'bg-cream text-tomato-800 shadow-sm hover:bg-white',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string): string {
  return cn(base, variants[variant], sizes[size], extra);
}
