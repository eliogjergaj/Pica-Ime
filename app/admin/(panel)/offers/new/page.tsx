import type { Metadata } from 'next';
import { requireAdminPage, publicSupabaseConfig } from '@/lib/admin/supabase';
import { listOffers } from '@/lib/admin/queries';
import { AdminPageHeader } from '@/components/admin/ui';
import { OfferForm } from '@/components/admin/OfferForm';

export const metadata: Metadata = { title: 'Ofertë e re' };

export default async function NewOfferPage() {
  const { db } = await requireAdminPage();
  const offers = await listOffers(db);
  const sort = offers.reduce((m, o) => Math.max(m, o.sort_order), 0) + 1;
  return (
    <>
      <AdminPageHeader title="Ofertë e re" />
      <OfferForm
        isNew
        supabase={publicSupabaseConfig()}
        initial={{
          id: '', slug: '', title_sq: '', title_en: '', description_sq: '', description_en: '', includes_sq: [], includes_en: [],
          conditions_sq: '', conditions_en: '', highlight_sq: '', highlight_en: '', image_url: '', image_alt_sq: '', image_alt_en: '',
          price: NaN, original_price: null, active: true, starts_at: null, ends_at: null, sort_order: sort,
        }}
      />
    </>
  );
}
