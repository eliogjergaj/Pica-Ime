import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export function CheckoutView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.checkout;
  return (
    <section className="bg-cream-100 pt-28 pb-20 lg:pt-36">
      <div className="container-page">
        <Breadcrumbs
          label={dict.nav.breadcrumb}
          items={[
            { name: dict.breadcrumbs.home, path: localizedPath('home', locale) },
            { name: c.eyebrow, path: localizedPath('checkout', locale) },
          ]}
        />
        <p className="eyebrow mt-8">{c.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 max-w-2xl text-ink-soft">{c.intro}</p>
        <div className="mt-10">
          <CheckoutForm />
        </div>
      </div>
    </section>
  );
}
