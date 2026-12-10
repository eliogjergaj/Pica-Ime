'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { ExternalLink, Gauge, LayoutGrid, LogOut, Menu, Pizza, Search, Settings, Tag, UserRound, X } from 'lucide-react';
import { LogoMark } from '@/components/ui/LogoMark';
import { ToastProvider } from './ui';
import { signOut } from '@/lib/admin/actions';
import { cn } from '@/lib/cn';

const nav = [
  { href: '/admin/', label: 'Paneli', icon: Gauge, exact: true },
  { href: '/admin/products/', label: 'Produktet', icon: Pizza },
  { href: '/admin/categories/', label: 'Kategoritë', icon: LayoutGrid },
  { href: '/admin/offers/', label: 'Ofertat', icon: Tag },
  { href: '/admin/settings/', label: 'Restoranti', icon: Settings },
  { href: '/admin/seo/', label: 'SEO', icon: Search },
  { href: '/admin/account/', label: 'Llogaria', icon: UserRound },
];

export function AdminShell({ email, demo, children }: { email: string; demo: boolean; children: ReactNode }) {
  const pathname = usePathname() ?? '';
  const [open, setOpen] = useState(false);
  const active = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 py-6">
        <LogoMark className="size-9" />
        <div className="leading-tight">
          <p className="font-display text-lg font-semibold tracking-wide text-white">PICA <span className="text-tomato-400 italic">IME</span></p>
          <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-white/50 uppercase">Paneli i menaxhimit</p>
        </div>
      </div>
      <nav aria-label="Menaxhimi" className="flex-1 px-3">
        <ul className="space-y-1">
          {nav.map(({ href, label, icon: Icon, exact }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active(href, exact) ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  active(href, exact) ? 'bg-white text-ink shadow' : 'text-white/70 hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="size-4.5" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="space-y-2 border-t border-white/10 p-4">
        <a href="/sq/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">
          <ExternalLink className="size-4" aria-hidden />
          Shiko faqen
        </a>
        <p className="truncate px-3 text-xs text-white/45" title={email}>{email}</p>
        <form action={signOut}>
          <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">
            <LogOut className="size-4" aria-hidden />
            Dil
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <ToastProvider>
      <div className="min-h-dvh bg-cream lg:grid lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-0 hidden h-dvh bg-ink lg:block">{sidebar}</aside>

        {/* Mobile top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between bg-ink px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2">
            <LogoMark className="size-8" />
            <span className="font-display text-lg font-semibold text-white">Paneli</span>
          </div>
          <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10" aria-label="Hap menunë">
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
        {open ? (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menaxhimi">
            <button type="button" className="absolute inset-0 bg-ink/50" aria-label="Mbyll menunë" onClick={() => setOpen(false)} />
            <div className="relative h-full w-72 animate-fade-in bg-ink">
              <button type="button" onClick={() => setOpen(false)} className="absolute top-5 right-3 grid size-9 place-items-center rounded-lg text-white hover:bg-white/10" aria-label="Mbyll menunë">
                <X className="size-5" aria-hidden />
              </button>
              {sidebar}
            </div>
          </div>
        ) : null}

        <main className="min-w-0">
          {demo ? (
            <div className="border-b border-beige-200 bg-olive-50 px-5 py-2.5 text-center text-xs text-olive-700 sm:px-10">
              Faqja shfaq ende njoftimin “demonstruese”. Kur të keni vendosur të dhënat reale, çaktivizojeni te <Link href="/admin/settings/" className="font-semibold underline">Restoranti</Link>.
            </div>
          ) : null}
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-10 sm:py-10">{children}</div>
        </main>
      </div>
    </ToastProvider>
  );
}
