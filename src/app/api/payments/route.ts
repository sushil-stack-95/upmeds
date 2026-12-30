import { NextRequest, NextResponse } from "next/server";
import {
  addPaymentRecord,
  listPayments,
  updatePaymentStatus,
} from "@/lib/paymentStore";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin, requireSuperAdmin } from "@/lib/rbacAuth";
import type {
  PaymentCategory,
  PaymentMode,
  PaymentStatus,
} from "@/types/tenant";

export async function GET(req: NextRequest) {
  const subdomain = req.nextUrl.searchParams.get("subdomain") || undefined;
  const auth = subdomain
    ? await requireStoreOrSuperAdmin(subdomain)
    : await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  const payments = await listPayments({ subdomain });
  return NextResponse.json({ payments });
}

export async function POST(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const subdomain = String(body.subdomain || "").trim().toLowerCase();
    const store = await getStoreBySubdomainOrDomain(subdomain);
    if (!store) {
      return NextResponse.json(
        { error: `Store "${subdomain}" not found.` },
        { status: 404 }
      );
    }

    const payment = await addPaymentRecord({
      storeId: store.id,
      subdomain: store.subdomain,
      storeName: store.storeName,
      planType: store.billing.planType,
      paymentType: (body.paymentType || "STARTING_SETUP") as PaymentCategory,
      serviceLabel: String(body.serviceLabel || ""),
      amount: Number(body.amount),
      paymentMode: (body.paymentMode || "UPI") as PaymentMode,
      transactionRef: body.transactionRef ? String(body.transactionRef) : "",
      paymentDate: body.paymentDate ? String(body.paymentDate) : undefined,
      validFrom: body.validFrom ? String(body.validFrom) : undefined,
      validUntil: body.validUntil ? String(body.validUntil) : undefined,
      status: (body.status || "PAID") as PaymentStatus,
      notes: body.notes ? String(body.notes) : "",
    });

    return NextResponse.json({ ok: true, payment }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to record payment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const id = String(body.id || "");
    const status = body.status as PaymentStatus;
    if (!id || !["PAID", "PENDING", "REFUNDED"].includes(status)) {
      return NextResponse.json(
        { error: "Valid payment id and status are required." },
        { status: 400 }
      );
    }
    const updated = await updatePaymentStatus(id, status);
    return NextResponse.json({ ok: true, payment: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update payment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
