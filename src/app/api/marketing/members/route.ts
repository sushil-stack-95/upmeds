import { NextRequest, NextResponse } from "next/server";
import {
  listMarketingMembers,
  registerMarketingMember,
  toggleMarketingMemberStatus,
  updateMarketingMemberPassword,
} from "@/lib/marketingStore";
import { requireSuperAdmin } from "@/lib/rbacAuth";

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  const members = await listMarketingMembers();
  return NextResponse.json({ members });
}

export async function POST(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;
  try {
    const body = await req.json();
    const member = await registerMarketingMember({
      name: String(body.name || ""),
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      password: String(body.password || ""),
    });
    return NextResponse.json({ ok: true, member }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add member.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;
  try {
    const body = await req.json();
    const memberId = String(body.memberId || "");
    if (!memberId) {
      return NextResponse.json({ error: "memberId is required." }, { status: 400 });
    }

    if (body.newPassword) {
      const updated = await updateMarketingMemberPassword(
        memberId,
        String(body.newPassword)
      );
      return NextResponse.json({ ok: true, member: updated });
    }

    if (body.status === "ACTIVE" || body.status === "DISABLED") {
      const updated = await toggleMarketingMemberStatus(memberId, body.status);
      return NextResponse.json({ ok: true, member: updated });
    }

    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Update failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
