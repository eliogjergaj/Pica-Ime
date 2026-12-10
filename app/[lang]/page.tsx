import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { buildMetadata } from '@/lib/seo';
import { getCatalog, getFeaturedProducts } from '@/lib/data/catalog';
import { getSeoOverrides, getSettings } from '@/lib/data/settings';
import { localizeOffer, localizeProduct } from '@/lib/localize';
import { Hero } from '@/components/homepage/Hero';
import { FeaturedProducts } from '@/components/homepage/FeaturedProducts';
import { Highlights } from '@/components/homepage/Highlights';
import { OffersPreview } from '@/components/homepage/OffersPreview';
import { AboutPreview } from '@/components/homepage/AboutPreview';
import { ContactPreview } from '@/components/homepage/ContactPreview';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const overrides = await getSeoOverrides();
  return buildMetadata({ locale: lang, route: 'home', dict: getDictionary(lang), override: overrides.get(`home:${lang}`) });
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [featured, { offers }, settings] = await Promise.all([getFeaturedProducts(6), getCatalog(), getSettings()]);

  return (
    <>
      <Hero locale={lang} dict={dict} settings={settings} />
      <FeaturedProducts locale={lang} dict={dict} products={featured.map((p) => localizeProduct(p, lang))} />
      <Highlights dict={dict} />
      <OffersPreview locale={lang} dict={dict} offers={offers.map((o) => localizeOffer(o, lang))} />
      <AboutPreview locale={lang} dict={dict} />
      <ContactPreview locale={lang} dict={dict} settings={settings} />
    </>
  );
}
