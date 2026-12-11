import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { verificarSeEhAdmin, ADMIN_SESSION_COOKIE } from '@/lib/admin-auth';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const url = request.nextUrl.clone();

  // Portal do cliente mantido apenas em código para desenvolvimento futuro — bloqueado nas rotas ativas
  if (url.pathname.startsWith('/portal')) {
    url.pathname = '/login';
    url.search = '';
    return NextResponse.redirect(url);
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({
            request: { headers: request.headers },
          });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options });
          response = NextResponse.next({
            request: { headers: request.headers },
          });
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const hasBrowserSession = request.cookies.get(ADMIN_SESSION_COOKIE)?.value === '1';
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protege /admin exigindo cookie volátil da sessão do navegador (encerra ao fechar o navegador)
  if (url.pathname.startsWith('/admin')) {
    if (!user) {
      url.pathname = '/login';
      url.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
      return NextResponse.redirect(url);
    }

    if (!hasBrowserSession) {
      await supabase.auth.signOut();
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = '/login';
      redirectUrl.search = '?reason=session_ended';
      const redirectRes = NextResponse.redirect(redirectUrl);
      response.cookies.getAll().forEach((c) => redirectRes.cookies.set(c));
      return redirectRes;
    }
  }

  // Se já está autenticado com sessão de navegador ativa e sem 2FA pendente, redireciona /login -> /admin
  if (url.pathname.startsWith('/login') && user && hasBrowserSession && verificarSeEhAdmin(user.email)) {
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const needsMfa = aal?.nextLevel === 'aal2' && aal?.currentLevel !== 'aal2';
    if (!needsMfa) {
      const nextPath = url.searchParams.get('next') || '/admin';
      url.pathname = nextPath.startsWith('/admin') ? nextPath : '/admin';
      url.search = '';
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ['/portal/:path*', '/login', '/admin/:path*'],
};
