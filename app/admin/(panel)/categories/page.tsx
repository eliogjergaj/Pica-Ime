import type { Metadata } from 'next';
import { requireAdminPage } from '@/lib/admin/supabase';
import { listCategories, listProducts } from '@/lib/admin/queries';
import { AdminPageHeader } from '@/components/admin/ui';
import { CategoriesManager } from '@/components/admin/CategoriesManager';

export const metadata: Metadata = { title: 'Kategoritë' };

export default async function CategoriesPage() {
  const { db } = await requireAdminPage();
  const [categories, products] = await Promise.all([listCategories(db), listProducts(db)]);
  const counts: Record<string, number> = {};
  for (const p of products) counts[p.category_id] = (counts[p.category_id] ?? 0) + 1;
  return (
    <>
      <AdminPageHeader title="Kategoritë" description="Kategoritë ndajnë menynë në seksione. Përdorni shigjetat për të ndryshuar radhën në faqe." />
      <CategoriesManager categories={categories} counts={counts} />
    </>
  );
}
