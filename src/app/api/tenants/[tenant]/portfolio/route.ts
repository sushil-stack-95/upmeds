import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_DOCTOR_PORTFOLIO,
  getStoreBySubdomainOrDomain,
  sanitizeStoreForAdmin,
  updateTenantStore,
} from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";
import type {
  DoctorGalleryPhoto,
  DoctorPortfolio,
  DoctorPracticeLocation,
  PortfolioCredentialItem,
} from "@/types/tenant";

const MAX_PORTFOLIO_GALLERY_PHOTOS = 10;

function cleanMediaUrl(raw: unknown): string {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.startsWith("/api/media/") || s.startsWith("/gallery/") || s.startsWith("https://") || s.startsWith("http://")) {
    return s;
  }
  return "";
}

function cleanCredentialList(arr: unknown, prefix: string): PortfolioCredentialItem[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item) => item && String(item.title || "").trim().length > 0)
    .slice(0, 30)
    .map((item, idx) => ({
      id: String(item.id || `${prefix}_${Date.now()}_${idx}`),
      title: String(item.title || "").trim(),
      issuer: String(item.issuer || "").trim(),
      year: String(item.year || "").trim(),
      description: String(item.description || "").trim(),
      fileUrl: cleanMediaUrl(item.fileUrl),
    }));
}

function cleanPracticeLocations(arr: unknown): DoctorPracticeLocation[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((loc) => loc && String(loc.name || "").trim().length > 0)
    .slice(0, 20)
    .map((loc, idx) => ({
      id: String(loc.id || `loc_${Date.now()}_${idx}`),
      placeType: loc.placeType === "HOSPITAL" ? "HOSPITAL" : "CLINIC",
      name: String(loc.name || "").trim(),
      departmentOrRole: String(loc.departmentOrRole || "").trim(),
      address: String(loc.address || "").trim(),
      city: String(loc.city || "").trim(),
      opdTiming: String(loc.opdTiming || "").trim(),
      clinicContactNumber: String(loc.clinicContactNumber || "").trim(),
      consultationFee: String(loc.consultationFee || "").trim(),
      googleMapUrl: cleanMediaUrl(loc.googleMapUrl),
    }));
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  const { tenant } = await context.params;
  const cleanTenant = decodeURIComponent(tenant);
  const auth = await requireStoreOrSuperAdmin(cleanTenant);
  if ("errorResponse" in auth) return auth.errorResponse;

  const store = await getStoreBySubdomainOrDomain(cleanTenant);
  if (!store) {
    return NextResponse.json({ error: "Store not found." }, { status: 404 });
  }

  return NextResponse.json({
    doctorPortfolio: sanitizeStoreForAdmin(store).doctorPortfolio || DEFAULT_DOCTOR_PORTFOLIO,
  });
}

export async function PUT(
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

    const body = await req.json();
    const rawGallery = Array.isArray(body.galleryPhotos) ? body.galleryPhotos : [];
    const validGallery: DoctorGalleryPhoto[] = rawGallery
      .filter((g: { imageUrl?: unknown; title?: unknown }) => cleanMediaUrl(g?.imageUrl) || String(g?.title || "").trim())
      .map((g: { id?: unknown; title?: unknown; caption?: unknown; imageUrl?: unknown; uploadedAt?: unknown }, idx: number) => ({
        id: String(g.id || `dgal_${Date.now()}_${idx}`),
        title: String(g.title || `Clinic Photo ${idx + 1}`).trim(),
        caption: String(g.caption || "").trim(),
        imageUrl: cleanMediaUrl(g.imageUrl) || "/gallery/hospital-pharmacy.jpg",
        uploadedAt: String(g.uploadedAt || new Date().toISOString().slice(0, 10)),
      }));

    if (validGallery.length > MAX_PORTFOLIO_GALLERY_PHOTOS) {
      return NextResponse.json(
        { error: `Maximum ${MAX_PORTFOLIO_GALLERY_PHOTOS} gallery photos allowed in Doctor Portfolio.` },
        { status: 400 }
      );
    }

    const specs = Array.isArray(body.specializations)
      ? body.specializations.map((s: unknown) => String(s || "").trim()).filter(Boolean).slice(0, 30)
      : typeof body.specializationsText === "string"
        ? body.specializationsText.split(",").map((s: string) => s.trim()).filter(Boolean).slice(0, 30)
        : existing.doctorPortfolio?.specializations || [];

    const nextPortfolio: DoctorPortfolio = {
      enabled: body.enabled !== false,
      fullName: String(body.fullName || existing.owner.name || "").trim(),
      designation: String(body.designation || "Consultant Physician").trim(),
      specialty: String(body.specialty || "").trim(),
      registrationNo: String(body.registrationNo || "").trim(),
      experienceYears: String(body.experienceYears || "").trim(),
      photoUrl: cleanMediaUrl(body.photoUrl),
      bio: String(body.bio || "").trim(),
      languages: String(body.languages || "English, Hindi").trim(),
      specializations: specs,
      personalEmail: String(body.personalEmail || "").trim(),
      personalPhone: String(body.personalPhone || "").trim(),
      permanentAddress: String(body.permanentAddress || "").trim(),
      degrees: cleanCredentialList(body.degrees, "deg"),
      certifications: cleanCredentialList(body.certifications, "cert"),
      awards: cleanCredentialList(body.awards, "awd"),
      practiceLocations: cleanPracticeLocations(body.practiceLocations),
      galleryPhotos: validGallery,
    };

    const updated = await updateTenantStore(cleanTenant, (store) => ({
      ...store,
      doctorPortfolio: nextPortfolio,
    }));

    return NextResponse.json({
      ok: true,
      store: sanitizeStoreForAdmin(updated),
      doctorPortfolio: sanitizeStoreForAdmin(updated).doctorPortfolio,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save doctor portfolio.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
