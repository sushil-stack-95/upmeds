import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_ECOMMERCE_CONFIG,
  authenticateStoreAdmin,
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
        const currentPwd = String(body.currentPassword || "");
        if (!currentPwd) {
          return NextResponse.json(
            { error: "Current password is required to set a new password." },
            { status: 400 }
          );
        }
        try {
          await authenticateStoreAdmin(cleanTenant, currentPwd);
        } catch {
          return NextResponse.json(
            { error: "Current password is incorrect." },
            { status: 403 }
          );
        }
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

    if (body.ecommercePaymentConfig) {
      const existingStore = await getStoreBySubdomainOrDomain(cleanTenant);
      if (!existingStore) {
        return NextResponse.json({ error: "Store not found." }, { status: 404 });
      }
      const allowedAfterPatch =
        isSuper && body.billing && typeof body.billing.ecommerceEnabled === "boolean"
          ? body.billing.ecommerceEnabled
          : Boolean(existingStore.billing?.ecommerceEnabled);
      if (!allowedAfterPatch) {
        return NextResponse.json(
          { error: "E-Commerce add-on is not enabled for this store. Ask Super Admin to enable it." },
          { status: 403 }
        );
      }
    }

    const updated = await updateTenantStore(cleanTenant, (store) => {
      const nextBilling =
        isSuper && body.billing ? { ...store.billing, ...body.billing } : store.billing;
      const currentEcom = store.ecommerce || {
        paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
        products: [],
        orders: [],
      };
      const nextEcom = body.ecommercePaymentConfig
        ? {
            ...currentEcom,
            paymentConfig: {
              ...DEFAULT_ECOMMERCE_CONFIG,
              ...currentEcom.paymentConfig,
              allowWhatsappOrder: Boolean(body.ecommercePaymentConfig.allowWhatsappOrder),
              allowCustomGateway: Boolean(body.ecommercePaymentConfig.allowCustomGateway),
              allowPayOnPickup: Boolean(body.ecommercePaymentConfig.allowPayOnPickup),
              gatewayProvider: String(
                body.ecommercePaymentConfig.gatewayProvider || "Razorpay / Custom Link"
              ).trim(),
              gatewayUrl: String(body.ecommercePaymentConfig.gatewayUrl || "").trim(),
              gatewayKeyId: String(body.ecommercePaymentConfig.gatewayKeyId || "").trim(),
              upiId: String(body.ecommercePaymentConfig.upiId || "").trim(),
              deliveryFee: Math.max(0, Number(body.ecommercePaymentConfig.deliveryFee) || 0),
              freeDeliveryAbove: Math.max(
                0,
                Number(body.ecommercePaymentConfig.freeDeliveryAbove) || 0
              ),
              orderInstructions: String(
                body.ecommercePaymentConfig.orderInstructions || ""
              ).trim(),
            },
          }
        : currentEcom;

      return {
        ...store,
        storeName: body.storeName ?? store.storeName,
        city: body.city ?? store.city,
        drugLicenseNo: body.drugLicenseNo ?? store.drugLicenseNo,
        whatsappNumber:
          body.whatsappNumber !== undefined
            ? String(body.whatsappNumber).replace(/[^\d]/g, "") || store.whatsappNumber
            : store.whatsappNumber,
        customDomain:
          isSuper && body.customDomain !== undefined
            ? body.customDomain || undefined
            : store.customDomain,
        owner: body.owner ? { ...store.owner, ...body.owner } : store.owner,
        pharmacist: body.pharmacist
          ? { ...store.pharmacist, ...body.pharmacist }
          : store.pharmacist,
        location: body.location ? { ...store.location, ...body.location } : store.location,
        gallery: Array.isArray(body.gallery)
          ? body.gallery
              .filter((g: { title?: unknown }) => String(g?.title || "").trim().length > 0)
              .slice(0, 12)
              .map((g: { id?: unknown; title?: unknown; caption?: unknown; imageUrl?: unknown }, idx: number) => {
                const rawUrl = String(g.imageUrl || "").trim();
                const safeUrl =
                  rawUrl.startsWith("/") ||
                  rawUrl.startsWith("https://") ||
                  rawUrl.startsWith("http://")
                    ? rawUrl
                    : "";
                return {
                  id: String(g.id || `gal_${Date.now()}_${idx}`),
                  title: String(g.title || "").trim(),
                  caption: String(g.caption || "").trim(),
                  imageUrl: safeUrl,
                };
              })
          : store.gallery,
        theme: body.theme ? { ...store.theme, ...body.theme } : store.theme,
        hospitalOps: body.hospitalOps
          ? {
              is24x7Pharmacy: Boolean(body.hospitalOps.is24x7Pharmacy),
              emergencyPhone: String(body.hospitalOps.emergencyPhone || "").trim(),
              dutyPharmacistDesk: String(body.hospitalOps.dutyPharmacistDesk || "").trim(),
              tpaPanels: Array.isArray(body.hospitalOps.tpaPanels)
                ? body.hospitalOps.tpaPanels
                    .map((p: unknown) => String(p || "").trim())
                    .filter(Boolean)
                    .slice(0, 20)
                : store.hospitalOps?.tpaPanels || [],
            }
          : store.hospitalOps,
        billing: nextBilling,
        ecommerce: nextEcom,
      };
    });

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update store.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
