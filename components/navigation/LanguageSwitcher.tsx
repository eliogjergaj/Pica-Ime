'use client';

import { usePathname } from 'next/navigation';
import { localeMeta, locales, type Locale } from '@/i18n/config';
import { equivalentPath } from '@/i18n/routes';
import { cn } from '@/lib/cn';

/**
 * Real <a> links to the equivalent page in each language: crawlable, works without JavaScript.
 * A full navigation is intended – the <html lang> and root layout change with the language.
 */
export function LanguageSwitcher({
  current,
  label,
  switchLabels,
  tone = 'dark',
}: {
  current: Locale;
  label: string;
  switchLabels: Record<Locale, string>;
  tone?: 'dark' | 'light';
}) {
  const pathname = usePathname() ?? `/${current}/`;
  return (
    <nav aria-label={label}>
      <ul className={cn('flex items-center rounded-full border p-0.5 text-xs font-semibold', tone === 'light' ? 'border-white/30' : 'border-ink/15')}>
        {locales.map((l) => {
          const active = l === current;
          return (
            <li key={l}>
              <a
                href={equivalentPath(pathname, l)}
                hrefLang={localeMeta[l].hreflang}
                lang={localeMeta[l].htmlLang}
                aria-current={active ? 'true' : undefined}
                aria-label={switchLabels[l]}
                title={localeMeta[l].label}
                className={cn(
                  'grid h-8 min-w-10 place-items-center rounded-full px-2.5 tracking-wider transition',
                  active
                    ? tone === 'light' ? 'bg-white text-ink' : 'bg-ink text-white'
                    : tone === 'light' ? 'text-white/80 hover:text-white' : 'text-ink-soft hover:text-ink',
                )}
              >
                {localeMeta[l].short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
