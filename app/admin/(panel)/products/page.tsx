import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { requireAdminPage } from '@/lib/admin/supabase';
import { listCategories, listProducts } from '@/lib/admin/queries';
import { AdminPageHeader, adminButton } from '@/components/admin/ui';
import { ProductsTable } from '@/components/admin/ProductsTable';

export const metadata: Metadata = { title: 'Produktet' };

export default async function ProductsPage({ searchParams }: PageProps<'/admin/products'>) {
  const { db } = await requireAdminPage();
  const sp = await searchParams;
  const initialCategory = typeof sp.cat === 'string' ? sp.cat : 'all';
  const [products, categories] = await Promise.all([listProducts(db), listCategories(db)]);
  return (
    <>
      <AdminPageHeader
        title="Produktet"
        description="Klikoni një produkt për ta ndryshuar. Me çelësat mund ta fshihni nga menyja ose ta shfaqni në kryefaqe menjëherë."
        actions={<Link href="/admin/products/new/" className={adminButton.primary}><Plus className="size-4" aria-hidden />Shto produkt</Link>}
      />
      <ProductsTable
        initialCategory={initialCategory}
        categories={categories.map((c) => ({ id: c.id, name: c.name_sq }))}
        products={products.map((p) => ({
          id: p.id,
          name: p.name_sq,
          image: p.image_url,
          categoryId: p.category_id,
          minPrice: p.product_sizes.length ? Math.min(...p.product_sizes.map((s) => s.price)) : 0,
          sizes: p.product_sizes.length,
          available: p.available,
          featured: p.featured,
        }))}
      />
    </>
  );
}
