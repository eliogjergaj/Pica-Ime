import type { Metadata } from 'next';
import { defaultLocale, localeMeta, locales, type Locale } from '@/i18n/config';
import { localizedPath, type RouteKey } from '@/i18n/routes';
import { absoluteUrl, siteConfig } from '@/config/site';
import type { Dictionary } from '@/i18n';

/** hreflang map for a route: { 'sq-AL': url, en: url, 'x-default': albanian url }. */
export function hreflangAlternates(key: RouteKey): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].hreflang] = absoluteUrl(localizedPath(key, l));
  languages['x-default'] = absoluteUrl(localizedPath(key, defaultLocale));
  return languages;
}

interface BuildMetadataOptions {
  locale: Locale;
  route: RouteKey;
  dict: Dictionary;
  /** Override the default social image. */
  image?: { url: string; alt: string };
  noindex?: boolean;
  /** Title/description saved in the admin panel (page_seo); falls back to the dictionary. */
  override?: { title: string; description: string };
}

export function buildMetadata({ locale, route, dict, image, noindex, override }: BuildMetadataOptions): Metadata {
  const meta = {
    title: override?.title?.trim() || dict.meta[route].title,
    description: override?.description?.trim() || dict.meta[route].description,
  };
  const canonical = absoluteUrl(localizedPath(route, locale));
  const ogImage = image ?? { url: siteConfig.ogImage, alt: dict.hero.imageAlt };
  const otherLocales = locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: noindex ? { canonical } : { canonical, languages: hreflangAlternates(route) },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: dict.meta.siteName,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: otherLocales,
      url: canonical,
      title: meta.title,
      description: meta.description,
      images: [{ url: ogImage.url, width: 1200, height: 630, alt: ogImage.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [ogImage.url],
    },
  };
}
