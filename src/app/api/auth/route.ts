import { NextRequest, NextResponse } from "next/server";
import {
  clearAuthCookie,
  getAuthSession,
  getSuperAdminCredentials,
  setAuthCookie,
} from "@/lib/rbacAuth";
import {
  authenticateStoreAdmin,
  createTenantStore,
  PLAN_DEFAULTS,
  sanitizeStoreForAdmin,
} from "@/lib/tenantStore";
import type { PlanType, ThemeTemplate } from "@/types/tenant";

export async function GET() {
  const session = await getAuthSession();
  return NextResponse.json({ user: session });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = String(body.mode || "login");

    // 1. Unified Login (Super Admin OR Store Admin)
    if (mode === "login" || mode === "super_admin_login" || mode === "store_login") {
      const identifier = String(body.identifier || body.email || "").trim().toLowerCase();
      const password = String(body.password || "");

      if (!identifier || !password) {
        return NextResponse.json(
          { error: "Email/Subdomain and password are required." },
          { status: 400 }
        );
      }

      const superCreds = getSuperAdminCredentials();
      if (
        mode !== "store_login" &&
        identifier === superCreds.email &&
        password === superCreds.password
      ) {
        const session = {
          role: "SUPER_ADMIN" as const,
          email: superCreds.email,
          iat: Date.now(),
        };
        const res = NextResponse.json({
          ok: true,
          user: session,
          redirectUrl: "/super-admin",
        });
        setAuthCookie(res, session);
        return res;
      }

      if (mode === "super_admin_login") {
        return NextResponse.json(
          { error: "Invalid Super Admin email or password." },
          { status: 401 }
        );
      }

      const store = await authenticateStoreAdmin(identifier, password);
      const session = {
        role: "STORE_ADMIN" as const,
        email: store.adminEmail || store.contactEmail,
        storeId: store.id,
        subdomain: store.subdomain,
        iat: Date.now(),
      };
      const res = NextResponse.json({
        ok: true,
        user: session,
        redirectUrl: `/sites/${store.subdomain}/admin`,
      });
      setAuthCookie(res, session);
      return res;
    }

    // 2. Public Subdomain Self-Registration (Pharmacy / Hospital creates its own portal)
    if (mode === "register_store") {
      const planType = (body.planType || "STANDARD_RETAIL") as PlanType;
      if (!PLAN_DEFAULTS[planType]) {
        return NextResponse.json({ error: "Invalid planType." }, { status: 400 });
      }

      const adminPassword = String(body.adminPassword || "");
      if (adminPassword.length < 6) {
        return NextResponse.json(
          { error: "Admin password must be at least 6 characters." },
          { status: 400 }
        );
      }

      const defaults = PLAN_DEFAULTS[planType];
      const created = await createTenantStore({
        subdomain: String(body.subdomain || ""),
        customDomain: body.customDomain ? String(body.customDomain) : undefined,
        storeName: String(body.storeName || ""),
        city: String(body.city || ""),
        drugLicenseNo: String(body.drugLicenseNo || ""),
        licenseHolderName: String(body.ownerName || body.licenseHolderName || ""),
        contactEmail: String(body.contactEmail || body.adminEmail || ""),
        contactPhone: String(body.contactPhone || ""),
        adminEmail: String(body.adminEmail || body.contactEmail || ""),
        adminPassword,
        planType,
        template: (body.template || defaults.template) as ThemeTemplate,
        primaryColor: String(body.primaryColor || defaults.primaryColor),
        accentColor: String(body.accentColor || defaults.accentColor),
        surfaceMode: body.surfaceMode || "light",
        tagline: String(body.tagline || ""),
        seoEnabled: Boolean(body.seoEnabled),
        ownerName: String(body.ownerName || ""),
        pharmacistName: String(body.pharmacistName || ""),
        pharmacistRegNo: String(body.pharmacistRegNo || ""),
        address: String(body.address || ""),
        referralCode: body.referralCode ? String(body.referralCode) : undefined,
      });

      const session = {
        role: "STORE_ADMIN" as const,
        email: created.adminEmail || created.contactEmail,
        storeId: created.id,
        subdomain: created.subdomain,
        iat: Date.now(),
      };
      const res = NextResponse.json(
        {
          ok: true,
          user: session,
          store: sanitizeStoreForAdmin(created),
          redirectUrl: `/sites/${created.subdomain}/admin`,
        },
        { status: 201 }
      );
      setAuthCookie(res, session);
      return res;
    }

    return NextResponse.json({ error: "Unsupported auth mode." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Authentication failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  clearAuthCookie(res);
  return res;
}
