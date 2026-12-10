import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LogoMark } from '@/components/ui/LogoMark';
import { LoginForm } from '@/components/admin/LoginForm';
import { getAdminSession, isSupabaseAuthConfigured } from '@/lib/admin/supabase';

export const metadata: Metadata = { title: 'Hyrja' };
export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  const configured = isSupabaseAuthConfigured();
  if (configured && (await getAdminSession())) redirect('/admin/');

  return (
    <main className="grid min-h-dvh place-items-center bg-ink px-5 py-10">
      <div className="w-full max-w-md rounded-3xl bg-cream p-8 shadow-2xl sm:p-10">
        <div className="flex items-center gap-3">
          <LogoMark className="size-11" />
          <div>
            <p className="font-display text-2xl font-semibold tracking-wide">PICA <span className="text-tomato-600 italic">IME</span></p>
            <p className="text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase">Paneli i menaxhimit</p>
          </div>
        </div>
        <h1 className="mt-8 text-2xl font-medium">Mirë se vini</h1>
        <p className="mt-1 text-sm text-ink-soft">Hyni për të ndryshuar menynë, çmimet, ofertat dhe të dhënat e restorantit.</p>
        <div className="mt-8">
          {configured ? (
            <LoginForm />
          ) : (
            <p className="rounded-xl bg-tomato-50 px-4 py-3 text-sm text-tomato-800">
              Paneli nuk është aktiv: mungojnë të dhënat e lidhjes me Supabase (SUPABASE_URL dhe SUPABASE_ANON_KEY).
            </p>
          )}
        </div>
        <p className="mt-8 text-center text-xs text-ink-muted">
          Keni harruar fjalëkalimin? Kontaktoni administratorin e faqes për ta rivendosur.
        </p>
      </div>
    </main>
  );
}
