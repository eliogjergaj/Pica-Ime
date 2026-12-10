/** Shapes exchanged between admin forms (client) and server actions. Column names match Supabase. */

export type ActionResult<T = undefined> = { ok: true; message?: string; data?: T } | { ok: false; error: string };

export interface SizeInput {
  size_code: string;
  label_sq: string;
  label_en: string;
  detail: string;
  price: number;
}

export interface ProductInput {
  /** Existing id when editing; empty when creating. */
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
  badge: '' | 'bestseller' | 'new' | 'spicy' | 'chef';
  sort_order: number;
  sizes: SizeInput[];
}

export interface CategoryInput {
  /** Existing id when editing; empty when creating. */
  id: string;
  slug_sq: string;
  slug_en: string;
  name_sq: string;
  name_en: string;
  description_sq: string;
  description_en: string;
  is_pizza: boolean;
  sort_order: number;
}

export interface OfferInput {
  id: string;
  slug: string;
  title_sq: string;
  title_en: string;
  description_sq: string;
  description_en: string;
  includes_sq: string[];
  includes_en: string[];
  conditions_sq: string;
  conditions_en: string;
  highlight_sq: string;
  highlight_en: string;
  image_url: string;
  image_alt_sq: string;
  image_alt_en: string;
  price: number;
  original_price: number | null;
  active: boolean;
  starts_at: string | null; // YYYY-MM-DD
  ends_at: string | null;
  sort_order: number;
}

export interface HoursInput {
  days: string[];
  label_sq: string;
  label_en: string;
  opens: string;
  closes: string;
}

export interface SettingsInput {
  name: string;
  is_demo: boolean;
  tagline_sq: string;
  tagline_en: string;
  phone_display: string;
  phone_e164: string;
  whatsapp_number: string;
  email: string;
  street: string;
  city_sq: string;
  city_en: string;
  postal_code: string;
  country_sq: string;
  country_en: string;
  latitude: number;
  longitude: number;
  price_range: string;
  opening_hours: HoursInput[];
  delivery_fee: number;
  free_delivery_from: number;
  minimum_order: number;
  delivery_min_minutes: number;
  delivery_max_minutes: number;
  delivery_area_sq: string;
  delivery_area_en: string;
  instagram_url: string;
  facebook_url: string;
}

export interface SeoInput {
  route_key: string;
  locale: 'sq' | 'en';
  title: string;
  description: string;
}
