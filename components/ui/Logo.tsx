import { LogoMark } from './LogoMark';
import { cn } from '@/lib/cn';

export function Logo({ tagline, inverted = false, className }: { tagline: string; inverted?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-[1.45rem] font-semibold tracking-[0.06em]', inverted ? 'text-white' : 'text-ink')}>
          PICA <span className="text-tomato-600 italic">IME</span>
        </span>
        <span className={cn('mt-1 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase', inverted ? 'text-white/60' : 'text-ink-muted')}>
          {tagline}
        </span>
      </span>
    </span>
  );
}
