import type { Locale } from '@/i18n/config';

/** A string stored in every supported language. Mirrors the *_sq / *_en columns in Supabase. */
export type LocalizedString = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

/** Category identifier, e.g. 'classic'. Free text so new categories can be added from the admin panel. */
export type CategoryId = string;

export interface Category {
  id: CategoryId;
  slug: LocalizedString;
  name: LocalizedString;
  description: LocalizedString;
  sortOrder: number;
  /** Whether products in this category are pizzas (shows sizes such as Small–Family). */
  isPizza: boolean;
}

export interface ProductSize {
  /** Stable id, e.g. "s" | "m" | "l" | "xl" for pizzas or "330ml" for drinks. */
  id: string;
  label: LocalizedString;
  /** Optional detail such as "26 cm" or "0.5 L". */
  detail?: string;
  /** Price in Albanian lek (ALL), integer. */
  price: number;
}

export type ProductBadge = 'bestseller' | 'new' | 'spicy' | 'chef';

export interface Product {
  id: string;
  slug: string;
  categoryId: CategoryId;
  name: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  ingredients: LocalizedList;
  image: string;
  imageAlt: LocalizedString;
  sizes: ProductSize[];
  vegetarian: boolean;
  spicy?: boolean;
  featured: boolean;
  available: boolean;
  badge?: ProductBadge;
  sortOrder: number;
}

export interface Offer {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  includes: LocalizedList;
  conditions: LocalizedString;
  /** Short highlight shown as a ribbon, e.g. "-20%". */
  highlight: LocalizedString;
  image: string;
  imageAlt: LocalizedString;
  price: number;
  /** Regular price for comparison; omit if not applicable. */
  originalPrice?: number;
  active: boolean;
  sortOrder: number;
}

/* ---------- Localized (view) models: what client components receive ---------- */

export interface LocalizedSize {
  id: string;
  label: string;
  detail?: string;
  price: number;
}

export interface LocalizedProduct {
  id: string;
  slug: string;
  categoryId: CategoryId;
  name: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  image: string;
  imageAlt: string;
  sizes: LocalizedSize[];
  vegetarian: boolean;
  spicy: boolean;
  featured: boolean;
  available: boolean;
  badge?: ProductBadge;
}

export interface LocalizedCategory {
  id: CategoryId;
  slug: string;
  name: string;
  description: string;
  isPizza: boolean;
}

export interface LocalizedOffer {
  id: string;
  slug: string;
  title: string;
  description: string;
  includes: string[];
  conditions: string;
  highlight: string;
  image: string;
  imageAlt: string;
  price: number;
  originalPrice?: number;
}

/* ---------- Cart ---------- */

export type CartItemKind = 'product' | 'offer';

/** Persisted cart line. Only ids are stored; names and prices are resolved from the live catalog. */
export interface CartLine {
  kind: CartItemKind;
  refId: string;
  sizeId: string | null;
  quantity: number;
}

/** Lightweight, localized price index the cart uses to resolve lines. */
export interface CatalogEntry {
  kind: CartItemKind;
  id: string;
  name: string;
  image: string;
  sizes: { id: string; label: string; price: number }[] | null;
  price: number | null;
}
export type CatalogIndex = Record<string, CatalogEntry>;

export interface ResolvedCartLine extends CartLine {
  key: string;
  name: string;
  image: string;
  sizeLabel: string | null;
  unitPrice: number;
  lineTotal: number;
}

export type FulfilmentMethod = 'delivery' | 'pickup';

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  method: FulfilmentMethod;
  address: string;
  notes: string;
}
