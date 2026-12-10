import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireAdminPage, publicSupabaseConfig } from '@/lib/admin/supabase';
import { getProduct, listCategories } from '@/lib/admin/queries';
import { AdminPageHeader } from '@/components/admin/ui';
import { ProductForm } from '@/components/admin/ProductForm';
import type { ProductInput } from '@/lib/admin/types';

export const metadata: Metadata = { title: 'Ndrysho produktin' };

export default async function EditProductPage({ params }: PageProps<'/admin/products/[id]'>) {
  const { id } = await params;
  const { db } = await requireAdminPage();
  const [product, categories] = await Promise.all([getProduct(db, decodeURIComponent(id)), listCategories(db)]);
  if (!product) notFound();

  const initial: ProductInput = {
    id: product.id,
    slug: product.slug,
    category_id: product.category_id,
    name_sq: product.name_sq,
    name_en: product.name_en,
    short_description_sq: product.short_description_sq,
    short_description_en: product.short_description_en,
    description_sq: product.description_sq,
    description_en: product.description_en,
    ingredients_sq: product.ingredients_sq ?? [],
    ingredients_en: product.ingredients_en ?? [],
    image_url: product.image_url,
    image_alt_sq: product.image_alt_sq,
    image_alt_en: product.image_alt_en,
    vegetarian: product.vegetarian,
    spicy: product.spicy,
    featured: product.featured,
    available: product.available,
    badge: (product.badge ?? '') as ProductInput['badge'],
    sort_order: product.sort_order,
    sizes: product.product_sizes.map((s) => ({ size_code: s.size_code, label_sq: s.label_sq, label_en: s.label_en, detail: s.detail ?? '', price: s.price })),
  };

  return (
    <>
      <AdminPageHeader title={product.name_sq} description="Ndryshoni çfarëdo fushe dhe klikoni “Ruaj ndryshimet”. Faqja përditësohet menjëherë." />
      <ProductForm initial={initial} isNew={false} supabase={publicSupabaseConfig()} categories={categories.map((c) => ({ id: c.id, name: c.name_sq, isPizza: c.is_pizza }))} />
    </>
  );
}
