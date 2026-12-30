import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_ECOMMERCE_CONFIG,
  getStoreBySubdomainOrDomain,
  sanitizeStoreForAdmin,
  updateTenantStore,
} from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";
import type { EcommerceProduct } from "@/types/tenant";

function cleanOptionalUrl(raw: unknown): string {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.startsWith("https://") || s.startsWith("http://") || s.startsWith("/")) {
    return s;
  }
  return "";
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

    const existing = await getStoreBySubdomainOrDomain(cleanTenant);
    if (!existing) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (!existing.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "E-Commerce add-on is not enabled for this store. Contact upmeds.in Admin." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const name = String(body.name || "").trim();
    const price = Number(body.price);
    if (!name || !Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "Product name and valid price (> 0) are required." },
        { status: 400 }
      );
    }

    const mrpRaw = Number(body.mrp);
    const mrp = Number.isFinite(mrpRaw) && mrpRaw >= price ? mrpRaw : price;
    const today = new Date().toISOString().slice(0, 10);

    const newProduct: EcommerceProduct = {
      id: body.id ? String(body.id) : `prod_${Date.now()}`,
      name,
      brandName: String(body.brandName || name).trim(),
      category: String(body.category || "General Healthcare").trim(),
      packSize: String(body.packSize || "1 Unit").trim(),
      price: Math.round(price * 100) / 100,
      mrp: Math.round(mrp * 100) / 100,
      description: String(body.description || "").trim(),
      imageUrl: cleanOptionalUrl(body.imageUrl),
      inStock: body.inStock !== false,
      rxRequired: Boolean(body.rxRequired),
      updatedAt: today,
    };

    const updated = await updateTenantStore(cleanTenant, (store) => {
      const ecom = store.ecommerce || {
        paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
        products: [],
        orders: [],
      };
      const idx = ecom.products.findIndex((p) => p.id === newProduct.id);
      const nextProducts =
        idx >= 0
          ? ecom.products.map((p, i) => (i === idx ? newProduct : p))
          : [newProduct, ...ecom.products];
      return {
        ...store,
        ecommerce: {
          paymentConfig: ecom.paymentConfig || { ...DEFAULT_ECOMMERCE_CONFIG },
          products: nextProducts,
          orders: Array.isArray(ecom.orders) ? ecom.orders : [],
        },
      };
    });

    return NextResponse.json(
      { ok: true, store: sanitizeStoreForAdmin(updated) },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save product.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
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

    const existing = await getStoreBySubdomainOrDomain(cleanTenant);
    if (!existing) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (!existing.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "E-Commerce add-on is not enabled for this store." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Product id is required." }, { status: 400 });
    }

    const updated = await updateTenantStore(cleanTenant, (store) => {
      const ecom = store.ecommerce || {
        paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
        products: [],
        orders: [],
      };
      return {
        ...store,
        ecommerce: {
          paymentConfig: ecom.paymentConfig || { ...DEFAULT_ECOMMERCE_CONFIG },
          products: ecom.products.map((p) =>
            p.id === id
              ? {
                  ...p,
                  inStock: typeof body.inStock === "boolean" ? body.inStock : p.inStock,
                  price:
                    typeof body.price === "number" && body.price > 0
                      ? body.price
                      : p.price,
                  updatedAt: new Date().toISOString().slice(0, 10),
                }
              : p
          ),
          orders: Array.isArray(ecom.orders) ? ecom.orders : [],
        },
      };
    });

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update product.";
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

    const existing = await getStoreBySubdomainOrDomain(cleanTenant);
    if (!existing) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (!existing.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "E-Commerce add-on is not enabled for this store." },
        { status: 403 }
      );
    }

    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Product id is required." }, { status: 400 });
    }

    const updated = await updateTenantStore(cleanTenant, (store) => {
      const ecom = store.ecommerce || {
        paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
        products: [],
        orders: [],
      };
      return {
        ...store,
        ecommerce: {
          paymentConfig: ecom.paymentConfig || { ...DEFAULT_ECOMMERCE_CONFIG },
          products: ecom.products.filter((p) => p.id !== id),
          orders: Array.isArray(ecom.orders) ? ecom.orders : [],
        },
      };
    });

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete product.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
