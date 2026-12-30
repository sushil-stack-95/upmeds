import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoreBySubdomainOrDomain, toPublicTenantStore } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { TenantStorefront } from "@/components/tenant/TenantStorefront";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    return { title: "Store Not Found" };
  }

  const hostUrl = store.customDomain
    ? `https://${store.customDomain}`
    : `https://${store.subdomain}.upmeds.in`;

  return {
    title: `${store.storeName} (${store.city}) — UP FSDA Compliant Pharmacy`,
    description: `${store.storeName}, ${store.city}. Drug License: ${store.drugLicenseNo}. Pharmacist: ${store.pharmacist.name} (${store.pharmacist.regNo}). Weekly medicine stock, brands & contact.`,
    alternates: {
      canonical: hostUrl,
    },
    openGraph: {
      title: `${store.storeName} — ${store.city}`,
      description: store.theme.tagline,
      url: hostUrl,
      type: "website",
    },
  };
}

export default async function TenantHomePage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    notFound();
  }

  const publicStore = toPublicTenantStore(store);
  const basePath = await getTenantBasePath(store.subdomain);
  const hostUrl = store.customDomain
    ? `https://${store.customDomain}`
    : `https://${store.subdomain}.upmeds.in`;

  const isDoctorPortfolio =
    (store.theme.template === "doctor-portfolio" ||
      store.billing.planType === "DOCTOR_PORTFOLIO") &&
    Boolean(store.doctorPortfolio?.enabled);

  const jsonLd = isDoctorPortfolio
    ? {
        "@context": "https://schema.org",
        "@type": "Physician",
        name: store.doctorPortfolio?.fullName || store.storeName,
        medicalSpecialty: store.doctorPortfolio?.specialty || "General Medicine",
        url: hostUrl,
        telephone:
          store.doctorPortfolio?.practiceLocations?.[0]?.clinicContactNumber ||
          store.contactPhone,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            store.doctorPortfolio?.practiceLocations?.[0]?.address || store.location.address,
          addressLocality: store.city,
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
      }
    : {
        "@context": "https://schema.org",
        "@type": "Pharmacy",
        name: store.storeName,
        url: hostUrl,
        telephone: store.contactPhone,
        email: store.contactEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: store.location.address,
          addressLocality: store.city,
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TenantStorefront store={publicStore} basePath={basePath} />
    </>
  );
}
