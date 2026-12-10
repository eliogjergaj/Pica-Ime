import type { LocalizedString } from '@/types';

/**
 * DEFAULT restaurant settings.
 *
 * These values are used until the owner saves settings in the admin panel (/admin/settings),
 * and as a fallback whenever the database is not configured or unreachable.
 *
 * ⚠️ DEMO DATA: the address, phone, WhatsApp number, e-mail, coordinates and social links below
 * are FICTIONAL placeholders for demonstration.
 */

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export const daysOfWeek: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export interface OpeningHoursRule {
  days: DayOfWeek[];
  label: LocalizedString;
  opens: string; // HH:mm
  closes: string; // HH:mm
}

export interface RestaurantSettings {
  isDemo: boolean;
  name: string;
  tagline: LocalizedString;
  phoneDisplay: string;
  phoneE164: string;
  /** Digits only, international format, e.g. 355691234567 */
  whatsappNumber: string;
  email: string;
  address: {
    street: string;
    city: LocalizedString;
    postalCode: string;
    country: string; // ISO code
    countryName: LocalizedString;
  };
  geo: { latitude: number; longitude: number };
  priceRange: string;
  openingHours: OpeningHoursRule[];
  social: { instagram: string; facebook: string };
  delivery: {
    fee: number;
    freeFrom: number;
    minimumOrder: number;
    estimatedMinutes: { min: number; max: number };
    area: LocalizedString;
  };
}

const DEMO_WHATSAPP = '355690000000'; // fictional – digits only, international format

export const defaultSettings: RestaurantSettings = {
  isDemo: true,
  name: 'PICA IME',
  tagline: { sq: 'Pizzeria artizanale', en: 'Artisan pizzeria' },
  phoneDisplay: '+355 69 000 0000',
  phoneE164: '+355690000000',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEMO_WHATSAPP).replace(/\D/g, ''),
  email: 'porosi@pica-ime.example',
  address: {
    street: 'Rruga Shembull 10',
    city: { sq: 'Tiranë', en: 'Tirana' },
    postalCode: '1001',
    country: 'AL',
    countryName: { sq: 'Shqipëri', en: 'Albania' },
  },
  geo: { latitude: 41.3275, longitude: 19.8187 },
  priceRange: '$$',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], label: { sq: 'E hënë – E enjte', en: 'Monday – Thursday' }, opens: '11:00', closes: '23:00' },
    { days: ['Friday', 'Saturday'], label: { sq: 'E premte – E shtunë', en: 'Friday – Saturday' }, opens: '11:00', closes: '23:59' },
    { days: ['Sunday'], label: { sq: 'E diel', en: 'Sunday' }, opens: '12:00', closes: '23:00' },
  ],
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  delivery: {
    fee: 150,
    freeFrom: 2500,
    minimumOrder: 600,
    estimatedMinutes: { min: 30, max: 45 },
    area: { sq: 'Tiranë – qendër dhe lagjet përreth', en: 'Central Tirana and surrounding neighbourhoods' },
  },
};

/** Fixed brand facts that are not edited from the admin panel. */
export const brand = {
  legalName: 'PICA IME Pizzeria',
  servesCuisine: ['Pizza', 'Italian'],
  currency: 'ALL',
} as const;

/* ---------- Link helpers (pure, usable on server and client) ---------- */

export function whatsappLink(number: string, text?: string): string {
  const base = `https://wa.me/${number.replace(/\D/g, '')}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mapsLink(geo: RestaurantSettings['geo']): string {
  return `https://www.google.com/maps/search/?api=1&query=${geo.latitude},${geo.longitude}`;
}

export function mapsEmbedUrl(geo: RestaurantSettings['geo'], locale: string): string {
  return `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}&z=16&hl=${locale}&output=embed`;
}

/** "23:59" is stored for "until midnight"; show it as 00:00. */
export function displayTime(t: string): string {
  return t === '23:59' ? '00:00' : t;
}
