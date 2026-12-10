import type { Metadata } from 'next';
import { requireAdminPage } from '@/lib/admin/supabase';
import { getSettingsRow } from '@/lib/admin/queries';
import { settingsFromRow, type SettingsRow } from '@/lib/data/settings';
import { AdminPageHeader } from '@/components/admin/ui';
import { SettingsForm } from '@/components/admin/SettingsForm';
import type { SettingsInput } from '@/lib/admin/types';

export const metadata: Metadata = { title: 'Restoranti' };

export default async function SettingsPage() {
  const { db } = await requireAdminPage();
  const row = await getSettingsRow(db);
  const s = settingsFromRow(row as Partial<SettingsRow> | null); // what the site shows right now
  const initial: SettingsInput = {
    name: s.name,
    is_demo: s.isDemo,
    tagline_sq: s.tagline.sq,
    tagline_en: s.tagline.en,
    phone_display: s.phoneDisplay,
    phone_e164: s.phoneE164,
    whatsapp_number: s.whatsappNumber,
    email: s.email,
    street: s.address.street,
    city_sq: s.address.city.sq,
    city_en: s.address.city.en,
    postal_code: s.address.postalCode,
    country_sq: s.address.countryName.sq,
    country_en: s.address.countryName.en,
    latitude: s.geo.latitude,
    longitude: s.geo.longitude,
    price_range: s.priceRange,
    opening_hours: s.openingHours.map((h) => ({ days: h.days, label_sq: h.label.sq, label_en: h.label.en, opens: h.opens, closes: h.closes === '23:59' ? '00:00' : h.closes })),
    delivery_fee: s.delivery.fee,
    free_delivery_from: s.delivery.freeFrom,
    minimum_order: s.delivery.minimumOrder,
    delivery_min_minutes: s.delivery.estimatedMinutes.min,
    delivery_max_minutes: s.delivery.estimatedMinutes.max,
    delivery_area_sq: s.delivery.area.sq,
    delivery_area_en: s.delivery.area.en,
    instagram_url: s.social.instagram,
    facebook_url: s.social.facebook,
  };
  return (
    <>
      <AdminPageHeader
        title="Restoranti"
        description="Kontakti, adresa, orari dhe dërgesa. Këto të dhëna shfaqen në gjithë faqen, në Google dhe në mesazhet e porosive në WhatsApp."
      />
      {!row ? (
        <p className="mb-6 rounded-xl bg-olive-50 px-4 py-3 text-sm text-olive-700">
          Këto janë vlerat demonstruese të faqes. Zëvendësojini me të dhënat reale dhe klikoni “Ruaj cilësimet”.
        </p>
      ) : null}
      <SettingsForm initial={initial} />
    </>
  );
}
