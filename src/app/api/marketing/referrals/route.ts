import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedMarketingMemberId } from "@/lib/marketingAuth";
import { resolveAndMarkMarketingReferral } from "@/lib/marketingStore";
import { listAllStores } from "@/lib/tenantStore";

export async function GET(req: NextRequest) {
  const mine = req.nextUrl.searchParams.get("mine") === "true";

  if (mine) {
    const memberId = await getAuthenticatedMarketingMemberId();
    if (!memberId) {
      return NextResponse.json({ error: "Not logged in." }, { status: 401 });
    }
    const stores = await listAllStores();
    const referredStores = stores
      .filter((s) => s.referral?.marketingMemberId === memberId)
      .map((s) => ({
        id: s.id,
        subdomain: s.subdomain,
        storeName: s.storeName,
        city: s.city,
        planType: s.billing.planType,
        status: s.billing.status,
        linkedAt: s.referral?.linkedAt || s.createdAt,
      }));
    return NextResponse.json({ stores: referredStores });
  }

  const referralCode = req.nextUrl.searchParams.get("code") || undefined;
  const memberId = req.nextUrl.searchParams.get("memberId") || undefined;
  const customerPhone = req.nextUrl.searchParams.get("phone") || undefined;

  const result = await resolveAndMarkMarketingReferral({
    referralCode,
    memberId,
    customerPhone,
    applyConversion: false,
  });

  return NextResponse.json({
    matched: Boolean(result.referral),
    referral: result.referral || null,
    matchedVisit: result.matchedVisit || null,
  });
}
