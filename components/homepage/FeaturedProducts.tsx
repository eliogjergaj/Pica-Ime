import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductGrid } from '@/components/products/ProductGrid';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';
import type { LocalizedProduct } from '@/types';

export function FeaturedProducts({ locale, dict, products }: { locale: Locale; dict: Dictionary; products: LocalizedProduct[] }) {
  return (
    <section id="popular" aria-labelledby="featured-title" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="featured-title" eyebrow={dict.featured.eyebrow} title={dict.featured.title} text={dict.featured.text} />
          <Link href={localizedPath('menu', locale)} className={buttonClass('secondary', 'md', 'self-start md:self-auto')}>
            {dict.featured.viewAll}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
