import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, EyeOff, LayoutGrid, Pizza, Plus, Tag } from 'lucide-react';
import { requireAdminPage } from '@/lib/admin/supabase';
import { listCategories, listOffers, listProducts } from '@/lib/admin/queries';
import { AdminPageHeader, adminButton } from '@/components/admin/ui';

export const metadata: Metadata = { title: 'Paneli' };

export default async function DashboardPage() {
  const { db, user } = await requireAdminPage();
  const [products, categories, offers] = await Promise.all([listProducts(db), listCategories(db), listOffers(db)]);
  const hidden = products.filter((p) => !p.available);
  const activeOffers = offers.filter((o) => o.active);
  const recent = [...products].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 5);
  const name = user.email?.split('@')[0] ?? '';

  const stats = [
    { label: 'Produkte në meny', value: products.length - hidden.length, icon: Pizza, href: '/admin/products/' },
    { label: 'Të fshehura', value: hidden.length, icon: EyeOff, href: '/admin/products/' },
    { label: 'Oferta aktive', value: activeOffers.length, icon: Tag, href: '/admin/offers/' },
    { label: 'Kategori', value: categories.length, icon: LayoutGrid, href: '/admin/categories/' },
  ];

  return (
    <>
      <AdminPageHeader
        title={`Mirë se erdhët${name ? `, ${name}` : ''}!`}
        description="Këtu menaxhoni menynë, çmimet, ofertat dhe informacionin e restorantit. Çdo ndryshim shfaqet menjëherë në faqe."
        actions={
          <>
            <Link href="/admin/products/new/" className={adminButton.primary}><Plus className="size-4" aria-hidden />Shto produkt</Link>
            <Link href="/admin/offers/new/" className={adminButton.secondary}><Plus className="size-4" aria-hidden />Shto ofertë</Link>
          </>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <li key={label}>
            <Link href={href} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-xl bg-tomato-50 text-tomato-600"><Icon className="size-5" aria-hidden /></span>
              <span>
                <span className="block font-display text-3xl font-medium tabular-nums">{value}</span>
                <span className="text-sm text-ink-muted">{label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-ink/5">
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-base font-semibold">Ndryshuar së fundmi</h2>
            <Link href="/admin/products/" className="text-sm font-semibold text-tomato-700 hover:underline">Të gjitha</Link>
          </div>
          <ul className="mt-4 divide-y divide-beige-200">
            {recent.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/products/${encodeURIComponent(p.id)}/`} className="flex items-center justify-between gap-3 py-3 text-sm hover:text-tomato-700">
                  <span className="font-medium">{p.name_sq}</span>
                  <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                    <Clock className="size-3.5" aria-hidden />
                    {new Date(p.updated_at).toLocaleDateString('sq-AL', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-ink p-6 text-white">
          <h2 className="font-sans text-base font-semibold">Veprime të shpejta</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ['Ndrysho një çmim', '/admin/products/'],
              ['Fshih një produkt që ka mbaruar', '/admin/products/'],
              ['Aktivizo ose çaktivizo një ofertë', '/admin/offers/'],
              ['Ndrysho orarin ose telefonin', '/admin/settings/'],
              ['Ndrysho fjalëkalimin', '/admin/account/'],
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href!} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
                  {label}
                  <ArrowRight className="size-4 opacity-60" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
