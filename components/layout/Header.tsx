'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { buttonClass } from '@/components/ui/button';
import { CartButton } from '@/components/cart/CartButton';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { localizedPath, type RouteKey } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/cn';

export interface HeaderLabels {
  items: { key: RouteKey; label: string }[];
  orderNow: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  mainNav: string;
  tagline: string;
  switchLabels: Record<Locale, string>;
  phone: string;
  phoneHref: string;
}

export function Header({ locale, labels }: { locale: Locale; labels: HeaderLabels }) {
  const pathname = usePathname() ?? '';
  const isHome = pathname === localizedPath('home', locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile panel on navigation.
  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    const d = panelRef.current;
    if (!d) return;
    if (mobileOpen && !d.open) d.showModal();
    if (!mobileOpen && d.open) d.close();
  }, [mobileOpen]);

  const overHero = isHome && !scrolled;
  const tone = overHero ? 'light' : 'dark';

  const isActive = (key: RouteKey) => {
    const href = localizedPath(key, locale);
    return key === 'home' ? pathname === href : pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300',
        overHero ? 'bg-gradient-to-b from-ink/55 to-transparent' : 'border-b border-beige-200/80 bg-cream/90 shadow-[0_1px_0_rgb(30_27_24/0.03)] backdrop-blur-md',
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4 lg:h-20">
        <Link href={localizedPath('home', locale)} className="shrink-0 rounded-lg" aria-label="PICA IME">
          <Logo tagline={labels.tagline} inverted={overHero} />
        </Link>

        <nav aria-label={labels.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {labels.items.map((item) => (
              <li key={item.key}>
                <Link
                  href={localizedPath(item.key, locale)}
                  aria-current={isActive(item.key) ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-[0.94rem] font-medium transition',
                    overHero ? 'text-white/85 hover:text-white' : 'text-ink-soft hover:text-ink',
                    isActive(item.key) && (overHero ? 'text-white' : 'text-ink'),
                    isActive(item.key) &&
                      "after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-tomato-600 after:content-['']",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher current={locale} label={labels.language} switchLabels={labels.switchLabels} tone={tone} />
          </div>
          <CartButton tone={tone} />
          <div className="hidden md:block">
            <Link href={localizedPath('menu', locale)} className={buttonClass('primary', 'md')}>
              {labels.orderNow}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={cn('grid size-11 place-items-center rounded-full lg:hidden', overHero ? 'text-white hover:bg-white/10' : 'hover:bg-ink/5')}
            aria-label={labels.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <MenuIcon className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        id="mobile-nav"
        ref={panelRef}
        onClose={() => setMobileOpen(false)}
        onClick={(e) => e.target === panelRef.current && setMobileOpen(false)}
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-sm bg-transparent p-0 backdrop:bg-ink/50 open:flex lg:hidden"
        aria-label={labels.mainNav}
      >
        <div className="flex h-full w-full animate-slide-in flex-col bg-cream">
          <div className="flex h-18 items-center justify-between border-b border-beige-200 px-5">
            <Logo tagline={labels.tagline} />
            <button type="button" onClick={() => setMobileOpen(false)} className="grid size-11 place-items-center rounded-full hover:bg-ink/5" aria-label={labels.closeMenu}>
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav aria-label={labels.mainNav} className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {labels.items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localizedPath(item.key, locale)}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(item.key) ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl transition',
                      isActive(item.key) ? 'bg-white text-tomato-700 shadow-card' : 'text-ink hover:bg-white/70',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 border-t border-beige-200 px-5 py-6">
            <div className="flex items-center justify-between">
              <LanguageSwitcher current={locale} label={labels.language} switchLabels={labels.switchLabels} />
              <a href={labels.phoneHref} className="text-sm font-medium text-ink-soft">
                {labels.phone}
              </a>
            </div>
            <Link href={localizedPath('menu', locale)} onClick={() => setMobileOpen(false)} className={buttonClass('primary', 'lg', 'w-full')}>
              {labels.orderNow}
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
