import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, isValidAdminToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  // 1. Enforce non-www canonical host (301 Permanent Redirect)
  const host =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  if (host.startsWith("www.")) {
    const newUrl = request.nextUrl.clone();
    newUrl.hostname = host.replace(/^www\./, "").split(":")[0];
    newUrl.port = "";
    const proto = request.headers.get("x-forwarded-proto");
    if (proto === "https" || proto === "http") {
      newUrl.protocol = `${proto}:`;
    }
    return NextResponse.redirect(newUrl, 301);
  }

  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isMutatingProtectedApi =
    (pathname.startsWith("/api/blogs") || pathname.startsWith("/api/upload")) &&
    request.method !== "GET";

  if (!isAdminRoute && !isMutatingProtectedApi) {
    return NextResponse.next();
  }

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
  if (isAdminRoute) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 4. Protect mutating API routes
  if (isMutatingProtectedApi && !isAuthenticated) {
    return NextResponse.json(
      { error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /* Apply to all routes except static assets */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
