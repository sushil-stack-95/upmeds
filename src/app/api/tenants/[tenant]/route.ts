import { NextRequest, NextResponse } from "next/server";
import {
  getStoreBySubdomainOrDomain,
  sanitizeStoreForAdmin,
  updateStoreAdminPassword,
  updateTenantStore,
} from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  const { tenant } = await context.params;
  const auth = await requireStoreOrSuperAdmin(decodeURIComponent(tenant));
  if ("errorResponse" in auth) return auth.errorResponse;

  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    return NextResponse.json({ error: "Store not found." }, { status: 404 });
  }
  return NextResponse.json({ store: sanitizeStoreForAdmin(store) });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const auth = await requireStoreOrSuperAdmin(cleanTenant);
    if ("errorResponse" in auth) return auth.errorResponse;

    const body = await req.json();
    const isSuper = auth.session.role === "SUPER_ADMIN";

    if (body.newAdminPassword) {
      if (!isSuper) {
        return NextResponse.json(
          { error: "Only Super Admin can reset store credentials directly." },
          { status: 403 }
        );
      }
      const pwdUpdated = await updateStoreAdminPassword(
        cleanTenant,
        String(body.newAdminPassword),
        body.adminEmail ? String(body.adminEmail) : undefined
      );
      return NextResponse.json({
        ok: true,
        store: sanitizeStoreForAdmin(pwdUpdated),
      });
    }

    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      storeName: body.storeName ?? store.storeName,
      city: body.city ?? store.city,
      drugLicenseNo: body.drugLicenseNo ?? store.drugLicenseNo,
      customDomain:
        isSuper && body.customDomain !== undefined
          ? body.customDomain || undefined
          : store.customDomain,
      owner: body.owner ? { ...store.owner, ...body.owner } : store.owner,
      pharmacist: body.pharmacist
        ? { ...store.pharmacist, ...body.pharmacist }
        : store.pharmacist,
      location: body.location ? { ...store.location, ...body.location } : store.location,
      theme: body.theme ? { ...store.theme, ...body.theme } : store.theme,
      billing:
        isSuper && body.billing ? { ...store.billing, ...body.billing } : store.billing,
    }));

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update store.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
