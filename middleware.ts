import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const currentUser = request.cookies.get('userData')?.value;

  // Redirect authenticated users from login/credential pages to dashboard
  if (currentUser && (request.nextUrl.pathname === '/' || request.nextUrl.pathname.startsWith('/en/') || request.nextUrl.pathname.startsWith('/ar/')) && !request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect unauthenticated users from dashboard to login/credential pages
  if (!currentUser && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/en/:path*', '/ar/:path*'],
};
