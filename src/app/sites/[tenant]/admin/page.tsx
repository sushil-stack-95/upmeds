import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoreBySubdomainOrDomain, sanitizeStoreForAdmin } from "@/lib/tenantStore";
import { listPayments } from "@/lib/paymentStore";
import { getOrderStorageEngineLabel, listOrdersBySubdomain } from "@/lib/orderStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { getAuthSession } from "@/lib/rbacAuth";
import { StoreAdminConsole } from "@/components/admin/StoreAdminConsole";
import { UnifiedLoginForm } from "@/components/auth/UnifiedLoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Store Admin Panel",
  robots: { index: false, follow: false },
};

export default async function TenantAdminPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    notFound();
  }

  const [basePath, session] = await Promise.all([
    getTenantBasePath(store.subdomain),
    getAuthSession(),
  ]);

  const allowed =
    session?.role === "SUPER_ADMIN" ||
    (session?.role === "STORE_ADMIN" &&
      session.subdomain?.toLowerCase() === store.subdomain.toLowerCase());

  if (!allowed) {
    return (
      <main className="min-h-screen bg-slate-50 py-16 px-4">
        <UnifiedLoginForm
          scope="store_admin"
          fixedSubdomain={store.subdomain}
          title={`${store.storeName} — Admin Login`}
          subtitle={
            session?.role === "STORE_ADMIN"
              ? `Signed in as "${session.subdomain}". Please login with "${store.subdomain}" credentials.`
              : "Sign in with your Store Subdomain / Admin Email & Password."
          }
          redirectAfterLogin={basePath ? `${basePath}/admin` : "/admin"}
          backHref={basePath || "/"}
          backLabel={`Back to ${store.storeName}`}
        />
      </main>
    );
  }

  const [payments, orders] = await Promise.all([
    listPayments({ subdomain: store.subdomain }),
    listOrdersBySubdomain(store.subdomain),
  ]);
  return (
    <StoreAdminConsole
      initialStore={sanitizeStoreForAdmin(store)}
      initialPayments={payments}
      initialOrders={orders}
      orderEngine={getOrderStorageEngineLabel()}
      basePath={basePath}
      userRole={session.role}
    />
  );
}
