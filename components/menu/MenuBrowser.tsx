'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import { Leaf, Search, Sparkles, X } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductModal } from '@/components/products/ProductModal';
import { fill } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import type { CategoryId, LocalizedCategory, LocalizedProduct } from '@/types';

/** Lower-case and strip diacritics so "embelsira" matches "Ëmbëlsira" and "kerpudha" matches "Kërpudha". */
function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/ç/g, 'c').toLowerCase();
}

export function MenuBrowser({ categories, products }: { categories: LocalizedCategory[]; products: LocalizedProduct[] }) {
  const { t } = useI18n();
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [vegetarian, setVegetarian] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [selected, setSelected] = useState<{ product: LocalizedProduct; sizeId: string } | null>(null);
  const deferredQuery = useDeferredValue(query);

  const searchIndex = useMemo(
    () => new Map(products.map((p) => [p.id, normalize([p.name, p.shortDescription, p.ingredients.join(' ')].join(' '))])),
    [products],
  );

  const filtered = useMemo(() => {
    const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean);
    return products.filter((p) => {
      if (category !== 'all' && p.categoryId !== category) return false;
      if (vegetarian && !p.vegetarian) return false;
      if (featured && !p.featured) return false;
      if (terms.length) {
        const haystack = searchIndex.get(p.id) ?? '';
        return terms.every((term) => haystack.includes(term));
      }
      return true;
    });
  }, [products, category, vegetarian, featured, deferredQuery, searchIndex]);

  const groups = useMemo(
    () => categories.map((c) => ({ category: c, items: filtered.filter((p) => p.categoryId === c.id) })).filter((g) => g.items.length),
    [categories, filtered],
  );

  const hasFilters = category !== 'all' || vegetarian || featured || query.trim() !== '';
  const reset = () => {
    setCategory('all');
    setVegetarian(false);
    setFeatured(false);
    setQuery('');
  };

  const chip = (active: boolean) =>
    cn(
      'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition',
      active ? 'border-ink bg-ink text-white' : 'border-beige-300 bg-white text-ink-soft hover:border-ink/40 hover:text-ink',
    );

  const toggleButtons = (
    <>
            <button type="button" aria-pressed={featured} onClick={() => setFeatured((v) => !v)} className={chip(featured)}>
              <Sparkles className="size-4" aria-hidden />
              {t.menuPage.featuredOnly}
            </button>
            <button type="button" aria-pressed={vegetarian} onClick={() => setVegetarian((v) => !v)} className={chip(vegetarian)}>
              <Leaf className="size-4" aria-hidden />
              {t.menuPage.vegetarianOnly}
            </button>
    </>
  );

  return (
    <div>
      {/* Sticky filter bar */}
      <div className="sticky top-18 z-30 -mx-5 border-b border-beige-200/80 bg-cream/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-20">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative lg:w-80">
            <label htmlFor="menu-search" className="sr-only">
              {t.menuPage.searchLabel}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.menuPage.searchPlaceholder}
              autoComplete="off"
              className="field h-11 rounded-full py-0 pr-10 pl-11"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:bg-ink/5"
                aria-label={t.menuPage.clearFilters}
              >
                <X className="size-4" aria-hidden />
              </button>
            ) : null}
          </div>
          <div className="hidden lg:ml-auto lg:block">
            <div className="flex gap-2" role="group" aria-label={t.menuPage.filtersLabel}>
              {toggleButtons}
            </div>
          </div>
        </div>
        <nav aria-label={t.menuPage.categoriesLabel} className="-mx-5 mt-3 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
          <ul className="flex items-center gap-2 pb-0.5">
            <li className="contents lg:hidden">
              <div className="flex shrink-0 gap-2 border-r border-beige-300 pr-2" role="group" aria-label={t.menuPage.filtersLabel}>
                {toggleButtons}
              </div>
            </li>
            <li>
              <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')} className={chip(category === 'all')}>
                {t.menuPage.all}
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={chip(category === c.id)}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-muted">
        <p aria-live="polite">{filtered.length === 1 ? t.menuPage.resultsOne : fill(t.menuPage.results, { count: filtered.length })}</p>
        <p className="hidden sm:block">{t.menuPage.sizesNote}</p>
      </div>

      {groups.length === 0 ? (
        <div className="my-16 rounded-3xl border border-dashed border-beige-300 bg-white/60 px-6 py-14 text-center">
          <p className="font-display text-xl">{t.menuPage.noResults}</p>
          <button type="button" onClick={reset} className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white">
            {t.menuPage.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-16 pb-8">
          {groups.map(({ category: c, items }) => (
            <section key={c.id} id={c.slug} aria-labelledby={`cat-${c.id}`} className="scroll-mt-56">
              <div className="mb-6 flex flex-col gap-1 border-b border-beige-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 id={`cat-${c.id}`} className="font-display text-3xl font-medium tracking-tight">
                  {c.name}
                </h2>
                <p className="max-w-md text-sm text-ink-soft sm:text-right">{c.description}</p>
              </div>
              <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((p) => (
                  <li key={p.id}>
                    <ProductCard product={p} onOpen={(product, sizeId) => setSelected({ product, sizeId })} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {hasFilters && groups.length > 0 ? (
        <div className="pb-6 text-center">
          <button type="button" onClick={reset} className="text-sm font-semibold text-tomato-700 underline-offset-4 hover:underline">
            {t.menuPage.clearFilters}
          </button>
        </div>
      ) : null}

      <ProductModal product={selected?.product ?? null} initialSizeId={selected?.sizeId} onClose={() => setSelected(null)} />
    </div>
  );
}
