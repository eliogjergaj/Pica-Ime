import { Clock, MapPin, Phone, Truck } from 'lucide-react';
import { displayTime, type RestaurantSettings } from '@/config/restaurant';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

/** Address, phone, hours and ordering options, shared by the homepage and the contact page. */
export function ContactDetails({ locale, dict, settings: restaurant, inverted = false }: { locale: Locale; dict: Dictionary; settings: RestaurantSettings; inverted?: boolean }) {
  const c = dict.contactPreview;
  const city = restaurant.address.city[locale];
  const muted = inverted ? 'text-white/70' : 'text-ink-soft';
  const iconBox = cn('grid size-11 shrink-0 place-items-center rounded-2xl', inverted ? 'bg-white/10 text-tomato-400' : 'bg-tomato-50 text-tomato-600');
  const title = cn('font-sans text-sm font-semibold', inverted ? 'text-white' : 'text-ink');

  return (
    <dl className="grid gap-7 sm:grid-cols-2">
      <div className="flex gap-4">
        <span className={iconBox}><MapPin className="size-5" aria-hidden /></span>
        <div>
          <dt className={title}>{c.address}</dt>
          <dd className={cn('mt-1 text-sm leading-relaxed', muted)}>
            <address className="not-italic">
              {restaurant.address.street}<br />
              {restaurant.address.postalCode} {city}, {restaurant.address.countryName[locale]}
            </address>
          </dd>
        </div>
      </div>
      <div className="flex gap-4">
        <span className={iconBox}><Phone className="size-5" aria-hidden /></span>
        <div>
          <dt className={title}>{c.phone}</dt>
          <dd className={cn('mt-1 text-sm', muted)}>
            <a href={`tel:${restaurant.phoneE164}`} className="-my-2 inline-block py-2 underline-offset-4 hover:underline">{restaurant.phoneDisplay}</a>
          </dd>
        </div>
      </div>
      <div className="flex gap-4">
        <span className={iconBox}><Clock className="size-5" aria-hidden /></span>
        <div>
          <dt className={title}>{c.hours}</dt>
          <dd className={cn('mt-1 space-y-0.5 text-sm', muted)}>
            {restaurant.openingHours.map((h) => (
              <p key={h.label.en}>
                {h.label[locale]}: <span className="tabular-nums">{h.opens}–{displayTime(h.closes)}</span>
              </p>
            ))}
          </dd>
        </div>
      </div>
      <div className="flex gap-4">
        <span className={iconBox}><Truck className="size-5" aria-hidden /></span>
        <div>
          <dt className={title}>{c.ordering}</dt>
          <dd className={cn('mt-1 text-sm leading-relaxed', muted)}>
            {c.orderingText}
            <span className="mt-1 block">
              {dict.cart.delivery}: {formatPrice(restaurant.delivery.fee, locale)} · {dict.cart.deliveryFree} ≥ {formatPrice(restaurant.delivery.freeFrom, locale)}
            </span>
          </dd>
        </div>
      </div>
    </dl>
  );
}
