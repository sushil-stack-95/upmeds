import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantShell } from "@/components/tenant/TenantShell";
import { TenantDoctorsView } from "@/components/tenant/TenantDoctorsView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) return { title: "Doctors Directory Not Found" };

  return {
    title: `OPD Doctors Directory — ${store.storeName} (${store.city})`,
    description: `View specialist OPD doctors, qualifications, timings, and consultation fees at ${store.storeName}, ${store.city}.`,
  };
}

export default async function TenantDoctorsPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) notFound();

  const publicStore = toPublicTenantStore(store);
  const basePath = await getTenantBasePath(store.subdomain);
  const homeHref = basePath || "/";

  return (
    <TenantShell store={publicStore} basePath={basePath} activePage="doctors">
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
            OPD Doctors Directory ({publicStore.doctors.length})
          </h1>
        </div>

        <TenantDoctorsView
          doctors={publicStore.doctors}
          primaryColor={publicStore.theme.primaryColor}
        />
      </main>
    </TenantShell>
  );
}
