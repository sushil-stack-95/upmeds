import type { Metadata } from "next";
import { getAuthenticatedMarketingMemberId } from "@/lib/marketingAuth";
import { getMarketingMemberById, listMarketingVisits } from "@/lib/marketingStore";
import { listAllStores } from "@/lib/tenantStore";
import { MarketingPortalClient } from "@/components/marketing/MarketingPortalClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "upmeds Field App — Marketing Visits & Referrals",
  robots: { index: false, follow: false },
};

export default async function MarketingPortalPage() {
  const memberId = await getAuthenticatedMarketingMemberId();
  const member = memberId ? (await getMarketingMemberById(memberId)) || null : null;

  const [visits, allStores] = member
    ? await Promise.all([
        listMarketingVisits({ memberId: member.id }),
        listAllStores(),
      ])
    : [[], []];

  const referrals = member
    ? allStores
        .filter((s) => s.referral?.marketingMemberId === member.id)
        .map((s) => ({
          id: s.id,
          subdomain: s.subdomain,
          storeName: s.storeName,
          city: s.city,
          planType: s.billing.planType,
          status: s.billing.status,
          linkedAt: s.referral?.linkedAt || s.createdAt,
        }))
    : [];

  return (
    <MarketingPortalClient
      initialMember={member}
      initialVisits={visits}
      initialReferrals={referrals}
    />
  );
}
