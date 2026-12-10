import { ExternalLink } from 'lucide-react';
import { mapsEmbedUrl, mapsLink, type RestaurantSettings } from '@/config/restaurant';

/** Lazy-loaded Google Maps embed (no API key). The link below keeps working if the embed is blocked. */
export function MapEmbed({ locale, title, openLabel, geo }: { locale: string; title: string; openLabel: string; geo: RestaurantSettings['geo'] }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-beige-200 shadow-card ring-1 ring-ink/5">
      <iframe
        src={mapsEmbedUrl(geo, locale)}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-80 w-full border-0 grayscale-[35%] sm:h-96"
        allowFullScreen
      />
      <a href={mapsLink(geo)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white px-5 py-4 text-sm font-semibold text-ink hover:text-tomato-700">
        {openLabel}
        <ExternalLink className="size-4" aria-hidden />
      </a>
    </div>
  );
}
