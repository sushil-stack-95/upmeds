import { NextRequest, NextResponse } from "next/server";
import { sanitizeStoreForAdmin, updateTenantStore } from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const auth = await requireStoreOrSuperAdmin(cleanTenant);
    if ("errorResponse" in auth) return auth.errorResponse;
    const body = await req.json();
    const name = String(body.name || "").trim();
    const degree = String(body.degree || "").trim();
    const department = String(body.department || "").trim();

    if (!name || !degree) {
      return NextResponse.json(
        { error: "Doctor name and degree are required." },
        { status: 400 }
      );
    }

    const updated = await updateTenantStore(decodeURIComponent(tenant), (store) => ({
      ...store,
      doctors: [
        ...store.doctors,
        {
          id: `doc_${Date.now()}`,
          name,
          degree,
          department: department || "General OPD",
          opdTiming: String(body.opdTiming || "10:00 AM – 2:00 PM").trim(),
          fees: String(body.fees || "₹500").trim(),
          isActive: true,
          homeAddress: String(body.homeAddress || "Private Address (Admin Only)").trim(),
          contactNumber: String(body.contactNumber || "Private Mobile (Admin Only)").trim(),
          emergencyContact: String(body.emergencyContact || "Private Emergency (Admin Only)").trim(),
        },
      ],
    }));

    return NextResponse.json(
      { ok: true, store: sanitizeStoreForAdmin(updated) },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add doctor.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const auth = await requireStoreOrSuperAdmin(cleanTenant);
    if ("errorResponse" in auth) return auth.errorResponse;

    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Doctor id is required." }, { status: 400 });
    }
    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      doctors: store.doctors.filter((d) => d.id !== id),
    }));
    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete doctor.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
