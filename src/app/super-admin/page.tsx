import type { Metadata } from "next";
import { listAllStores } from "@/lib/tenantStore";
import { listMarketingMembers, listMarketingVisits } from "@/lib/marketingStore";
import { listPayments } from "@/lib/paymentStore";
import { SuperAdminConsole } from "@/components/admin/SuperAdminConsole";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Super Admin — Subdomains, Payments & Marketing CRM",
  robots: { index: false, follow: false },
};

export default async function SuperAdminPage() {
  const [stores, members, visits, payments] = await Promise.all([
    listAllStores(),
    listMarketingMembers(),
    listMarketingVisits(),
    listPayments(),
  ]);
  return (
    <SuperAdminConsole
      initialStores={stores}
      initialMembers={members}
      initialVisits={visits}
      initialPayments={payments}
    />
  );
}
