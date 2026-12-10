import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { requireAdminPage } from '@/lib/admin/supabase';
import { listOffers } from '@/lib/admin/queries';
import { AdminPageHeader, adminButton } from '@/components/admin/ui';
import { OffersTable } from '@/components/admin/OffersTable';

export const metadata: Metadata = { title: 'Ofertat' };

export default async function OffersPage() {
  const { db } = await requireAdminPage();
  const offers = await listOffers(db);
  return (
    <>
      <AdminPageHeader
        title="Ofertat"
        description="Aktivizoni ose çaktivizoni ofertat me një klik. Mund të vendosni edhe datë fillimi dhe mbarimi: oferta shfaqet vetëm në ato data."
        actions={<Link href="/admin/offers/new/" className={adminButton.primary}><Plus className="size-4" aria-hidden />Shto ofertë</Link>}
      />
      <OffersTable
        offers={offers.map((o) => ({ id: o.id, title: o.title_sq, image: o.image_url, price: o.price, original: o.original_price, active: o.active, starts: o.starts_at, ends: o.ends_at }))}
      />
    </>
  );
}
