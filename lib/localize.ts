import type { Locale } from '@/i18n/config';
import type {
  CatalogIndex,
  Category,
  LocalizedCategory,
  LocalizedOffer,
  LocalizedProduct,
  Offer,
  Product,
} from '@/types';

export function localizeProduct(p: Product, locale: Locale): LocalizedProduct {
  return {
    id: p.id,
    slug: p.slug,
    categoryId: p.categoryId,
    name: p.name[locale],
    shortDescription: p.shortDescription[locale],
    description: p.description[locale],
    ingredients: p.ingredients[locale],
    image: p.image,
    imageAlt: p.imageAlt[locale],
    sizes: p.sizes.map((s) => ({ id: s.id, label: s.label[locale], detail: s.detail, price: s.price })),
    vegetarian: p.vegetarian,
    spicy: !!p.spicy,
    featured: p.featured,
    available: p.available,
    badge: p.badge,
  };
}

export function localizeCategory(c: Category, locale: Locale): LocalizedCategory {
  return { id: c.id, slug: c.slug[locale], name: c.name[locale], description: c.description[locale], isPizza: c.isPizza };
}

export function localizeOffer(o: Offer, locale: Locale): LocalizedOffer {
  return {
    id: o.id,
    slug: o.slug,
    title: o.title[locale],
    description: o.description[locale],
    includes: o.includes[locale],
    conditions: o.conditions[locale],
    highlight: o.highlight[locale],
    image: o.image,
    imageAlt: o.imageAlt[locale],
    price: o.price,
    originalPrice: o.originalPrice,
  };
}

/** Builds the localized price index the cart uses to resolve stored lines (ids only). */
export function buildCatalogIndex(products: Product[], offers: Offer[], locale: Locale): CatalogIndex {
  const index: CatalogIndex = {};
  for (const p of products) {
    if (!p.available) continue;
    index[`product:${p.id}`] = {
      kind: 'product',
      id: p.id,
      name: p.name[locale],
      image: p.image,
      sizes: p.sizes.map((s) => ({ id: s.id, label: s.detail ? `${s.label[locale]} · ${s.detail}` : s.label[locale], price: s.price })),
      price: null,
    };
  }
  for (const o of offers) {
    index[`offer:${o.id}`] = { kind: 'offer', id: o.id, name: o.title[locale], image: o.image, sizes: null, price: o.price };
  }
  return index;
}
