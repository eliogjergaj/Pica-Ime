import Link from 'next/link';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { InstagramIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { brand, displayTime, whatsappLink, type RestaurantSettings } from '@/config/restaurant';
import { localizedPath, type RouteKey } from '@/i18n/routes';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

export function Footer({ locale, dict, settings: restaurant }: { locale: Locale; dict: Dictionary; settings: RestaurantSettings }) {
  const links: { key: RouteKey; label: string }[] = [
    { key: 'home', label: dict.nav.home },
    { key: 'menu', label: dict.nav.menu },
    { key: 'about', label: dict.nav.about },
    { key: 'offers', label: dict.nav.offers },
    { key: 'contact', label: dict.nav.contact },
  ];
  const year = new Date().getFullYear();
  const city = restaurant.address.city[locale];

  return (
    <footer className="relative overflow-hidden bg-ink text-white/75">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr] lg:py-20">
        <div>
          <Logo tagline={restaurant.tagline[locale]} inverted />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">{dict.footer.about}</p>
          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">{dict.footer.follow}</p>
          <div className="mt-3 flex gap-2">
            <a href={restaurant.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white">
              <InstagramIcon className="size-4.5" />
            </a>
            <a href={restaurant.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white">
              <FacebookIcon className="size-4.5" />
            </a>
            <a href={whatsappLink(restaurant.whatsappNumber)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white">
              <MessageCircle className="size-4.5" aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label={dict.footer.explore}>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">{dict.footer.explore}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={localizedPath(l.key, locale)} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">{dict.footer.contact}</h2>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-tomato-400" aria-hidden />
              <span>
                {restaurant.address.street}, {city} {restaurant.address.postalCode}
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-tomato-400" aria-hidden />
              <a href={`tel:${restaurant.phoneE164}`} className="hover:text-white">{restaurant.phoneDisplay}</a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-tomato-400" aria-hidden />
              <a href={`mailto:${restaurant.email}`} className="hover:text-white">{restaurant.email}</a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">{dict.footer.hours}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {restaurant.openingHours.map((h) => (
              <li key={h.label.en} className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-tomato-400" aria-hidden />
                <span className="flex flex-1 justify-between gap-3">
                  <span>{h.label[locale]}</span>
                  <span className="tabular-nums text-white">{h.opens}–{displayTime(h.closes)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brand.legalName}. {dict.footer.rights}</p>
          {restaurant.isDemo ? <p>{dict.common.demoNotice}</p> : null}
        </div>
      </div>
    </footer>
  );
}
