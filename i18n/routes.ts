import { defaultLocale, isLocale, locales, type Locale } from './config';

/**
 * Single source of truth for localized URLs.
 * Every public page has one key and one slug per language; switching language maps key → slug.
 */
export const routeSlugs = {
  home: { sq: '', en: '' },
  menu: { sq: 'menu', en: 'menu' },
  about: { sq: 'rreth-nesh', en: 'about-us' },
  offers: { sq: 'ofertat', en: 'offers' },
  contact: { sq: 'kontakt', en: 'contact' },
  checkout: { sq: 'porosia', en: 'checkout' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routeSlugs;
export type PageRouteKey = Exclude<RouteKey, 'home'>;

/** Pages that are public, indexable and listed in the sitemap. */
export const indexableRoutes: RouteKey[] = ['home', 'menu', 'about', 'offers', 'contact'];

export function localizedPath(key: RouteKey, locale: Locale): string {
  const slug = routeSlugs[key][locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export function routeKeyFromSlug(locale: Locale, slug: string): PageRouteKey | null {
  for (const key of Object.keys(routeSlugs) as RouteKey[]) {
    if (key !== 'home' && routeSlugs[key][locale] === slug) return key;
  }
  return null;
}

/** All [lang]/[page] combinations to pre-render. Anything else is a 404 (e.g. /sq/about-us/). */
export function pageStaticParams(): { lang: Locale; page: string }[] {
  return locales.flatMap((lang) =>
    (Object.keys(routeSlugs) as RouteKey[])
      .filter((key) => key !== 'home')
      .map((key) => ({ lang, page: routeSlugs[key][lang] })),
  );
}

/**
 * Equivalent URL of `pathname` in `target`. Falls back to the target homepage when the
 * current page has no translated equivalent.
 */
export function equivalentPath(pathname: string, target: Locale): string {
  const [first, second] = pathname.split('/').filter(Boolean);
  const current: Locale = isLocale(first) ? first : defaultLocale;
  if (!second) return localizedPath('home', target);
  const key = routeKeyFromSlug(current, second);
  return key ? localizedPath(key, target) : localizedPath('home', target);
}
