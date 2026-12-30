import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";
import { listPayments } from "@/lib/paymentStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { StoreAdminConsole } from "@/components/admin/StoreAdminConsole";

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

  const [basePath, payments] = await Promise.all([
    getTenantBasePath(store.subdomain),
    listPayments({ subdomain: store.subdomain }),
  ]);
  return (
    <StoreAdminConsole
      initialStore={store}
      initialPayments={payments}
      basePath={basePath}
    />
  );
}
