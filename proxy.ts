import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { defaultLocale, locales } from '@/i18n/config';

/**
 * 1. Public site: Albanian is the default – "/" → "/sq/", "/menu" → "/sq/menu/".
 *    No Accept-Language sniffing, so crawlers and visitors always reach a stable URL.
 * 2. Admin panel (/admin): refreshes the Supabase session cookie and sends signed-out visitors
 *    to the login page. (Every admin page and action also re-checks admin rights on the server.)
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1] ?? '';

  if (first === 'admin') return adminGate(request);
  if ((locales as readonly string[]).includes(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const rest = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  url.pathname = `/${defaultLocale}${rest}`;
  return NextResponse.redirect(url, 308);
}

async function adminGate(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return response; // the login page explains that Supabase is not configured

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const isLogin = request.nextUrl.pathname.startsWith('/admin/login');
  if (!user && !isLogin) {
    const login = request.nextUrl.clone();
    login.pathname = '/admin/login/';
    login.search = '';
    return NextResponse.redirect(login);
  }
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  // Skip Next internals, API routes, static files and metadata files (anything with an extension).
  matcher: ['/((?!_next/|api/|images/|.*\\..*).*)'],
};
