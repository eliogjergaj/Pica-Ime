import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buttonClass } from '@/components/ui/button';
import { localizedPath } from '@/i18n/routes';
import { whatsappLink, type RestaurantSettings } from '@/config/restaurant';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export function Hero({ locale, dict, settings }: { locale: Locale; dict: Dictionary; settings: RestaurantSettings }) {
  const h = dict.hero;
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white lg:items-center">
      <Image
        src="/images/site/hero.jpg"
        alt={h.imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center] lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/55 lg:to-transparent" aria-hidden />

      <div className="container-page pt-32 pb-14 lg:py-40">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up text-tomato-100">{h.eyebrow}</p>
          <h1 className="mt-5 animate-fade-up font-display text-[2.6rem] leading-[1.05] font-medium tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl">
            {h.title}
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">{h.text}</p>
          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <Link href={localizedPath('menu', locale)} className={buttonClass('primary', 'lg')}>
              {h.ctaMenu}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={whatsappLink(settings.whatsappNumber)} target="_blank" rel="noopener noreferrer" className={buttonClass('light', 'lg')}>
              <MessageCircle className="size-4" aria-hidden />
              {h.ctaOrder}
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg animate-fade-up grid-cols-3 gap-4 border-t border-white/15 pt-6 [animation-delay:320ms]">
            {h.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-medium whitespace-nowrap sm:text-3xl">{f.value}</span>
                  <span className="mt-1 block text-xs leading-snug text-white/65 sm:text-sm">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
