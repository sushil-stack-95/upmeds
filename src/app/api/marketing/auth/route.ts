import { NextRequest, NextResponse } from "next/server";
import {
  getAuthenticatedMarketingMemberId,
  MARKETING_COOKIE_NAME,
  signSessionToken,
} from "@/lib/marketingAuth";
import {
  authenticateMarketingMember,
  getMarketingMemberById,
  registerMarketingMember,
} from "@/lib/marketingStore";

export async function GET() {
  const memberId = await getAuthenticatedMarketingMemberId();
  if (!memberId) {
    return NextResponse.json({ member: null });
  }
  const member = await getMarketingMemberById(memberId);
  return NextResponse.json({ member: member || null });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = body.mode === "register" ? "register" : "login";

    const member =
      mode === "register"
        ? await registerMarketingMember({
            name: String(body.name || ""),
            email: String(body.email || ""),
            phone: String(body.phone || ""),
            password: String(body.password || ""),
          })
        : await authenticateMarketingMember({
            identifier: String(body.identifier || ""),
            password: String(body.password || ""),
          });

    const token = signSessionToken(member.id);
    const res = NextResponse.json(
      { ok: true, member },
      { status: mode === "register" ? 201 : 200 }
    );
    const oneYearSeconds = 60 * 60 * 24 * 365;
    res.cookies.set(MARKETING_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: oneYearSeconds,
      expires: new Date(Date.now() + oneYearSeconds * 1000),
    });
    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Authentication failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(MARKETING_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
