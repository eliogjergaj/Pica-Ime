import { PageHeader } from '@/components/layout/PageHeader';
import { OfferCard } from '@/components/offers/OfferCard';
import { JsonLd } from '@/components/ui/JsonLd';
import { getCatalog } from '@/lib/data/catalog';
import { localizeOffer } from '@/lib/localize';
import { offersJsonLd } from '@/lib/jsonld';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export async function OffersView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { offers } = await getCatalog();
  return (
    <>
      <JsonLd data={offersJsonLd(locale, dict.offersPage.h1, offers)} />
      <PageHeader
        eyebrow={dict.offersPage.eyebrow}
        title={dict.offersPage.h1}
        intro={dict.offersPage.intro}
        breadcrumbLabel={dict.nav.breadcrumb}
        breadcrumbs={[
          { name: dict.breadcrumbs.home, path: localizedPath('home', locale) },
          { name: dict.nav.offers, path: localizedPath('offers', locale) },
        ]}
        image={{ src: '/images/offers/family.jpg', alt: offers[0]?.imageAlt[locale] ?? '' }}
      />
      <section className="py-16 lg:py-20">
        <div className="container-page">
          {offers.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-beige-300 bg-white/60 px-6 py-14 text-center font-display text-xl">{dict.offersPage.empty}</p>
          ) : (
            <ul className="grid gap-8">
              {offers.map((o) => (
                <li key={o.id}>
                  <OfferCard offer={localizeOffer(o, locale)} detailed headingLevel="h2" />
                </li>
              ))}
            </ul>
          )}
          <p className="mt-10 text-center text-sm text-ink-muted">{dict.offersPage.note}</p>
        </div>
      </section>
    </>
  );
}
