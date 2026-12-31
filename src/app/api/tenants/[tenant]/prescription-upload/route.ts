import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";

const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "application/pdf": ".pdf",
};

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const store = await getStoreBySubdomainOrDomain(cleanTenant);

    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (store.billing?.status === "SUSPENDED" || !store.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "Online prescription upload is disabled for this store." },
        { status: 403 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select a prescription photo or PDF." }, { status: 400 });
    }

    const ext = ALLOWED_MIME[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP images or PDF prescriptions are supported." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "Prescription file size must be under 5 MB." },
        { status: 400 }
      );
    }

    const cleanSub = store.subdomain.toLowerCase().replace(/[^a-z0-9-]/g, "");
    const safeName = `rx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
    const targetDir = path.join(process.cwd(), "data", "uploads", cleanSub);
    await fs.mkdir(targetDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(targetDir, safeName), buffer);

    return NextResponse.json(
      {
        ok: true,
        url: `/api/media/${cleanSub}/${safeName}`,
        fileName: safeName,
        mimeType: file.type,
        size: file.size,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Prescription upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
