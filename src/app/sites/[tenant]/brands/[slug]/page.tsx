import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Phone, Sparkles } from "lucide-react";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string; slug: string }>;
}): Promise<Metadata> {
  const { tenant, slug } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  const brand = store?.newArrivals.find((b) => b.slug === slug);

  if (!store || !brand) {
    return { title: "Brand Not Found" };
  }

  return {
    title: brand.seoTitle || `${brand.productName} at ${store.storeName}, ${store.city}`,
    description: `${brand.productName} (${brand.genericSalt}) by ${brand.manufacturer} available at ${store.storeName}, ${store.city}. DL: ${store.drugLicenseNo}.`,
  };
}

export default async function TenantBrandSeoPage({
  params,
}: {
  params: Promise<{ tenant: string; slug: string }>;
}) {
  const { tenant, slug } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  const brand = store?.newArrivals.find((b) => b.slug === slug);

  if (!store || !brand) {
    notFound();
  }

  const basePath = await getTenantBasePath(store.subdomain);
  const backHref = basePath || "/";
  const hostUrl = store.customDomain
    ? `https://${store.customDomain}`
    : `https://${store.subdomain}.upmeds.in`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: brand.productName,
        brand: { "@type": "Brand", name: brand.manufacturer },
        description: `${brand.genericSalt} available at ${store.storeName}, ${store.city}.`,
        offers: {
          "@type": "Offer",
          availability: brand.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: { "@type": "Pharmacy", name: store.storeName, url: hostUrl },
        },
      },
      {
        "@type": "LocalBusiness",
        name: store.storeName,
        url: hostUrl,
        telephone: store.contactPhone,
        address: store.location.address,
      },
    ],
  };

  const waHref = `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${store.storeName}, I saw ${brand.productName} on your website. Is it currently available?`
  )}`;

  const saltHead = brand.genericSalt.split(/\s+/)[0]?.toLowerCase() || "";
  const sameSaltAlternatives = store.brands.filter((b) => {
    if (!b.isVisiblePublic) return false;
    if (b.medicineName.toLowerCase() === brand.productName.toLowerCase()) return false;
    if (!saltHead) return false;
    return b.genericSalt.toLowerCase().includes(saltHead);
  });

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {store.storeName}</span>
        </Link>

        <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{
                backgroundColor: `${store.theme.primaryColor}15`,
                color: store.theme.primaryColor,
              }}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase px-3 py-1 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5" />
              New Brand Arrival • Auto-SEO Indexed
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Highlight until {brand.highlightUntil}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {brand.productName}
          </h1>

          <div className="grid sm:grid-cols-2 gap-4 text-sm bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <div className="text-xs text-slate-500">Brand Name</div>
              <div className="font-bold text-slate-900">{brand.brandName}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Manufacturer</div>
              <div className="font-bold text-slate-900">{brand.manufacturer}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Generic Composition / Salt</div>
              <div className="font-bold text-slate-900">{brand.genericSalt}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Availability</div>
              <div className="font-bold text-emerald-700 inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                {brand.inStock ? "In Stock Now" : "Check on Call"}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 space-y-2 text-xs sm:text-sm text-slate-600">
            <div className="font-bold text-slate-900">{store.storeName}</div>
            <div>DL No: {store.drugLicenseNo} &bull; Pharmacist: {store.pharmacist.name} ({store.pharmacist.regNo})</div>
            <div>{store.location.address}</div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: store.theme.accentColor }}
              className="inline-flex items-center gap-2 text-white font-bold px-5 py-3 rounded-xl text-sm shadow hover:opacity-95 transition"
            >
              <Phone className="w-4 h-4" />
              <span>Confirm Stock on WhatsApp</span>
            </a>
            <a
              href={store.location.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold px-5 py-3 rounded-xl text-sm transition"
            >
              <MapPin className="w-4 h-4" />
              <span>Directions on Google Maps</span>
            </a>
          </div>
        </article>

        {sameSaltAlternatives.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Same Generic Salt Alternatives ({brand.genericSalt})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Other brands carrying matching salt available in {store.storeName}&apos;s weekly stock.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {sameSaltAlternatives.map((alt) => (
                <div
                  key={alt.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">{alt.medicineName}</div>
                    <div className="text-slate-500">
                      {alt.manufacturer} &bull; {alt.genericSalt}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-extrabold text-slate-900">MRP ₹{alt.ptc}</div>
                    <div className={alt.inStock ? "text-emerald-700 font-bold" : "text-rose-600"}>
                      {alt.inStock ? "In Stock" : "Out of Stock"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
