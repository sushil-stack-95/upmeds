import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Image as ImageIcon, MapPin } from "lucide-react";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { resolveGalleryImage } from "@/config/themes";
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
  const { primaryColor, template } = publicStore.theme;
  const isHospital =
    template === "hospital-care" || publicStore.billing.planType === "HOSPITAL_PHARMACY";
  const isDoctorPortfolio =
    (template === "doctor-portfolio" || publicStore.billing.planType === "DOCTOR_PORTFOLIO") &&
    Boolean(publicStore.doctorPortfolio?.enabled);

  const cards =
    isDoctorPortfolio && (publicStore.doctorPortfolio?.galleryPhotos?.length || 0) > 0
      ? publicStore.doctorPortfolio!.galleryPhotos.map((p) => ({
          id: p.id,
          title: p.title,
          caption: p.caption,
          imageUrl: p.imageUrl,
        }))
      : publicStore.gallery;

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((g, idx) => (
            <div
              key={g.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col"
            >
              <div className="aspect-[16/10] w-full bg-slate-100 relative overflow-hidden">
                <img
                  src={resolveGalleryImage(g.imageUrl, idx, isHospital)}
                  alt={g.title}
                  className="w-full h-full object-cover"
                />
                <span
                  style={{ backgroundColor: primaryColor }}
                  className="absolute top-3 left-3 inline-flex items-center gap-1 text-[11px] font-bold text-white px-2.5 py-1 rounded-full shadow"
                >
                  <ImageIcon className="w-3 h-3" />
                  <span>Verified Photo</span>
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <div className="font-bold text-base text-slate-900">{g.title}</div>
                <div className="text-xs text-slate-600">{g.caption}</div>
              </div>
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
