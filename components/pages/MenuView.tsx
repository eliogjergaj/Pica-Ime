import { PageHeader } from '@/components/layout/PageHeader';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { JsonLd } from '@/components/ui/JsonLd';
import { getCatalog } from '@/lib/data/catalog';
import { localizeCategory, localizeProduct } from '@/lib/localize';
import { menuJsonLd } from '@/lib/jsonld';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export async function MenuView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { categories, products } = await getCatalog();
  const visible = products.filter((p) => p.available);
  return (
    <>
      <JsonLd data={menuJsonLd(locale, dict.menuPage.h1, categories, visible)} />
      <PageHeader
        eyebrow={dict.menuPage.eyebrow}
        title={dict.menuPage.h1}
        intro={dict.menuPage.intro}
        breadcrumbLabel={dict.nav.breadcrumb}
        breadcrumbs={[
          { name: dict.breadcrumbs.home, path: localizedPath('home', locale) },
          { name: dict.nav.menu, path: localizedPath('menu', locale) },
        ]}
        image={{ src: '/images/site/slices.jpg', alt: dict.featured.title }}
      />
      <div className="container-page pb-16">
        <MenuBrowser categories={categories.map((c) => localizeCategory(c, locale))} products={visible.map((p) => localizeProduct(p, locale))} />
      </div>
    </>
  );
}
