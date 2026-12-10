import { AdminShell } from '@/components/admin/AdminShell';
import { requireAdminPage } from '@/lib/admin/supabase';
import { getSettingsRow } from '@/lib/admin/queries';

export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { db, user } = await requireAdminPage();
  const settings = await getSettingsRow(db);
  const demo = settings ? settings.is_demo !== false : true;
  return (
    <AdminShell email={user.email ?? ''} demo={demo}>
      {children}
    </AdminShell>
  );
}
