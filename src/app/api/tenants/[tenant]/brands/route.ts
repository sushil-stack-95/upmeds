import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { sanitizeStoreForAdmin, updateTenantStore } from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";
import type { MedicineBrand } from "@/types/tenant";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const auth = await requireStoreOrSuperAdmin(cleanTenant);
    if ("errorResponse" in auth) return auth.errorResponse;
    const contentType = req.headers.get("content-type") || "";
    const today = new Date().toISOString().slice(0, 10);

    // Multipart Excel / CSV Bulk Upload
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Please attach an .xlsx or .csv file." }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const firstSheet = workbook.SheetNames[0];
      if (!firstSheet) {
        return NextResponse.json({ error: "Uploaded spreadsheet has no sheets." }, { status: 400 });
      }

      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
        workbook.Sheets[firstSheet],
        { defval: "" }
      );

      const imported: MedicineBrand[] = [];
      rows.forEach((row, idx) => {
        const brandName = String(
          row.brandName || row.BrandName || row["Brand Name"] || row.brand || ""
        ).trim();
        const medicineName = String(
          row.medicineName || row.MedicineName || row["Medicine Name"] || brandName
        ).trim();
        if (!brandName && !medicineName) return;

        imported.push({
          id: `xl_${Date.now()}_${idx}`,
          brandName: brandName || medicineName,
          medicineName: medicineName || brandName,
          genericSalt: String(row.genericSalt || row.GenericSalt || row["Generic Salt"] || "Standard").trim(),
          manufacturer: String(row.manufacturer || row.Manufacturer || row.Mfr || "Verified Pharma").trim(),
          category: String(row.category || row.Category || "General").trim(),
          ptr: Number(row.ptr || row.PTR || 0) || 0,
          ptc: Number(row.ptc || row.PTC || row.MRP || row.mrp || 0) || 0,
          inStock: String(row.inStock ?? row.InStock ?? "true").toLowerCase() !== "false",
          isVisiblePublic: true,
          updatedAt: today,
        });
      });

      if (imported.length === 0) {
        return NextResponse.json(
          { error: "No valid rows found. Include columns: Brand Name, Medicine Name, Generic Salt, Manufacturer, PTR, PTC." },
          { status: 400 }
        );
      }

      const updated = await updateTenantStore(decodeURIComponent(tenant), (store) => {
        const map = new Map<string, MedicineBrand>();
        store.brands.forEach((b) => map.set(b.medicineName.toLowerCase(), b));
        imported.forEach((b) => map.set(b.medicineName.toLowerCase(), b));
        const merged = Array.from(map.values());
        const prevHistory = Array.isArray(store.stockHistory) ? store.stockHistory : [];
        const nextEntry = {
          id: `stk_${Date.now()}`,
          fileName: file.name,
          updatedAt: today,
          totalItems: merged.length,
          summaryNote: `${imported.length} rows synced via Excel/CSV`,
        };
        return {
          ...store,
          brands: merged,
          latestStock: {
            fileName: file.name,
            updatedAt: today,
            totalItems: merged.length,
          },
          stockHistory: [nextEntry, ...prevHistory].slice(0, 16),
        };
      });

      return NextResponse.json({
        ok: true,
        importedCount: imported.length,
        store: sanitizeStoreForAdmin(updated),
      });
    }

    // Single Brand JSON CRUD Create
    const body = await req.json();
    const brandName = String(body.brandName || "").trim();
    const medicineName = String(body.medicineName || brandName).trim();
    if (!brandName) {
      return NextResponse.json({ error: "Brand Name is required." }, { status: 400 });
    }

    const newItem: MedicineBrand = {
      id: `br_${Date.now()}`,
      brandName,
      medicineName,
      genericSalt: String(body.genericSalt || "Standard Formulation").trim(),
      manufacturer: String(body.manufacturer || "Authorized Pharma").trim(),
      category: String(body.category || "General").trim(),
      ptr: Number(body.ptr) || 0,
      ptc: Number(body.ptc) || 0,
      inStock: body.inStock !== false,
      isVisiblePublic: true,
      updatedAt: today,
    };

    const updated = await updateTenantStore(decodeURIComponent(tenant), (store) => ({
      ...store,
      brands: [newItem, ...store.brands],
      latestStock: {
        ...store.latestStock,
        updatedAt: today,
        totalItems: store.brands.length + 1,
      },
    }));

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save medicine brands.";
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
      return NextResponse.json({ error: "Brand id is required." }, { status: 400 });
    }
    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      brands: store.brands.filter((b) => b.id !== id),
    }));
    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete brand.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
