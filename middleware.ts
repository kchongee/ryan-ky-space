import { NextResponse, type NextRequest } from "next/server";
import {
  adminSessionToken,
  getAdminPasscode,
  getAdminSessionSecret,
} from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin") || pathname === "/admin/login") {
    return NextResponse.next();
  }

  const passcode = getAdminPasscode();
  const secret = getAdminSessionSecret();

  if (!passcode || !secret) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("error", "missing-env");
    return NextResponse.redirect(url);
  }

  const session = request.cookies.get("admin_session")?.value;
  const expected = await adminSessionToken(passcode, secret);

  if (session === expected) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"],
};
