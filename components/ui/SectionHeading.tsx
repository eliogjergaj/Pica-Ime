import { cn } from '@/lib/cn';

interface Props {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
  inverted?: boolean;
  id?: string;
}

export function SectionHeading({ eyebrow, title, text, align = 'left', as: Tag = 'h2', className, inverted, id }: Props) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? <p className={cn('eyebrow', inverted && 'text-tomato-100')}>{eyebrow}</p> : null}
      <Tag
        id={id}
        className={cn(
          'mt-3 font-display font-medium tracking-tight',
          Tag === 'h1' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]',
          inverted ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </Tag>
      {text ? <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', inverted ? 'text-white/75' : 'text-ink-soft')}>{text}</p> : null}
    </div>
  );
}
