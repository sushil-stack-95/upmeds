import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const AUTH_COOKIE_NAME = "upmeds_auth_session";

export type UserRole = "SUPER_ADMIN" | "STORE_ADMIN";

export interface AuthSession {
  role: UserRole;
  email: string;
  storeId?: string;
  subdomain?: string;
  iat: number;
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SESSION_SECRET ||
    process.env.MARKETING_SESSION_SECRET ||
    "upmeds_dev_rbac_secret_change_in_prod_2026"
  );
}

export function getSuperAdminCredentials(): { email: string; password: string } {
  return {
    email: (process.env.SUPER_ADMIN_EMAIL || "admin@upmeds.in").trim().toLowerCase(),
    password: process.env.SUPER_ADMIN_PASSWORD || "Admin@upmeds2026",
  };
}

export function signAuthSession(session: AuthSession): string {
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAuthToken(token: string): AuthSession | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", getAuthSecret())
    .update(payload)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AuthSession;
    if (parsed.role !== "SUPER_ADMIN" && parsed.role !== "STORE_ADMIN") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAuthSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}

export function setAuthCookie(res: NextResponse, session: AuthSession): void {
  const token = signAuthSession(session);
  res.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export function clearAuthCookie(res: NextResponse): void {
  res.cookies.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function requireSuperAdmin(): Promise<
  { session: AuthSession } | { errorResponse: NextResponse }
> {
  const session = await getAuthSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }
  if (session.role !== "SUPER_ADMIN") {
    return {
      errorResponse: NextResponse.json(
        { error: "Forbidden: Super Admin access required." },
        { status: 403 }
      ),
    };
  }
  return { session };
}

export async function requireStoreOrSuperAdmin(subdomain: string): Promise<
  { session: AuthSession } | { errorResponse: NextResponse }
> {
  const session = await getAuthSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }
  if (session.role === "SUPER_ADMIN") {
    return { session };
  }
  if (
    session.role === "STORE_ADMIN" &&
    session.subdomain?.toLowerCase() === subdomain.trim().toLowerCase()
  ) {
    return { session };
  }
  return {
    errorResponse: NextResponse.json(
      { error: "Forbidden: You do not have access to this store." },
      { status: 403 }
    ),
  };
}
