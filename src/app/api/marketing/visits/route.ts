import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getAuthenticatedMarketingMemberId } from "@/lib/marketingAuth";
import {
  addMarketingVisit,
  listMarketingVisits,
  updateMarketingVisitStatus,
} from "@/lib/marketingStore";
import type { VisitFollowUpStatus } from "@/types/marketing";

const ALLOWED_IMAGE_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MAX_PHOTO_BYTES = 3 * 1024 * 1024; // 3 MB

async function saveShopPhoto(file: File): Promise<string> {
  const ext = ALLOWED_IMAGE_EXT[file.type];
  if (!ext) {
    throw new Error("Dukan photo must be JPG, PNG, or WEBP.");
  }
  if (file.size > MAX_PHOTO_BYTES) {
    throw new Error("Dukan photo must be under 3 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const fileName = `shop_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", "marketing");

  try {
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);
    return `/uploads/marketing/${fileName}`;
  } catch {
    // Fallback to inline data URI if public/ is read-only
    return `data:${file.type};base64,${buffer.toString("base64")}`;
  }
}

export async function GET(req: NextRequest) {
  const mine = req.nextUrl.searchParams.get("mine") === "true";
  const date = req.nextUrl.searchParams.get("date") || undefined;
  let memberId = req.nextUrl.searchParams.get("memberId") || undefined;

  if (mine) {
    const authId = await getAuthenticatedMarketingMemberId();
    if (!authId) {
      return NextResponse.json({ error: "Not logged in." }, { status: 401 });
    }
    memberId = authId;
  }

  const visits = await listMarketingVisits({ memberId, date });
  return NextResponse.json({ visits });
}

export async function POST(req: NextRequest) {
  try {
    const authMemberId = await getAuthenticatedMarketingMemberId();
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const marketingMemberId =
        authMemberId || String(formData.get("marketingMemberId") || "");

      if (!marketingMemberId) {
        return NextResponse.json(
          { error: "Please login as a Marketing Team user first." },
          { status: 401 }
        );
      }

      let shopPhotoUrl: string | undefined;
      const photoFile = formData.get("shopPhoto");
      if (photoFile instanceof File && photoFile.size > 0) {
        shopPhotoUrl = await saveShopPhoto(photoFile);
      }

      const visit = await addMarketingVisit({
        marketingMemberId,
        visitDate: String(formData.get("visitDate") || ""),
        customerName: String(formData.get("customerName") || ""),
        customerPhone: String(formData.get("customerPhone") || ""),
        customerEmail: String(formData.get("customerEmail") || ""),
        shopName: String(formData.get("shopName") || ""),
        shopAddress: String(formData.get("shopAddress") || ""),
        shopPhotoUrl,
        notes: String(formData.get("notes") || ""),
        followUpStatus: (String(formData.get("followUpStatus") || "NEW") as VisitFollowUpStatus),
      });

      return NextResponse.json({ ok: true, visit }, { status: 201 });
    }

    const body = await req.json();
    const marketingMemberId = authMemberId || String(body.marketingMemberId || "");
    if (!marketingMemberId) {
      return NextResponse.json(
        { error: "Please login as a Marketing Team user first." },
        { status: 401 }
      );
    }

    const visit = await addMarketingVisit({
      marketingMemberId,
      visitDate: body.visitDate ? String(body.visitDate) : undefined,
      customerName: String(body.customerName || ""),
      customerPhone: String(body.customerPhone || ""),
      customerEmail: body.customerEmail ? String(body.customerEmail) : undefined,
      shopName: String(body.shopName || ""),
      shopAddress: String(body.shopAddress || ""),
      shopPhotoUrl: body.shopPhotoUrl ? String(body.shopPhotoUrl) : undefined,
      notes: String(body.notes || ""),
      followUpStatus: (body.followUpStatus || "NEW") as VisitFollowUpStatus,
    });

    return NextResponse.json({ ok: true, visit }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save visit.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const visitId = String(body.visitId || "");
    const followUpStatus = body.followUpStatus as VisitFollowUpStatus;
    if (!visitId || !followUpStatus) {
      return NextResponse.json(
        { error: "visitId and followUpStatus are required." },
        { status: 400 }
      );
    }
    const updated = await updateMarketingVisitStatus(
      visitId,
      followUpStatus,
      body.notes !== undefined ? String(body.notes) : undefined
    );
    return NextResponse.json({ ok: true, visit: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update visit.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
