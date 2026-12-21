import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { OPEN_BY_LINK } from '@/content/goethe';
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from '@/lib/supabase/config';

// Keeps the Supabase session fresh and sends signed-out visitors to the login page.
// With OPEN_BY_LINK, only the account page itself needs a session; course pages check access themselves.
export async function middleware(request: NextRequest) {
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
  const guarded = path.startsWith('/enseignant') || (OPEN_BY_LINK ? path === '/espace' || path === '/espace/' : path.startsWith('/espace'));
  if (!user && guarded) {
    const url = request.nextUrl.clone();
    url.pathname = '/connexion/';
    url.searchParams.set('suite', path);
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ['/espace/:path*', '/enseignant/:path*', '/connexion/:path*', '/auth/:path*'],
};
