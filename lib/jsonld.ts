import { brand, type RestaurantSettings } from '@/config/restaurant';
import { absoluteUrl, siteConfig } from '@/config/site';
import { localeMeta, type Locale } from '@/i18n/config';
import { localizedPath } from '@/i18n/routes';
import type { Category, Offer, Product } from '@/types';

const restaurantId = () => `${siteConfig.url}/#restaurant`;

/** Restaurant + LocalBusiness structured data, localized per language. */
export function restaurantJsonLd(locale: Locale, description: string, restaurant: RestaurantSettings) {
  const sameAs = restaurant.isDemo ? undefined : Object.values(restaurant.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': restaurantId(),
    name: restaurant.name,
    description,
    url: absoluteUrl(localizedPath('home', locale)),
    image: [absoluteUrl(siteConfig.ogImage), absoluteUrl('/images/site/hero.jpg')],
    logo: absoluteUrl('/icon.svg'),
    telephone: restaurant.phoneE164,
    email: restaurant.email,
    priceRange: restaurant.priceRange,
    servesCuisine: brand.servesCuisine,
    currenciesAccepted: brand.currency,
    paymentAccepted: 'Cash, Credit Card',
    inLanguage: localeMeta[locale].htmlLang,
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.address.street,
      addressLocality: restaurant.address.city[locale],
      postalCode: restaurant.address.postalCode,
      addressCountry: restaurant.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: restaurant.geo.latitude, longitude: restaurant.geo.longitude },
    openingHoursSpecification: restaurant.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    hasMenu: absoluteUrl(localizedPath('menu', locale)),
    acceptsReservations: true,
    ...(sameAs?.length ? { sameAs } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** schema.org Menu with sections and items, including a price for every size. */
export function menuJsonLd(locale: Locale, title: string, categories: Category[], products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: title,
    url: absoluteUrl(localizedPath('menu', locale)),
    inLanguage: localeMeta[locale].htmlLang,
    provider: { '@id': restaurantId() },
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.name[locale],
      description: c.description[locale],
      hasMenuItem: products
        .filter((p) => p.categoryId === c.id && p.available)
        .map((p) => ({
          '@type': 'MenuItem',
          name: p.name[locale],
          description: p.shortDescription[locale],
          image: absoluteUrl(p.image),
          ...(p.vegetarian ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
          offers: p.sizes.map((s) => ({
            '@type': 'Offer',
            name: s.detail ? `${s.label[locale]} (${s.detail})` : s.label[locale],
            price: s.price,
            priceCurrency: brand.currency,
          })),
        })),
    })),
  };
}

export function offersJsonLd(locale: Locale, title: string, offers: Offer[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: title,
    url: absoluteUrl(localizedPath('offers', locale)),
    itemListElement: offers.map((o) => ({
      '@type': 'Offer',
      name: o.title[locale],
      description: o.description[locale],
      price: o.price,
      priceCurrency: brand.currency,
      image: absoluteUrl(o.image),
      seller: { '@id': restaurantId() },
    })),
  };
}
