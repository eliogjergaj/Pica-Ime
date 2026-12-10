import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Fraunces, Inter } from 'next/font/google';
import '../globals.css';
import { isLocale, localeMeta, locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { siteConfig } from '@/config/site';
import { getCatalog } from '@/lib/data/catalog';
import { getSettings } from '@/lib/data/settings';
import { SettingsProvider } from '@/components/providers/SettingsProvider';
import { buildCatalogIndex } from '@/lib/localize';
import { restaurantJsonLd } from '@/lib/jsonld';
import { Header, type HeaderLabels } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { I18nProvider, type ClientDict } from '@/components/providers/I18nProvider';
import { CartProvider } from '@/components/cart/CartProvider';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { AddedToast } from '@/components/cart/AddedToast';
import { JsonLd } from '@/components/ui/JsonLd';

const heading = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-heading', display: 'swap', axes: ['opsz', 'SOFT'] });
const body = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' });

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: 'PICA IME',
  formatDetection: { telephone: false },
  manifest: '/manifest.webmanifest',
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const [{ products, offers }, restaurant] = await Promise.all([getCatalog(), getSettings()]);
  const catalogIndex = buildCatalogIndex(products, offers, locale);

  const clientDict: ClientDict = {
    product: dict.product,
    cart: dict.cart,
    checkout: dict.checkout,
    whatsapp: dict.whatsapp,
    nav: dict.nav,
    common: dict.common,
    menuPage: dict.menuPage,
    offersSection: dict.offersSection,
  };

  const headerLabels: HeaderLabels = {
    items: [
      { key: 'home', label: dict.nav.home },
      { key: 'menu', label: dict.nav.menu },
      { key: 'about', label: dict.nav.about },
      { key: 'offers', label: dict.nav.offers },
      { key: 'contact', label: dict.nav.contact },
    ],
    orderNow: dict.nav.orderNow,
    openMenu: dict.nav.openMenu,
    closeMenu: dict.nav.closeMenu,
    language: dict.nav.language,
    mainNav: dict.nav.mainNav,
    tagline: restaurant.tagline[locale],
    // Each label is written in its own language so it reads correctly for the visitor who needs it.
    switchLabels: { sq: getDictionary('sq').nav.switchTo, en: getDictionary('en').nav.switchTo },
    phone: restaurant.phoneDisplay,
    phoneHref: `tel:${restaurant.phoneE164}`,
  };

  return (
    <html lang={localeMeta[locale].htmlLang} className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]">
          {dict.nav.skipToContent}
        </a>
        <JsonLd data={restaurantJsonLd(locale, dict.meta.home.description, restaurant)} />
        <I18nProvider locale={locale} dict={clientDict}>
          <SettingsProvider settings={restaurant}>
          <CartProvider catalog={catalogIndex}>
            <Header locale={locale} labels={headerLabels} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer locale={locale} dict={dict} settings={restaurant} />
            <CartDrawer />
            <AddedToast />
          </CartProvider>
          </SettingsProvider>
        </I18nProvider>
      </body>
    </html>
  );
}

