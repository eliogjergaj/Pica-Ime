import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { OfferCard } from '@/components/offers/OfferCard';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';
import type { LocalizedOffer } from '@/types';

export function OffersPreview({ locale, dict, offers }: { locale: Locale; dict: Dictionary; offers: LocalizedOffer[] }) {
  if (!offers.length) return null;
  return (
    <section aria-labelledby="offers-title" className="bg-cream-100 py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="offers-title" eyebrow={dict.offersSection.eyebrow} title={dict.offersSection.title} text={dict.offersSection.text} />
          <Link href={localizedPath('offers', locale)} className={buttonClass('secondary', 'md', 'self-start md:self-auto')}>
            {dict.offersSection.viewAll}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {offers.slice(0, 4).map((o) => (
            <li key={o.id}>
              <OfferCard offer={o} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
