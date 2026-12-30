import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Image as ImageIcon, MapPin } from "lucide-react";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantShell } from "@/components/tenant/TenantShell";
import { TenantContactBox } from "@/components/tenant/TenantContactBox";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) return { title: "Gallery Not Found" };

  return {
    title: `Store Gallery, Location & Contact — ${store.storeName} (${store.city})`,
    description: `View store photos, address, Google Maps directions, and contact ${store.storeName} in ${store.city}.`,
  };
}

export default async function TenantGalleryPage({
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
  const { primaryColor } = publicStore.theme;

  return (
    <TenantShell store={publicStore} basePath={basePath} activePage="gallery">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {store.storeName}</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Store Gallery, Location &amp; Contact
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {publicStore.gallery.map((g) => (
            <div
              key={g.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2"
            >
              <div
                style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                className="w-10 h-10 rounded-xl flex items-center justify-center"
              >
                <ImageIcon className="w-5 h-5" />
              </div>
              <div className="font-bold text-base text-slate-900">{g.title}</div>
              <div className="text-xs text-slate-600">{g.caption}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-extrabold text-slate-900 text-lg">Address &amp; Google Maps</h2>
            <p className="text-sm text-slate-600">{publicStore.location.address}</p>
            <p className="text-xs text-slate-500">
              Phone: {publicStore.contactPhone} &bull; Email: {publicStore.contactEmail}
            </p>
            <a
              href={publicStore.location.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: primaryColor }}
              className="inline-flex items-center gap-2 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:opacity-95 transition"
            >
              <MapPin className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <TenantContactBox
              subdomain={publicStore.subdomain}
              storeName={publicStore.storeName}
              primaryColor={primaryColor}
            />
          </div>
        </div>
      </main>
    </TenantShell>
  );
}
