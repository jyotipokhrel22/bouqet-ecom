import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { UserDataType } from './lib/types';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const rawUser = request.cookies.get('user')?.value;
  const user = rawUser ? (JSON.parse(rawUser) as UserDataType) : undefined;

  const { pathname } = request.nextUrl;

  // If no token or user, redirect to login
  if (!token || !user) {
    const redirectUrl = new URL('/auth/login', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Role-based access control
  if (pathname.startsWith('/seller')) {
    if (user.role !== 'SELLER') {
      // Non-sellers cannot access /seller/*
      const redirectUrl = new URL('/', request.url);
      return NextResponse.redirect(redirectUrl);
    }
  } else {
    // Sellers cannot access non-seller pages if needed
    if (user.role === 'SELLER') {
      const redirectUrl = new URL('/seller', request.url);
      return NextResponse.redirect(redirectUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/seller/:path*'], // adjust to all paths you want to protect
};
