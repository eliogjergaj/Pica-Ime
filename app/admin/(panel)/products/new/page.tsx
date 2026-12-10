import type { Metadata } from 'next';
import { requireAdminPage, publicSupabaseConfig } from '@/lib/admin/supabase';
import { listCategories, listProducts } from '@/lib/admin/queries';
import { AdminPageHeader } from '@/components/admin/ui';
import { ProductForm } from '@/components/admin/ProductForm';
import { emptyProduct } from '@/lib/admin/defaults';

export const metadata: Metadata = { title: 'Produkt i ri' };

export default async function NewProductPage({ searchParams }: PageProps<'/admin/products/new'>) {
  const { db } = await requireAdminPage();
  const [categories, products] = await Promise.all([listCategories(db), listProducts(db)]);
  const sp = await searchParams;
  const wanted = typeof sp.category === 'string' ? sp.category : '';
  const category = categories.find((c) => c.id === wanted) ?? categories[0];
  const sortOrder = products.reduce((m, p) => Math.max(m, p.sort_order), 0) + 1;
  return (
    <>
      <AdminPageHeader title="Produkt i ri" description="Plotësoni informacionin, ngarkoni foton dhe vendosni çmimet. Produkti shfaqet në meny sapo ta ruani." />
      <ProductForm
        isNew
        supabase={publicSupabaseConfig()}
        categories={categories.map((c) => ({ id: c.id, name: c.name_sq, isPizza: c.is_pizza }))}
        initial={emptyProduct(category?.id ?? '', sortOrder, category?.is_pizza ?? true)}
      />
    </>
  );
}
