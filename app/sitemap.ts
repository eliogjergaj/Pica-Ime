import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { indexableRoutes, localizedPath } from '@/i18n/routes';
import { absoluteUrl } from '@/config/site';
import { hreflangAlternates } from '@/lib/seo';

/** Every indexable page in both languages, each with reciprocal hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return indexableRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(route, locale)),
      lastModified,
      changeFrequency: route === 'menu' || route === 'offers' ? 'weekly' : 'monthly',
      priority: route === 'home' ? 1 : route === 'menu' ? 0.9 : 0.7,
      alternates: { languages: hreflangAlternates(route) },
    })),
  );
}
