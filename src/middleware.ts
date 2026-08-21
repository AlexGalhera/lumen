import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth?.user;
  const role = req.auth?.user?.role;

  const needsAuth = [
    "/browse",
    "/curso",
    "/assistir",
    "/conta",
    "/assinatura",
    "/admin",
    "/comunidade",
  ].some((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (needsAuth && !isLoggedIn) {
    const url = new URL("/login", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/admin") && role !== "ADMIN") {
    return NextResponse.redirect(new URL("/browse", req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/browse",
    "/browse/:path*",
    "/curso/:path*",
    "/assistir/:path*",
    "/conta",
    "/conta/:path*",
    "/assinatura",
    "/assinatura/:path*",
    "/admin",
    "/admin/:path*",
    "/comunidade",
    "/comunidade/:path*",
  ],
};
