import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Server-only Supabase access for the public site (read-only, anon key + RLS).
 * The service-role key is intentionally never used anywhere in this project: admin writes go
 * through the signed-in owner's session (lib/admin/supabase.ts) so RLS always applies.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);
}

let publicClient: SupabaseClient | null = null;

/** Read-only client (anon key, subject to Row Level Security). Used for the public menu. */
export function getPublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  publicClient ??= createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return publicClient;
}
