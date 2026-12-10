import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { pageStaticParams, routeKeyFromSlug } from '@/i18n/routes';
import { buildMetadata } from '@/lib/seo';
import { getSeoOverrides } from '@/lib/data/settings';
import { MenuView } from '@/components/pages/MenuView';
import { AboutView } from '@/components/pages/AboutView';
import { OffersView } from '@/components/pages/OffersView';
import { ContactView } from '@/components/pages/ContactView';
import { CheckoutView } from '@/components/pages/CheckoutView';

/**
 * One segment serves every localized slug (/sq/rreth-nesh/, /en/about-us/ …).
 * Only the combinations in i18n/routes.ts exist: /sq/about-us/ is a 404, not a duplicate page.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return pageStaticParams();
}

function resolve(lang: string, page: string) {
  if (!isLocale(lang)) return null;
  const key = routeKeyFromSlug(lang, page);
  return key ? { locale: lang, key } : null;
}

export async function generateMetadata({ params }: PageProps<'/[lang]/[page]'>): Promise<Metadata> {
  const { lang, page } = await params;
  const r = resolve(lang, page);
  if (!r) return {};
  const dict = getDictionary(r.locale);
  const overrides = await getSeoOverrides();
  return buildMetadata({ locale: r.locale, route: r.key, dict, noindex: r.key === 'checkout', override: overrides.get(`${r.key}:${r.locale}`) });
}

export default async function LocalizedPage({ params }: PageProps<'/[lang]/[page]'>) {
  const { lang, page } = await params;
  const r = resolve(lang, page);
  if (!r) notFound();
  const dict = getDictionary(r.locale);
  switch (r.key) {
    case 'menu':
      return <MenuView locale={r.locale} dict={dict} />;
    case 'about':
      return <AboutView locale={r.locale} dict={dict} />;
    case 'offers':
      return <OffersView locale={r.locale} dict={dict} />;
    case 'contact':
      return <ContactView locale={r.locale} dict={dict} />;
    case 'checkout':
      return <CheckoutView locale={r.locale} dict={dict} />;
  }
}
