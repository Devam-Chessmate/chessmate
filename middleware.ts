import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, isValidAdminToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  // 1. Enforce non-www canonical host (301 Permanent Redirect)
  const host = request.headers.get("host") || "";
  if (host.startsWith("www.")) {
    const newUrl = request.nextUrl.clone();
    newUrl.host = host.replace("www.", "");
    return NextResponse.redirect(newUrl, 301);
  }

  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const isAuthenticated = await isValidAdminToken(token);

  // 2. If user is on the login page
  if (pathname === "/admin/login") {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // 3. Protect all other /admin routes
  if (pathname.startsWith("/admin")) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 4. Protect mutating API routes
  const isApiRoute =
    pathname.startsWith("/api/blogs") || pathname.startsWith("/api/upload");

  if (isApiRoute && request.method !== "GET") {
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: "Unauthorized: Admin session required." },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /* Apply to all routes except static assets */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
