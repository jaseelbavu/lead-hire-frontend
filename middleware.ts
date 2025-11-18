import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const auth = req.cookies.get("auth")?.value; // cookie from .NET API
  const { pathname } = req.nextUrl;

  const isLogin = pathname.startsWith("/login");
  const isProtected = pathname.startsWith("/admin");

  // Prevent logged-in users from accessing login page
  if (isLogin && auth) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // Block non-logged in users from protected routes
  if (isProtected && !auth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/admin/:path*",
  ],
};
