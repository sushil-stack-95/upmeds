import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantShell } from "@/components/tenant/TenantShell";
import { TenantShopView } from "@/components/tenant/TenantShopView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store || !store.billing?.ecommerceEnabled) {
    return { title: "Online Shop Not Active" };
  }

  return {
    title: `Order Medicines Online — ${store.storeName} (${store.city})`,
    description: `Browse OTC & wellness products from ${store.storeName}, ${store.city} and order via WhatsApp or verified pharmacy payment link. DL: ${store.drugLicenseNo}.`,
  };
}

export default async function TenantShopPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store || !store.billing?.ecommerceEnabled) {
    notFound();
  }

  const publicStore = toPublicTenantStore(store);
  const basePath = await getTenantBasePath(store.subdomain);
  const homeHref = basePath || "/";

  return (
    <TenantShell store={publicStore} basePath={basePath} activePage="shop">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {store.storeName}</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Online Pharmacy Order &amp; Checkout
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Order directly from {store.storeName} ({store.city}) via WhatsApp or pharmacy payment gateway.
          </p>
        </div>

        <TenantShopView store={publicStore} basePath={basePath} />
      </main>
    </TenantShell>
  );
}
