import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantShell } from "@/components/tenant/TenantShell";
import { TenantDoctorPortfolioView } from "@/components/tenant/TenantDoctorPortfolioView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store || !store.doctorPortfolio?.enabled) {
    return { title: "Doctor Portfolio Not Found" };
  }

  return {
    title: `${store.doctorPortfolio.fullName} — ${store.doctorPortfolio.specialty || "Doctor Portfolio"}`,
    description: `${store.doctorPortfolio.fullName} (${store.doctorPortfolio.designation}). Degrees, certifications, awards, and hospital/clinic OPD timings in ${store.city}.`,
  };
}

export default async function TenantDoctorPortfolioPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store || !store.doctorPortfolio?.enabled) {
    notFound();
  }

  const publicStore = toPublicTenantStore(store);
  const basePath = await getTenantBasePath(store.subdomain);

  return (
    <TenantShell store={publicStore} basePath={basePath} activePage="portfolio">
      <TenantDoctorPortfolioView store={publicStore} basePath={basePath} />
    </TenantShell>
  );
}
