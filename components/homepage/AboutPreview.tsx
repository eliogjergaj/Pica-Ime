import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export function AboutPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.aboutPreview;
  return (
    <section aria-labelledby="about-title" className="py-20 lg:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-10 sm:pr-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/images/site/crust.jpg" alt={a.imageAlt} fill sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 hidden aspect-square w-[45%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-lift sm:block">
            <Image src="/images/site/tomatoes.jpg" alt={dict.aboutPage.imageAlts.tomatoes} fill sizes="240px" className="object-cover" />
          </div>
        </div>
        <div>
          <SectionHeading id="about-title" eyebrow={a.eyebrow} title={a.title} />
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{a.text}</p>
          <p className="mt-4 leading-relaxed text-ink-soft">{a.text2}</p>
          <ul className="mt-8 grid grid-cols-3 gap-4 border-y border-beige-200 py-6">
            {dict.hero.facts.map((f) => (
              <li key={f.label}>
                <span className="block font-display text-xl font-medium whitespace-nowrap text-tomato-700 sm:text-3xl">{f.value}</span>
                <span className="mt-1 block text-xs text-ink-muted sm:text-sm">{f.label}</span>
              </li>
            ))}
          </ul>
          <Link href={localizedPath('about', locale)} className={buttonClass('primary', 'lg', 'mt-8')}>
            {a.cta}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
