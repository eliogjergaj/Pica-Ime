import 'server-only';
import { cache } from 'react';
import { categories as sampleCategories } from '@/data/categories';
import { products as sampleProducts } from '@/data/products';
import { offers as sampleOffers } from '@/data/offers';
import { getPublicClient } from '@/lib/supabase/server';
import type { Category, CategoryId, Offer, Product, ProductBadge } from '@/types';

/**
 * Catalog repository: the only place UI code gets menu data from.
 * - With SUPABASE_URL + SUPABASE_ANON_KEY set → reads the database (see supabase/schema.sql).
 * - Otherwise, or if the database is unreachable → uses the bundled SAMPLE data in /data.
 */
export type DataSource = 'supabase' | 'sample';

interface Catalog {
  source: DataSource;
  categories: Category[];
  products: Product[];
  offers: Offer[];
}

/* ---------- DB row shapes ---------- */
interface CategoryRow {
  id: CategoryId; slug_sq: string; slug_en: string; name_sq: string; name_en: string;
  description_sq: string | null; description_en: string | null; sort_order: number; is_pizza: boolean;
}
interface SizeRow { size_code: string; label_sq: string; label_en: string; detail: string | null; price: number; sort_order: number }
interface ProductRow {
  id: string; slug: string; category_id: CategoryId; name_sq: string; name_en: string;
  short_description_sq: string; short_description_en: string; description_sq: string; description_en: string;
  ingredients_sq: string[]; ingredients_en: string[]; image_url: string; image_alt_sq: string; image_alt_en: string;
  vegetarian: boolean; spicy: boolean; featured: boolean; available: boolean; badge: ProductBadge | null;
  sort_order: number; product_sizes: SizeRow[];
}
interface OfferRow {
  id: string; slug: string; title_sq: string; title_en: string; description_sq: string; description_en: string;
  includes_sq: string[]; includes_en: string[]; conditions_sq: string | null; conditions_en: string | null;
  highlight_sq: string | null; highlight_en: string | null; image_url: string; image_alt_sq: string; image_alt_en: string;
  price: number; original_price: number | null; active: boolean; sort_order: number;
}

const mapCategory = (r: CategoryRow): Category => ({
  id: r.id,
  slug: { sq: r.slug_sq, en: r.slug_en },
  name: { sq: r.name_sq, en: r.name_en },
  description: { sq: r.description_sq ?? '', en: r.description_en ?? '' },
  sortOrder: r.sort_order,
  isPizza: r.is_pizza,
});

const mapProduct = (r: ProductRow): Product => ({
  id: r.id,
  slug: r.slug,
  categoryId: r.category_id,
  name: { sq: r.name_sq, en: r.name_en },
  shortDescription: { sq: r.short_description_sq, en: r.short_description_en },
  description: { sq: r.description_sq, en: r.description_en },
  ingredients: { sq: r.ingredients_sq ?? [], en: r.ingredients_en ?? [] },
  image: r.image_url,
  imageAlt: { sq: r.image_alt_sq, en: r.image_alt_en },
  sizes: [...(r.product_sizes ?? [])]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => ({ id: s.size_code, label: { sq: s.label_sq, en: s.label_en }, detail: s.detail ?? undefined, price: s.price })),
  vegetarian: r.vegetarian,
  spicy: r.spicy,
  featured: r.featured,
  available: r.available,
  badge: r.badge ?? undefined,
  sortOrder: r.sort_order,
});

const mapOffer = (r: OfferRow): Offer => ({
  id: r.id,
  slug: r.slug,
  title: { sq: r.title_sq, en: r.title_en },
  description: { sq: r.description_sq, en: r.description_en },
  includes: { sq: r.includes_sq ?? [], en: r.includes_en ?? [] },
  conditions: { sq: r.conditions_sq ?? '', en: r.conditions_en ?? '' },
  highlight: { sq: r.highlight_sq ?? '', en: r.highlight_en ?? '' },
  image: r.image_url,
  imageAlt: { sq: r.image_alt_sq, en: r.image_alt_en },
  price: r.price,
  originalPrice: r.original_price ?? undefined,
  active: r.active,
  sortOrder: r.sort_order,
});

function sampleCatalog(): Catalog {
  return {
    source: 'sample',
    categories: [...sampleCategories].sort((a, b) => a.sortOrder - b.sortOrder),
    products: [...sampleProducts].sort((a, b) => a.sortOrder - b.sortOrder),
    offers: sampleOffers.filter((o) => o.active).sort((a, b) => a.sortOrder - b.sortOrder),
  };
}

async function fetchFromSupabase(): Promise<Catalog | null> {
  const db = getPublicClient();
  if (!db) return null;
  try {
    const [cats, prods, offs] = await Promise.all([
      db.from('categories').select('*').order('sort_order'),
      db.from('products').select('*, product_sizes(*)').order('sort_order'),
      db.from('offers').select('*').eq('active', true).order('sort_order'),
    ]);
    if (cats.error || prods.error || offs.error) throw cats.error ?? prods.error ?? offs.error;
    return {
      source: 'supabase',
      categories: (cats.data as CategoryRow[]).map(mapCategory),
      products: (prods.data as ProductRow[]).map(mapProduct),
      offers: (offs.data as OfferRow[]).map(mapOffer),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : (error as { message?: string })?.message ?? String(error);
    console.warn(`[catalog] Supabase unavailable (${message}), using sample data.`);
    return null;
  }
}

/** Deduplicated per request. Pages are statically generated and revalidated (see `revalidate`). */
export const getCatalog = cache(async (): Promise<Catalog> => (await fetchFromSupabase()) ?? sampleCatalog());

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const { products } = await getCatalog();
  return products.filter((p) => p.featured && p.available).slice(0, limit);
}
