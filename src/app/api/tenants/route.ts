import { NextRequest, NextResponse } from "next/server";
import {
  createTenantStore,
  listAllStores,
  PLAN_DEFAULTS,
  sanitizeStoreForAdmin,
} from "@/lib/tenantStore";
import { addPaymentRecord } from "@/lib/paymentStore";
import { requireSuperAdmin } from "@/lib/rbacAuth";
import type { PaymentMode, PlanType, ThemeTemplate } from "@/types/tenant";

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  const stores = await listAllStores();
  return NextResponse.json({ stores: stores.map(sanitizeStoreForAdmin) });
}

export async function POST(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const planType = (body.planType || "STANDARD_RETAIL") as PlanType;
    if (!PLAN_DEFAULTS[planType]) {
      return NextResponse.json({ error: "Invalid planType." }, { status: 400 });
    }

    const defaults = PLAN_DEFAULTS[planType];
    const created = await createTenantStore({
      subdomain: String(body.subdomain || ""),
      customDomain: body.customDomain ? String(body.customDomain) : undefined,
      storeName: String(body.storeName || ""),
      city: String(body.city || ""),
      drugLicenseNo: String(body.drugLicenseNo || ""),
      licenseHolderName: String(body.licenseHolderName || ""),
      contactEmail: String(body.contactEmail || ""),
      contactPhone: String(body.contactPhone || ""),
      adminEmail: body.adminEmail ? String(body.adminEmail) : undefined,
      adminPassword: body.adminPassword ? String(body.adminPassword) : undefined,
      planType,
      template: (body.template || defaults.template) as ThemeTemplate,
      primaryColor: String(body.primaryColor || defaults.primaryColor),
      accentColor: String(body.accentColor || defaults.accentColor),
      surfaceMode: body.surfaceMode || "light",
      tagline: String(body.tagline || ""),
      seoEnabled: Boolean(body.seoEnabled),
      ecommerceEnabled: Boolean(body.ecommerceEnabled),
      ownerName: String(body.ownerName || ""),
      pharmacistName: String(body.pharmacistName || ""),
      pharmacistRegNo: String(body.pharmacistRegNo || ""),
      address: String(body.address || ""),
      referralCode: body.referralCode ? String(body.referralCode) : undefined,
      referralMemberId: body.referralMemberId ? String(body.referralMemberId) : undefined,
    });

    const initialAmount = Number(body.initialPaymentAmount || 0);
    if (initialAmount > 0) {
      await addPaymentRecord({
        storeId: created.id,
        subdomain: created.subdomain,
        storeName: created.storeName,
        planType: created.billing.planType,
        paymentType: "STARTING_SETUP",
        serviceLabel: `${defaults.label} — Starting Setup + 1st Yr Server`,
        amount: initialAmount,
        paymentMode: (body.initialPaymentMode || "UPI") as PaymentMode,
        transactionRef: body.initialTransactionRef ? String(body.initialTransactionRef) : "",
        notes: created.referral
          ? `Referred by ${created.referral.marketingMemberName} (${created.referral.referralCode})`
          : "",
      });
    }

    return NextResponse.json(
      { ok: true, store: sanitizeStoreForAdmin(created) },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create store.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
