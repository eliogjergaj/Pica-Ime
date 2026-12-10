import 'server-only';
import { cache } from 'react';
import { daysOfWeek, defaultSettings, type DayOfWeek, type OpeningHoursRule, type RestaurantSettings } from '@/config/restaurant';
import { getPublicClient } from '@/lib/supabase/server';

/** Row shape of public.restaurant_settings (schema.sql + migrations/002_admin.sql). */
export interface SettingsRow {
  name: string | null;
  is_demo: boolean | null;
  tagline_sq: string | null;
  tagline_en: string | null;
  phone_display: string | null;
  phone_e164: string | null;
  whatsapp_number: string | null;
  email: string | null;
  street: string | null;
  city_sq: string | null;
  city_en: string | null;
  postal_code: string | null;
  country_sq: string | null;
  country_en: string | null;
  latitude: number | null;
  longitude: number | null;
  price_range: string | null;
  opening_hours: unknown;
  delivery_fee: number | null;
  free_delivery_from: number | null;
  minimum_order: number | null;
  delivery_min_minutes: number | null;
  delivery_max_minutes: number | null;
  delivery_area_sq: string | null;
  delivery_area_en: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
}

const str = (v: string | null | undefined, fallback: string) => (v && v.trim() ? v.trim() : fallback);
const num = (v: number | null | undefined, fallback: number) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

function parseHours(raw: unknown): OpeningHoursRule[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const rules: OpeningHoursRule[] = [];
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue;
    const o = r as Record<string, unknown>;
    const days = Array.isArray(o.days) ? (o.days.filter((d) => daysOfWeek.includes(d as DayOfWeek)) as DayOfWeek[]) : [];
    const time = /^\d{2}:\d{2}$/;
    if (!days.length || typeof o.opens !== 'string' || typeof o.closes !== 'string' || !time.test(o.opens) || !time.test(o.closes)) continue;
    rules.push({
      days,
      opens: o.opens,
      closes: o.closes,
      label: { sq: String(o.label_sq ?? ''), en: String(o.label_en ?? '') },
    });
  }
  return rules.length ? rules : null;
}

/** Merges a database row over the defaults; any missing value falls back to config/restaurant.ts. */
export function settingsFromRow(row: Partial<SettingsRow> | null): RestaurantSettings {
  const d = defaultSettings;
  if (!row) return d;
  return {
    isDemo: row.is_demo ?? d.isDemo,
    name: str(row.name, d.name),
    tagline: { sq: str(row.tagline_sq, d.tagline.sq), en: str(row.tagline_en, d.tagline.en) },
    phoneDisplay: str(row.phone_display, d.phoneDisplay),
    phoneE164: str(row.phone_e164, d.phoneE164),
    whatsappNumber: str(row.whatsapp_number, d.whatsappNumber).replace(/\D/g, ''),
    email: str(row.email, d.email),
    address: {
      street: str(row.street, d.address.street),
      city: { sq: str(row.city_sq, d.address.city.sq), en: str(row.city_en, d.address.city.en) },
      postalCode: str(row.postal_code, d.address.postalCode),
      country: d.address.country,
      countryName: { sq: str(row.country_sq, d.address.countryName.sq), en: str(row.country_en, d.address.countryName.en) },
    },
    geo: { latitude: num(row.latitude, d.geo.latitude), longitude: num(row.longitude, d.geo.longitude) },
    priceRange: str(row.price_range, d.priceRange),
    openingHours: parseHours(row.opening_hours) ?? d.openingHours,
    social: { instagram: str(row.instagram_url, d.social.instagram), facebook: str(row.facebook_url, d.social.facebook) },
    delivery: {
      fee: num(row.delivery_fee, d.delivery.fee),
      freeFrom: num(row.free_delivery_from, d.delivery.freeFrom),
      minimumOrder: num(row.minimum_order, d.delivery.minimumOrder),
      estimatedMinutes: {
        min: num(row.delivery_min_minutes, d.delivery.estimatedMinutes.min),
        max: num(row.delivery_max_minutes, d.delivery.estimatedMinutes.max),
      },
      area: { sq: str(row.delivery_area_sq, d.delivery.area.sq), en: str(row.delivery_area_en, d.delivery.area.en) },
    },
  };
}

/** Effective restaurant settings for the public site (deduplicated per request). */
export const getSettings = cache(async (): Promise<RestaurantSettings> => {
  const db = getPublicClient();
  if (!db) return defaultSettings;
  try {
    const { data, error } = await db.from('restaurant_settings').select('*').maybeSingle();
    if (error) throw error;
    return settingsFromRow(data as SettingsRow | null);
  } catch (error) {
    const message = error instanceof Error ? error.message : (error as { message?: string })?.message ?? String(error);
    console.warn(`[settings] Using default settings (${message}).`);
    return defaultSettings;
  }
});

export interface SeoOverride {
  title: string;
  description: string;
}

/** Per-page, per-language SEO overrides saved from the admin panel. */
export const getSeoOverrides = cache(async (): Promise<Map<string, SeoOverride>> => {
  const map = new Map<string, SeoOverride>();
  const db = getPublicClient();
  if (!db) return map;
  try {
    const { data, error } = await db.from('page_seo').select('route_key, locale, title, description');
    if (error) throw error;
    for (const r of data ?? []) map.set(`${r.route_key}:${r.locale}`, { title: r.title, description: r.description });
  } catch {
    /* fall back to dictionary metadata */
  }
  return map;
});
