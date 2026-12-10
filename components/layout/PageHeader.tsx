import Image from 'next/image';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { JsonLd } from '@/components/ui/JsonLd';
import { breadcrumbJsonLd } from '@/lib/jsonld';

interface Props {
  eyebrow: string;
  title: string;
  intro: string;
  breadcrumbs: { name: string; path: string }[];
  breadcrumbLabel: string;
  image?: { src: string; alt: string };
}

/** Inner-page header with breadcrumbs (visible + BreadcrumbList JSON-LD). */
export function PageHeader({ eyebrow, title, intro, breadcrumbs, breadcrumbLabel, image }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-beige-200 bg-cream-100 pt-28 pb-12 lg:pt-36 lg:pb-16">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div className="animate-fade-up">
          <Breadcrumbs items={breadcrumbs} label={breadcrumbLabel} />
          <p className="eyebrow mt-8">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.05]">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>
        </div>
        {image ? (
          <div className="relative hidden aspect-[5/4] animate-fade-in overflow-hidden rounded-[2rem] shadow-lift lg:block">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 520px, 0px" className="object-cover" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
