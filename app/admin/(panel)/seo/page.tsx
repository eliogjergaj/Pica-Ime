import type { Metadata } from 'next';
import { requireAdminPage } from '@/lib/admin/supabase';
import { listSeo } from '@/lib/admin/queries';
import { getDictionary } from '@/i18n';
import { localizedPath } from '@/i18n/routes';
import { AdminPageHeader } from '@/components/admin/ui';
import { SeoForm, type SeoPage } from '@/components/admin/SeoForm';

export const metadata: Metadata = { title: 'SEO' };

const pages = [
  { key: 'home', label: 'Kryefaqja' },
  { key: 'menu', label: 'Menyja' },
  { key: 'about', label: 'Rreth nesh' },
  { key: 'offers', label: 'Ofertat' },
  { key: 'contact', label: 'Kontakt' },
] as const;

export default async function SeoPageAdmin() {
  const { db } = await requireAdminPage();
  const saved = await listSeo(db);
  const sq = getDictionary('sq');
  const en = getDictionary('en');
  const data: SeoPage[] = pages.map((p) => {
    const find = (l: 'sq' | 'en') => saved.find((s) => s.route_key === p.key && s.locale === l);
    return {
      key: p.key,
      label: p.label,
      paths: { sq: localizedPath(p.key, 'sq'), en: localizedPath(p.key, 'en') },
      defaults: { sq: sq.meta[p.key], en: en.meta[p.key] },
      values: {
        sq: { title: find('sq')?.title ?? '', description: find('sq')?.description ?? '' },
        en: { title: find('en')?.title ?? '', description: find('en')?.description ?? '' },
      },
    };
  });
  return (
    <>
      <AdminPageHeader
        title="SEO – Google"
        description="Titulli dhe përshkrimi që shfaqen në rezultatet e Google për çdo faqe. Fushat bosh përdorin tekstin standard, të shkruar tashmë me kujdes."
      />
      <SeoForm pages={data} />
    </>
  );
}
