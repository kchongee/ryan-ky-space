import { NextResponse } from "next/server";
import {
  adminSessionToken,
  getAdminPasscode,
  getAdminSessionSecret,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    passcode?: string;
  } | null;

  const passcode = getAdminPasscode();
  const secret = getAdminSessionSecret();

  if (!passcode || !secret) {
    return NextResponse.json(
      { ok: false, error: "后台暗号还没有设置。" },
      { status: 500 },
    );
  }

  if (body?.passcode !== passcode) {
    return NextResponse.json(
      { ok: false, error: "暗号不对，这一页先不要让别人碰。" },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set("admin_session", await adminSessionToken(passcode, secret), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return response;
}
