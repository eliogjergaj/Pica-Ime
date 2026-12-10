import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireAdminPage, publicSupabaseConfig } from '@/lib/admin/supabase';
import { getOffer } from '@/lib/admin/queries';
import { AdminPageHeader } from '@/components/admin/ui';
import { OfferForm } from '@/components/admin/OfferForm';

export const metadata: Metadata = { title: 'Ndrysho ofertën' };

/** Converts a stored timestamp to the YYYY-MM-DD value of a date input (Albania time). */
const toDate = (v: string | null) => (v ? new Date(v).toLocaleDateString('sv-SE', { timeZone: 'Europe/Tirane' }) : null);

export default async function EditOfferPage({ params }: PageProps<'/admin/offers/[id]'>) {
  const { id } = await params;
  const { db } = await requireAdminPage();
  const o = await getOffer(db, decodeURIComponent(id));
  if (!o) notFound();
  return (
    <>
      <AdminPageHeader title={o.title_sq} />
      <OfferForm
        isNew={false}
        supabase={publicSupabaseConfig()}
        initial={{
          id: o.id, slug: o.slug, title_sq: o.title_sq, title_en: o.title_en, description_sq: o.description_sq, description_en: o.description_en,
          includes_sq: o.includes_sq ?? [], includes_en: o.includes_en ?? [], conditions_sq: o.conditions_sq ?? '', conditions_en: o.conditions_en ?? '',
          highlight_sq: o.highlight_sq ?? '', highlight_en: o.highlight_en ?? '', image_url: o.image_url, image_alt_sq: o.image_alt_sq, image_alt_en: o.image_alt_en,
          price: o.price, original_price: o.original_price, active: o.active, starts_at: toDate(o.starts_at), ends_at: toDate(o.ends_at), sort_order: o.sort_order,
        }}
      />
    </>
  );
}
