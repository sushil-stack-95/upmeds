import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";
import { getTenantBasePath } from "@/lib/requestHost";
import { QrPosterView } from "@/components/tenant/QrPosterView";

export const dynamic = "force-dynamic";

export default async function TenantQrPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    notFound();
  }

  const basePath = await getTenantBasePath(store.subdomain);
  const displayUrl = store.customDomain
    ? `https://${store.customDomain}`
    : `https://${store.subdomain}.upmeds.in`;

  const qrSvg = await QRCode.toString(displayUrl, {
    type: "svg",
    margin: 1,
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });

  const isHospital =
    store.theme.template === "hospital-care" || store.billing.planType === "HOSPITAL_PHARMACY";

  return (
    <QrPosterView
      storeName={store.storeName}
      city={store.city}
      drugLicenseNo={store.drugLicenseNo}
      pharmacistName={store.pharmacist.name}
      pharmacistRegNo={store.pharmacist.regNo}
      displayUrl={displayUrl}
      primaryColor={store.theme.primaryColor}
      qrSvg={qrSvg}
      backHref={basePath || "/"}
      isHospital={isHospital}
    />
  );
}
