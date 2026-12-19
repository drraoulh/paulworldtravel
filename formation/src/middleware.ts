import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from '@/lib/supabase/config';
import { zoneForCountry } from '@/content/offers';

// Keeps the Supabase session fresh and sends signed-out visitors to the login page.
export async function middleware(request: NextRequest) {
  // Home and packs pages: static HTML, only the price zone is attached (cookie read by an inline script).
  if (request.nextUrl.pathname === '/' || request.nextUrl.pathname.startsWith('/packs')) {
    const res = NextResponse.next();
    const zone = zoneForCountry(request.headers.get('x-vercel-ip-country'));
    if (request.cookies.get('pwt_zone')?.value !== zone) res.cookies.set('pwt_zone', zone, { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' });
    return res;
  }
  let response = NextResponse.next({ request });
  if (!supabaseConfigured) return response;

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  if (!user && (path.startsWith('/espace') || path.startsWith('/admin'))) {
    const url = request.nextUrl.clone();
    url.pathname = '/connexion/';
    url.searchParams.set('suite', path);
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ['/', '/packs/:path*', '/espace/:path*', '/admin/:path*', '/connexion/:path*', '/auth/:path*'],
};
