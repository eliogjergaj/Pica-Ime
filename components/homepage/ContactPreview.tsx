import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, Navigation, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactDetails } from '@/components/contact/ContactDetails';
import { buttonClass } from '@/components/ui/button';
import { mapsLink, whatsappLink, type RestaurantSettings } from '@/config/restaurant';
import { localizedPath } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export function ContactPreview({ locale, dict, settings: restaurant }: { locale: Locale; dict: Dictionary; settings: RestaurantSettings }) {
  const c = dict.contactPreview;
  return (
    <section aria-labelledby="contact-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white">
          <div className="grid lg:grid-cols-[1.35fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <SectionHeading id="contact-title" eyebrow={c.eyebrow} title={c.title} inverted />
              <div className="mt-10">
                <ContactDetails locale={locale} dict={dict} settings={restaurant} inverted />
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={whatsappLink(restaurant.whatsappNumber)} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'md')}>
                  <MessageCircle className="size-4" aria-hidden />
                  {c.whatsapp}
                </a>
                <a href={`tel:${restaurant.phoneE164}`} className={buttonClass('light', 'md')}>
                  <Phone className="size-4" aria-hidden />
                  {c.call}
                </a>
                <a href={mapsLink(restaurant.geo)} target="_blank" rel="noopener noreferrer" className={buttonClass('light', 'md')}>
                  <Navigation className="size-4" aria-hidden />
                  {c.directions}
                </a>
              </div>
              <Link href={localizedPath('contact', locale)} className="mt-4 inline-block py-2 text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-white">
                {c.moreInfo}
              </Link>
            </div>
            <div className="relative min-h-72 lg:min-h-full">
              <Image src="/images/site/interior.jpg" alt={dict.aboutPage.imageAlts.interior} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent max-lg:bg-gradient-to-b" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
