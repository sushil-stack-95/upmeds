import { NextRequest, NextResponse } from "next/server";
import { getStoreBySubdomainOrDomain, updateTenantStore } from "@/lib/tenantStore";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  const { tenant } = await context.params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    return NextResponse.json({ error: "Store not found." }, { status: 404 });
  }
  return NextResponse.json({ store });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const body = await req.json();

    const updated = await updateTenantStore(decodeURIComponent(tenant), (store) => ({
      ...store,
      storeName: body.storeName ?? store.storeName,
      city: body.city ?? store.city,
      drugLicenseNo: body.drugLicenseNo ?? store.drugLicenseNo,
      customDomain: body.customDomain !== undefined ? (body.customDomain || undefined) : store.customDomain,
      owner: body.owner ? { ...store.owner, ...body.owner } : store.owner,
      pharmacist: body.pharmacist ? { ...store.pharmacist, ...body.pharmacist } : store.pharmacist,
      location: body.location ? { ...store.location, ...body.location } : store.location,
      theme: body.theme ? { ...store.theme, ...body.theme } : store.theme,
      billing: body.billing ? { ...store.billing, ...body.billing } : store.billing,
    }));

    return NextResponse.json({ ok: true, store: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update store.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
