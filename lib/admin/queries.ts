import 'server-only';
import type { AdminSession } from './supabase';

/** Admin read queries. They run with the admin's session, so inactive offers etc. are visible too. */

export interface AdminProductRow {
  id: string;
  slug: string;
  category_id: string;
  name_sq: string;
  name_en: string;
  short_description_sq: string;
  short_description_en: string;
  description_sq: string;
  description_en: string;
  ingredients_sq: string[];
  ingredients_en: string[];
  image_url: string;
  image_alt_sq: string;
  image_alt_en: string;
  vegetarian: boolean;
  spicy: boolean;
  featured: boolean;
  available: boolean;
  badge: string | null;
  sort_order: number;
  updated_at: string;
  product_sizes: { size_code: string; label_sq: string; label_en: string; detail: string | null; price: number; sort_order: number }[];
}

export interface AdminCategoryRow {
  id: string;
  slug_sq: string;
  slug_en: string;
  name_sq: string;
  name_en: string;
  description_sq: string | null;
  description_en: string | null;
  is_pizza: boolean;
  sort_order: number;
}

export interface AdminOfferRow {
  id: string;
  slug: string;
  title_sq: string;
  title_en: string;
  description_sq: string;
  description_en: string;
  includes_sq: string[];
  includes_en: string[];
  conditions_sq: string | null;
  conditions_en: string | null;
  highlight_sq: string | null;
  highlight_en: string | null;
  image_url: string;
  image_alt_sq: string;
  image_alt_en: string;
  price: number;
  original_price: number | null;
  active: boolean;
  starts_at: string | null;
  ends_at: string | null;
  sort_order: number;
}

export async function listCategories(db: AdminSession['db']): Promise<AdminCategoryRow[]> {
  const { data } = await db.from('categories').select('*').order('sort_order').order('id');
  return (data ?? []) as AdminCategoryRow[];
}

export async function listProducts(db: AdminSession['db']): Promise<AdminProductRow[]> {
  const { data } = await db.from('products').select('*, product_sizes(*)').order('sort_order').order('name_sq');
  return ((data ?? []) as AdminProductRow[]).map((p) => ({
    ...p,
    product_sizes: [...(p.product_sizes ?? [])].sort((a, b) => a.sort_order - b.sort_order),
  }));
}

export async function getProduct(db: AdminSession['db'], id: string): Promise<AdminProductRow | null> {
  const { data } = await db.from('products').select('*, product_sizes(*)').eq('id', id).maybeSingle();
  if (!data) return null;
  const p = data as AdminProductRow;
  return { ...p, product_sizes: [...(p.product_sizes ?? [])].sort((a, b) => a.sort_order - b.sort_order) };
}

export async function listOffers(db: AdminSession['db']): Promise<AdminOfferRow[]> {
  const { data } = await db.from('offers').select('*').order('sort_order').order('id');
  return (data ?? []) as AdminOfferRow[];
}

export async function getOffer(db: AdminSession['db'], id: string): Promise<AdminOfferRow | null> {
  const { data } = await db.from('offers').select('*').eq('id', id).maybeSingle();
  return (data as AdminOfferRow | null) ?? null;
}

export async function getSettingsRow(db: AdminSession['db']) {
  const { data } = await db.from('restaurant_settings').select('*').maybeSingle();
  return data as Record<string, unknown> | null;
}

export async function listSeo(db: AdminSession['db']) {
  const { data } = await db.from('page_seo').select('route_key, locale, title, description');
  return (data ?? []) as { route_key: string; locale: 'sq' | 'en'; title: string; description: string }[];
}
