import type { Metadata } from 'next';
import { requireAdminPage } from '@/lib/admin/supabase';
import { AdminPageHeader, Card } from '@/components/admin/ui';
import { PasswordForm } from '@/components/admin/PasswordForm';

export const metadata: Metadata = { title: 'Llogaria' };

export default async function AccountPage() {
  const { user, role } = await requireAdminPage();
  return (
    <>
      <AdminPageHeader title="Llogaria" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Të dhënat e hyrjes">
          <dl className="space-y-3 text-sm">
            <div><dt className="text-ink-muted">Email</dt><dd className="font-semibold">{user.email}</dd></div>
            <div><dt className="text-ink-muted">Roli</dt><dd className="font-semibold">{role === 'owner' ? 'Pronar' : 'Redaktor'}</dd></div>
            <div><dt className="text-ink-muted">Hyrja e fundit</dt><dd className="font-semibold">{user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString('sq-AL', { timeZone: 'Europe/Tirane' }) : '–'}</dd></div>
          </dl>
        </Card>
        <Card title="Ndrysho fjalëkalimin" description="Përdorni të paktën 10 karaktere. Mos e ndani me askënd.">
          <PasswordForm />
        </Card>
      </div>
    </>
  );
}
