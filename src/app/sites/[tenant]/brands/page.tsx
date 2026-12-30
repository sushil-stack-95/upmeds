import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantShell } from "@/components/tenant/TenantShell";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) return { title: "Brands Not Found" };

  return {
    title: `New Medicine Brand Arrivals — ${store.storeName} (${store.city})`,
    description: `Explore newly arrived medicine brands and availability at ${store.storeName}, ${store.city}.`,
  };
}

export default async function TenantBrandsIndexPage({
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
  const brandHref = (slug: string) =>
    basePath ? `${basePath}/brands/${slug}` : `/brands/${slug}`;

  return (
    <TenantShell store={publicStore} basePath={basePath} activePage="brands">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {store.storeName}</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <span>New Brand Arrivals ({publicStore.newArrivals.length})</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Each brand has a dedicated Google-indexed availability page.
          </p>
        </div>

        {publicStore.newArrivals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            No new brand arrivals highlighted right now. Check our{" "}
            <Link href={basePath ? `${basePath}/stock` : "/stock"} className="underline font-bold">
              Medicine Stock list
            </Link>
            .
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {publicStore.newArrivals.map((item) => (
              <Link
                key={item.id}
                href={brandHref(item.slug)}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-400 shadow-sm transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: `${publicStore.theme.primaryColor}15`,
                        color: publicStore.theme.primaryColor,
                      }}
                      className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full"
                    >
                      NEW ARRIVAL
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      /brands/{item.slug}
                    </span>
                  </div>
                  <h2 className="font-bold text-slate-900 text-base mt-2">{item.productName}</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {item.genericSalt} &bull; {item.manufacturer}
                  </p>
                </div>
                <div
                  className="text-xs font-bold flex items-center gap-1"
                  style={{ color: publicStore.theme.primaryColor }}
                >
                  <span>View Availability &amp; Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </TenantShell>
  );
}
