import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';
import type { SupabaseClient, User } from '@supabase/supabase-js';

/**
 * Supabase client bound to the signed-in admin's session (cookies).
 * All admin reads/writes go through this client, so Row Level Security (is_admin()) is enforced
 * by the database itself, not only by the UI.
 */
export async function createAdminClient(): Promise<SupabaseClient | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const cookieStore = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) cookieStore.set(name, value, options);
        } catch {
          // Called from a Server Component: cookies are refreshed by proxy.ts instead.
        }
      },
    },
  });
}

export interface AdminSession {
  db: SupabaseClient;
  user: User;
  role: 'owner' | 'editor';
}

/** Returns the admin session, or null when not signed in / not an admin / not configured. */
export async function getAdminSession(): Promise<AdminSession | null> {
  const db = await createAdminClient();
  if (!db) return null;
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  // RLS only lets admins read admin_users, so a row here proves admin rights.
  const { data } = await db.from('admin_users').select('role').eq('user_id', user.id).maybeSingle();
  if (!data) return null;
  return { db, user, role: data.role === 'owner' ? 'owner' : 'editor' };
}

/** For admin pages: redirects to the login page when there is no valid admin session. */
export async function requireAdminPage(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login/');
  return session;
}

export function isSupabaseAuthConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);
}

/** Public connection details for the browser (image uploads). The anon/publishable key is public by design. */
export function publicSupabaseConfig(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  return url && key ? { url, key } : null;
}
