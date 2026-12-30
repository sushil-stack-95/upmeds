import { NextRequest, NextResponse } from "next/server";
import { sanitizeStoreForAdmin, updateTenantStore } from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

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
    const brandName = String(body.brandName || "").trim();
    const productName = String(body.productName || brandName).trim();
    if (!brandName) {
      return NextResponse.json({ error: "Brand name is required." }, { status: 400 });
    }

    const slug = toSlug(String(body.slug || productName)) || `brand-${Date.now()}`;
    const today = new Date();
    const highlight = new Date(today);
    highlight.setDate(highlight.getDate() + 30);

    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      newArrivals: [
        {
          id: `na_${Date.now()}`,
          brandName,
          productName,
          genericSalt: String(body.genericSalt || "Formulation").trim(),
          manufacturer: String(body.manufacturer || "Pharma").trim(),
          slug,
          seoTitle: `${productName} Available at ${store.storeName}, ${store.city}`,
          inStock: true,
          highlightUntil: highlight.toISOString().slice(0, 10),
          createdAt: today.toISOString().slice(0, 10),
        },
        ...store.newArrivals.filter((n) => n.slug !== slug),
      ],
    }));

    return NextResponse.json(
      { ok: true, store: sanitizeStoreForAdmin(updated) },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add new arrival.";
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
      return NextResponse.json({ error: "Arrival id is required." }, { status: 400 });
    }
    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      newArrivals: store.newArrivals.filter((n) => n.id !== id),
    }));
    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to remove arrival.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
