import type { Metadata } from "next";
import { listAllStores, sanitizeStoreForAdmin } from "@/lib/tenantStore";
import { listMarketingMembers, listMarketingVisits } from "@/lib/marketingStore";
import { listPayments } from "@/lib/paymentStore";
import { getAuthSession } from "@/lib/rbacAuth";
import { SuperAdminConsole } from "@/components/admin/SuperAdminConsole";
import { UnifiedLoginForm } from "@/components/auth/UnifiedLoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Super Admin — Subdomains, Payments & Marketing CRM",
  robots: { index: false, follow: false },
};

export default async function SuperAdminPage() {
  const session = await getAuthSession();

  if (!session || session.role !== "SUPER_ADMIN") {
    return (
      <main className="min-h-screen bg-slate-50 py-16 px-4">
        <UnifiedLoginForm
          scope="super_admin"
          title="Super Admin Login Required"
          subtitle={
            session?.role === "STORE_ADMIN"
              ? `Signed in as Store Admin (${session.subdomain}). Super Admin credentials required.`
              : "Sign in with your Super Admin credentials to manage subdomains, payments & marketing CRM."
          }
          redirectAfterLogin="/super-admin"
        />
      </main>
    );
  }

  const [stores, members, visits, payments] = await Promise.all([
    listAllStores(),
    listMarketingMembers(),
    listMarketingVisits(),
    listPayments(),
  ]);
  return (
    <SuperAdminConsole
      initialStores={stores.map(sanitizeStoreForAdmin)}
      initialMembers={members}
      initialVisits={visits}
      initialPayments={payments}
      adminEmail={session.email}
    />
  );
}
